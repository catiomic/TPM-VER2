// Mengubah error validasi, Prisma, dan error tak terduga menjadi respons JSON.
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  let statusCode = error.statusCode || 500;
  let message = error.message || "Terjadi kesalahan pada server.";

  if (error.code === "P2002") {
    statusCode = 400;
    message = "Data dengan nilai tersebut sudah ada.";
  } else if (error.code === "P2003") {
    statusCode = 400;
    message = "Relasi kategori tidak valid atau masih digunakan.";
  } else if (error.code === "P2025") {
    statusCode = 404;
    message = "Data tidak ditemukan.";
  } else if (statusCode === 500) {
    console.error(error);
    message = "Terjadi kesalahan internal server.";
  }

  res.status(statusCode).json({ success: false, message });
};
