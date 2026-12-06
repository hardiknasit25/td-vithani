import dotenv from "dotenv";
import { createApp } from "./app.js";
import { repository } from "./database/repository.js";

dotenv.config();

const PORT = Number(process.env.PORT || 4000);

async function bootstrap() {
  await repository.init();
  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[API] TD Vithani server listening on http://localhost:${PORT}`);
  });
}

bootstrap().catch((err) => {
  console.error("[API] Failed to start server:", err);
  process.exit(1);
});
