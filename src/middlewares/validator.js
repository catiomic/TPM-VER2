// Validasi ringan di server tetap dilakukan meskipun frontend juga memeriksa input.
import { createHttpError } from "../utils/response.js";

export const validateItem = (req, res, next) => {
  const { name, quantity, unit, price, minimumStock, supplier, categoryId } = req.body;
  const errors = [];
  if (typeof name !== "string" || !name.trim()) errors.push("Nama barang wajib diisi.");
  if (quantity === undefined || quantity === null || quantity === "" || !Number.isInteger(Number(quantity)) || Number(quantity) < 0) errors.push("Jumlah harus bilangan bulat minimal 0.");
  if (typeof unit !== "string" || !unit.trim()) errors.push("Satuan wajib diisi.");
  if (price === undefined || price === null || price === "" || !Number.isFinite(Number(price)) || Number(price) < 0) errors.push("Harga harus angka minimal 0.");
  if (minimumStock === undefined || minimumStock === null || minimumStock === "" || !Number.isInteger(Number(minimumStock)) || Number(minimumStock) < 0) errors.push("Stok minimum harus bilangan bulat minimal 0.");
  if (typeof supplier !== "string" || !supplier.trim()) errors.push("Pemasok wajib diisi.");
  if (!Number.isInteger(Number(categoryId)) || Number(categoryId) < 1) errors.push("Kategori wajib dipilih.");
  if (errors.length) return next(createHttpError(400, errors.join(" ")));
  next();
};

export const validateCategory = (req, res, next) => {
  if (typeof req.body.name !== "string" || !req.body.name.trim()) {
    return next(createHttpError(400, "Nama kategori wajib diisi."));
  }
  next();
};

export const validateId = (req, res, next) => {
  if (!/^\d+$/.test(req.params.id) || Number(req.params.id) < 1) {
    return next(createHttpError(400, "ID harus berupa bilangan bulat positif."));
  }
  next();
};
