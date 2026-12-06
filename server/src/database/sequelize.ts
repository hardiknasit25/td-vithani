import { Sequelize } from "sequelize";

export function createSequelizeInstance(): Sequelize | null {
  const mode = process.env.DB_MODE || "local";
  if (mode !== "mysql") {
    return null;
  }

  const host = process.env.DB_HOST || "127.0.0.1";
  const port = Number(process.env.DB_PORT || 3306);
  const database = process.env.DB_NAME || "td_vithani_corp";
  const username = process.env.DB_USER || "root";
  const password = process.env.DB_PASSWORD || "";

  return new Sequelize(database, username, password, {
    host,
    port,
    dialect: "mysql",
    logging: false,
  });
}
