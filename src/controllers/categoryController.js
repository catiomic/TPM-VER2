// Controller untuk kategori. Kategori yang masih dipakai barang tidak dapat dihapus.
import { prisma } from "../utils/prismaClient.js";
import { success, createHttpError } from "../utils/response.js";

export const getCategories = async (req, res) => {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { items: true } } },
    orderBy: { name: "asc" },
  });
  return success(res, categories);
};

export const getCategoryById = async (req, res) => {
  const category = await prisma.category.findUnique({
    where: { id: Number(req.params.id) },
    include: { items: true },
  });
  if (!category) throw createHttpError(404, "Kategori tidak ditemukan.");
  return success(res, category);
};

export const createCategory = async (req, res) => {
  const category = await prisma.category.create({ data: { name: req.body.name.trim() } });
  return success(res, category, "Kategori berhasil ditambahkan.", 201);
};

export const updateCategory = async (req, res) => {
  const id = Number(req.params.id);
  const exists = await prisma.category.findUnique({ where: { id }, select: { id: true } });
  if (!exists) throw createHttpError(404, "Kategori tidak ditemukan.");
  const category = await prisma.category.update({ where: { id }, data: { name: req.body.name.trim() } });
  return success(res, category, "Kategori berhasil diperbarui.");
};

export const deleteCategory = async (req, res) => {
  const id = Number(req.params.id);
  const category = await prisma.category.findUnique({ where: { id }, include: { _count: { select: { items: true } } } });
  if (!category) throw createHttpError(404, "Kategori tidak ditemukan.");
  if (category._count.items > 0) throw createHttpError(400, "Kategori masih memiliki barang dan tidak dapat dihapus.");
  await prisma.category.delete({ where: { id } });
  return res.status(204).send();
};
