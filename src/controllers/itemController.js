// Controller menangani HTTP dan Prisma untuk resource barang.
import { prisma } from "../utils/prismaClient.js";
import { success, createHttpError } from "../utils/response.js";

const itemInclude = { category: { select: { id: true, name: true } } };
const toItemData = ({ name, quantity, unit, price, minimumStock, supplier, categoryId }) => ({
  name: name.trim(),
  quantity: Number(quantity),
  unit: unit.trim(),
  price: Number(price),
  minimumStock: Number(minimumStock),
  supplier: supplier.trim(),
  categoryId: Number(categoryId),
});

export const getItems = async (req, res) => {
  const items = await prisma.item.findMany({ include: itemInclude, orderBy: { id: "asc" } });
  return success(res, items);
};

export const getItemById = async (req, res) => {
  const item = await prisma.item.findUnique({ where: { id: Number(req.params.id) }, include: itemInclude });
  if (!item) throw createHttpError(404, "Barang tidak ditemukan.");
  return success(res, item);
};

export const createItem = async (req, res) => {
  const item = await prisma.item.create({ data: toItemData(req.body), include: itemInclude });
  return success(res, item, "Barang berhasil ditambahkan.", 201);
};

export const updateItem = async (req, res) => {
  const id = Number(req.params.id);
  const exists = await prisma.item.findUnique({ where: { id }, select: { id: true } });
  if (!exists) throw createHttpError(404, "Barang tidak ditemukan.");
  const item = await prisma.item.update({ where: { id }, data: toItemData(req.body), include: itemInclude });
  return success(res, item, "Barang berhasil diperbarui.");
};

export const deleteItem = async (req, res) => {
  const id = Number(req.params.id);
  const exists = await prisma.item.findUnique({ where: { id }, select: { id: true } });
  if (!exists) throw createHttpError(404, "Barang tidak ditemukan.");
  await prisma.item.delete({ where: { id } });
  return res.status(204).send();
};
