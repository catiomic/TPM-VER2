// Seeder membuat kategori dan minimal 20 barang contoh dengan Prisma Client.
import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categoryNames = ["ATK", "Elektronik", "Kebersihan", "Makanan", "Lainnya"];
const products = [
  ["Kertas A4", "ATK", 24, "rim", 58000, 10, "Prima Office"],
  ["Pulpen biru", "ATK", 80, "pcs", 3500, 20, "Prima Office"],
  ["Pensil 2B", "ATK", 45, "pcs", 2500, 15, "Prima Office"],
  ["Spidol papan", "ATK", 12, "pcs", 12000, 5, "Prima Office"],
  ["Map dokumen", "ATK", 30, "pcs", 4000, 10, "Prima Office"],
  ["Tinta printer hitam", "Elektronik", 4, "botol", 92000, 5, "Toko Digital"],
  ["Mouse USB", "Elektronik", 10, "pcs", 75000, 4, "Toko Digital"],
  ["Keyboard USB", "Elektronik", 7, "pcs", 145000, 3, "Toko Digital"],
  ["Kabel HDMI", "Elektronik", 6, "pcs", 65000, 3, "Toko Digital"],
  ["Flashdisk 32GB", "Elektronik", 15, "pcs", 85000, 5, "Toko Digital"],
  ["Sabun cuci tangan", "Kebersihan", 18, "botol", 22000, 6, "Bersih Jaya"],
  ["Tisu gulung", "Kebersihan", 36, "roll", 9000, 12, "Bersih Jaya"],
  ["Pembersih lantai", "Kebersihan", 8, "botol", 27000, 4, "Bersih Jaya"],
  ["Kantong sampah", "Kebersihan", 20, "pak", 15000, 6, "Bersih Jaya"],
  ["Spons cuci", "Kebersihan", 14, "pcs", 5000, 5, "Bersih Jaya"],
  ["Air mineral", "Makanan", 48, "botol", 5000, 12, "Segar Mart"],
  ["Kopi sachet", "Makanan", 60, "pcs", 2000, 20, "Segar Mart"],
  ["Teh celup", "Makanan", 35, "box", 12000, 10, "Segar Mart"],
  ["Gula pasir", "Makanan", 9, "kg", 18000, 4, "Segar Mart"],
  ["Baterai AA", "Lainnya", 16, "pcs", 10000, 6, "Serba Ada"],
  ["Lampu LED", "Lainnya", 5, "pcs", 35000, 3, "Serba Ada"],
];

try {
  // Upsert membuat seeder aman dijalankan lagi tanpa menggandakan kategori.
  const categories = await Promise.all(categoryNames.map((name) =>
    prisma.category.upsert({ where: { name }, update: {}, create: { name } }),
  ));
  const categoryByName = new Map(categories.map(({ id, name }) => [name, id]));

  // Seed barang dibersihkan lalu dibuat ulang supaya hasil seed konsisten.
  await prisma.item.deleteMany();
  await prisma.item.createMany({
    data: products.map(([name, category, quantity, unit, price, minimumStock, supplier]) => ({
      name,
      quantity,
      unit,
      price,
      minimumStock,
      supplier,
      categoryId: categoryByName.get(category),
    })),
  });
  console.log(`Seeder selesai: ${categoryNames.length} kategori dan ${products.length} barang dibuat.`);
} catch (error) {
  console.error("Seeder gagal:", error.message);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
