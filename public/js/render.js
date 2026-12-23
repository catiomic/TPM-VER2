// Fungsi render hanya mengurus DOM. Nilai dari API ditulis dengan textContent.
const rupiah = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0,
}).format(Number(value));

export const renderCategories = (select, categories) => {
  select.replaceChildren(new Option("Pilih kategori", ""));
  categories.forEach(({ id, name }) => {
    const option = document.createElement("option");
    option.value = String(id);
    option.textContent = name;
    select.append(option);
  });
};

export const renderItems = (list, items) => {
  list.replaceChildren();
  items.forEach((item) => {
    const row = document.createElement("tr");
    const values = [
      item.name,
      item.category?.name ?? "Kategori tidak tersedia",
      `${item.quantity} ${item.unit}`,
      rupiah(item.price),
      item.supplier,
    ];
    values.forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });

    const statusCell = document.createElement("td");
    const badge = document.createElement("span");
    const isLow = item.quantity <= item.minimumStock;
    badge.className = isLow ? "badge badge-low" : "badge badge-ok";
    badge.textContent = isLow ? "Perlu restock" : "Aman";
    statusCell.append(badge);
    row.append(statusCell);

    const actionCell = document.createElement("td");
    actionCell.className = "actions-cell";
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "button button-small button-muted";
    editButton.dataset.action = "edit";
    editButton.dataset.id = String(item.id);
    editButton.textContent = "Edit";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button button-small button-danger";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = String(item.id);
    deleteButton.textContent = "Hapus";
    actionCell.append(editButton, deleteButton);
    row.append(actionCell);
    list.append(row);
  });
};

export const showFieldErrors = (form, errors = {}) => {
  form.querySelectorAll("[data-error]").forEach((element) => {
    element.textContent = errors[element.dataset.error] ?? "";
  });
};
