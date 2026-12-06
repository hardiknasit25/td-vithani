import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { DatabaseSnapshot } from "../types/domain.js";
import { createInitialSeed } from "./seed.js";
import { createSequelizeInstance } from "./sequelize.js";

const DATA_DIR = path.resolve(import.meta.dirname, "../../data");
const DB_FILE = path.join(DATA_DIR, "db.json");

class DataRepository {
  private cache: DatabaseSnapshot | null = null;

  async init(): Promise<void> {
    const sequelize = createSequelizeInstance();
    if (sequelize) {
      try {
        await sequelize.authenticate();
        console.log("[DB] Connected to MySQL via Sequelize.");
      } catch (err) {
        console.warn(
          "[DB] MySQL connection failed, falling back to local persistence:",
          (err as Error).message
        );
      }
    }

    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DB_FILE)) {
      const seed = createInitialSeed(
        process.env.DEFAULT_ADMIN_EMAIL || "admin@tdvithani.com",
        process.env.DEFAULT_ADMIN_PASSWORD || "ChangeMe123!"
      );
      this.writeSnapshot(seed);
      this.cache = seed;
    } else {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      this.cache = JSON.parse(raw) as DatabaseSnapshot;
    }
  }

  getSnapshot(): DatabaseSnapshot {
    if (!this.cache) {
      throw new Error("Repository not initialized");
    }
    return this.cache;
  }

  update(mutator: (db: DatabaseSnapshot) => void): DatabaseSnapshot {
    const db = this.getSnapshot();
    mutator(db);
    this.writeSnapshot(db);
    return db;
  }

  addAuditLog(
    db: DatabaseSnapshot,
    adminEmail: string,
    action: string,
    targetType: string,
    targetId: string,
    details: string
  ): void {
    db.auditLogs.unshift({
      id: `aud-${crypto.randomUUID().slice(0, 8)}`,
      adminEmail,
      action,
      targetType,
      targetId,
      details,
      createdAt: new Date().toISOString(),
    });
    if (db.auditLogs.length > 250) {
      db.auditLogs = db.auditLogs.slice(0, 250);
    }
  }

  private writeSnapshot(data: DatabaseSnapshot): void {
    const tmpFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tmpFile, DB_FILE);
  }
}

export const repository = new DataRepository();

export function generateReference(prefix: string): string {
  const year = new Date().getFullYear();
  const code = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `${prefix}-${year}-${code}`;
}
