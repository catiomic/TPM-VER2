// Frontend memanggil REST API menggunakan fetch; data tidak lagi disimpan di array lokal.
import { renderCategories, renderItems, showFieldErrors } from "./render.js";

const API_URL = "http://localhost:3000/api";
const form = document.querySelector("#item-form");
const itemList = document.querySelector("#item-list");
const categorySelect = form.querySelector('[name="categoryId"]');
const listStatus = document.querySelector("#list-status");
const formMessage = document.querySelector("#form-message");
const submitButton = document.querySelector("#submit-button");
const cancelEditButton = document.querySelector("#cancel-edit");
let cachedItems = [];

// Satu helper menangani respons JSON dan error HTTP dari semua endpoint.
const request = async (path, options = {}) => {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (response.status === 204) return null;
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.message || "Permintaan ke server gagal.");
  return payload.data;
};

// Mengambil kategori dan inventaris dari database melalui API.
const loadData = async () => {
  listStatus.textContent = "Memuat data dari server...";
  try {
    const [categories, items] = await Promise.all([
      request("/categories"),
      request("/items"),
    ]);
    renderCategories(categorySelect, categories);
    cachedItems = items;
    renderItems(itemList, items);
    listStatus.textContent = items.length ? `${items.length} barang berhasil dimuat.` : "Belum ada barang di inventaris.";
  } catch (error) {
    listStatus.textContent = `Gagal memuat data: ${error.message}`;
  }
};

// Mengosongkan form setelah tambah atau batal edit.
const resetForm = () => {
  form.reset();
  form.elements.id.value = "";
  showFieldErrors(form);
  formMessage.textContent = "";
  document.querySelector("#form-title").textContent = "Tambah barang";
  submitButton.textContent = "Simpan barang";
  cancelEditButton.hidden = true;
};

// Validasi dasar di browser memberi feedback langsung sebelum request API.
const validate = (data) => {
  const errors = {};
  if (!data.name) errors.name = "Nama barang wajib diisi.";
  if (!data.categoryId) errors.categoryId = "Pilih kategori barang.";
  if (form.elements.quantity.value === "" || !Number.isInteger(data.quantity) || data.quantity < 0) errors.quantity = "Masukkan jumlah bulat minimal 0.";
  if (!data.unit) errors.unit = "Satuan wajib diisi.";
  if (form.elements.price.value === "" || !Number.isFinite(data.price) || data.price < 0) errors.price = "Harga harus angka minimal 0.";
  if (form.elements.minimumStock.value === "" || !Number.isInteger(data.minimumStock) || data.minimumStock < 0) errors.minimumStock = "Minimum stok harus bulat minimal 0.";
  if (!data.supplier) errors.supplier = "Pemasok wajib diisi.";
  return errors;
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = {
    name: form.elements.name.value.trim(),
    categoryId: Number(form.elements.categoryId.value),
    quantity: Number(form.elements.quantity.value),
    unit: form.elements.unit.value.trim(),
    price: Number(form.elements.price.value),
    minimumStock: Number(form.elements.minimumStock.value),
    supplier: form.elements.supplier.value.trim(),
  };
  const errors = validate(data);
  showFieldErrors(form, errors);
  if (Object.keys(errors).length) return;

  const id = form.elements.id.value;
  submitButton.disabled = true;
  submitButton.textContent = id ? "Memperbarui..." : "Menyimpan...";
  formMessage.textContent = "Mengirim perubahan ke server...";
  try {
    if (id) await request(`/items/${id}`, { method: "PUT", body: JSON.stringify(data) });
    else await request("/items", { method: "POST", body: JSON.stringify(data) });
    resetForm();
    formMessage.textContent = id ? "Barang berhasil diperbarui." : "Barang berhasil ditambahkan.";
    await loadData();
  } catch (error) {
    formMessage.textContent = `Tidak dapat menyimpan: ${error.message}`;
  } finally {
    submitButton.disabled = false;
    if (!form.elements.id.value) submitButton.textContent = "Simpan barang";
  }
});

// Event delegation menangani tombol edit dan hapus yang dirender belakangan.
itemList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const item = cachedItems.find((product) => product.id === Number(button.dataset.id));
  if (!item) return;

  if (button.dataset.action === "edit") {
    form.elements.id.value = String(item.id);
    form.elements.name.value = item.name;
    form.elements.categoryId.value = String(item.categoryId);
    form.elements.quantity.value = String(item.quantity);
    form.elements.unit.value = item.unit;
    form.elements.price.value = String(item.price);
    form.elements.minimumStock.value = String(item.minimumStock);
    form.elements.supplier.value = item.supplier;
    document.querySelector("#form-title").textContent = `Edit barang #${item.id}`;
    submitButton.textContent = "Simpan perubahan";
    cancelEditButton.hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  if (button.dataset.action === "delete" && window.confirm(`Hapus ${item.name}?`)) {
    button.disabled = true;
    try {
      await request(`/items/${item.id}`, { method: "DELETE" });
      await loadData();
    } catch (error) {
      listStatus.textContent = `Gagal menghapus barang: ${error.message}`;
      button.disabled = false;
    }
  }
});

cancelEditButton.addEventListener("click", resetForm);
document.querySelector("#refresh-button").addEventListener("click", loadData);
loadData();
