// Membuat format respons sukses yang konsisten.
export const success = (res, data, message = "Berhasil", statusCode = 200) =>
  res.status(statusCode).json({ success: true, message, data });

// Membuat error terstruktur supaya middleware pusat dapat mengirim status yang sesuai.
export const createHttpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};
