// Konfigurasi aplikasi dibaca dari environment agar tidak menanam port di banyak file.
export const appConfig = {
  port: Number(process.env.PORT) || 3000,
  clientOrigin: process.env.CLIENT_ORIGIN || "http://127.0.0.1:5500",
};
