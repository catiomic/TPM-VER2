// Entry point server: muat environment lalu dengarkan request HTTP.
import "dotenv/config";
import app from "./app.js";
import { appConfig } from "./src/config/app.config.js";
import { prisma } from "./src/utils/prismaClient.js";

const server = app.listen(appConfig.port, () => {
  console.log(`API inventaris berjalan di http://localhost:${appConfig.port}`);
});

// Menutup koneksi Prisma dengan rapi saat server dihentikan.
const shutdown = async () => {
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
