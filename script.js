const STORAGE_KEY = "pennywise_transactions_v1";

const form = document.getElementById("transaction-form");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");
const typeInput = document.getElementById("type");
const message = document.getElementById("form-message");
const transactionList = document.getElementById("transaction-list");

let transactions = loadTransactions();

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

dateInput.value = localDateString();
document.getElementById("today-label").textContent =
  new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long" }).format(new Date()).toUpperCase();

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(isValidTransaction) : [];
  } catch {
    return [];
  }
}

function isValidTransaction(item) {
  return item && typeof item.id === "string" &&
    typeof item.description === "string" &&
    Number.isFinite(Number(item.amount)) && Number(item.amount) > 0 &&
    ["income", "expense"].includes(item.type);
}

function saveTransactions() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    message.textContent = "Saved on this device.";
    message.classList.remove("error");
  } catch {
    message.textContent = "Could not save. Check your browser storage settings.";
    message.classList.add("error");
  }
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", minimumFractionDigits: 2
  }).format(value);
}

function renderSummary() {
  const income = transactions.filter(t => t.type === "income").reduce((sum, t) => sum + Number(t.amount), 0);
  const expenses = transactions.filter(t => t.type === "expense").reduce((sum, t) => sum + Number(t.amount), 0);
  document.getElementById("income").textContent = formatMoney(income);
  document.getElementById("expenses").textContent = formatMoney(expenses);
  document.getElementById("balance").textContent = formatMoney(income - expenses);
  document.getElementById("transaction-count").textContent = `${transactions.length} ${transactions.length === 1 ? "entry" : "entries"}`;
}

function formatDate(value) {
  if (!value) return "";
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" })
    .format(new Date(year, month - 1, day));
}

function renderTransactions() {
  transactionList.innerHTML = "";
  const sorted = [...transactions].sort((a, b) =>
    b.date.localeCompare(a.date) || b.createdAt - a.createdAt
  );

  if (!sorted.length) {
    transactionList.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">↗</div>
        <strong>No transactions yet</strong>
        <p>Add your first income or expense to get started.</p>
      </div>`;
    document.getElementById("list-footer").textContent = "Your latest activity will appear here.";
    return;
  }

  sorted.slice(0, 12).forEach(item => {
    const row = document.createElement("div");
    row.className = "transaction-item";

    const icon = document.createElement("div");
    icon.className = "transaction-icon";
    icon.textContent = categoryIcon(item.category);

    const info = document.createElement("div");
    info.className = "transaction-info";
    const name = document.createElement("div");
    name.className = "transaction-name";
    name.textContent = item.description;
    const meta = document.createElement("div");
    meta.className = "transaction-meta";
    meta.textContent = `${item.category} · ${formatDate(item.date)}`;
    info.append(name, meta);

    const right = document.createElement("div");
    right.className = "transaction-right";
    const amount = document.createElement("div");
    amount.className = `transaction-amount ${item.type}`;
    amount.textContent = `${item.type === "income" ? "+" : "−"}${formatMoney(Number(item.amount))}`;
    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.setAttribute("aria-label", `Delete ${item.description}`);
    remove.addEventListener("click", () => deleteTransaction(item.id));
    right.append(amount, remove);

    row.append(icon, info, right);
    transactionList.append(row);
  });

  document.getElementById("list-footer").textContent =
    sorted.length > 12 ? `Showing 12 of ${sorted.length} transactions.` : "Showing your latest transactions.";
}

function categoryIcon(category) {
  const icons = { Food: "♨", Travel: "⌁", Shopping: "◇", Bills: "▤", Education: "▱", Health: "＋", Salary: "₹", Other: "•" };
  return icons[category] || "•";
}

function deleteTransaction(id) {
  transactions = transactions.filter(item => item.id !== id);
  saveTransactions();
  render();
}

function render() {
  renderSummary();
  renderTransactions();
}

document.querySelectorAll(".type-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".type-button").forEach(item => item.classList.remove("selected"));
    button.classList.add("selected");
    typeInput.value = button.dataset.type;
    categoryInput.value = button.dataset.type === "income" ? "Salary" : "Food";
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const date = dateInput.value;

  if (!description || !Number.isFinite(amount) || amount <= 0 || !date) {
    message.textContent = "Please enter a description, a valid amount and a date.";
    message.classList.add("error");
    return;
  }

  transactions.push({
    id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    description,
    amount: Math.round(amount * 100) / 100,
    category: categoryInput.value,
    date,
    type: typeInput.value,
    createdAt: Date.now()
  });

  saveTransactions();
  form.reset();
  dateInput.value = localDateString();
  typeInput.value = "expense";
  document.querySelectorAll(".type-button").forEach(item =>
    item.classList.toggle("selected", item.dataset.type === "expense")
  );
  categoryInput.value = "Food";
  amountInput.value = "";
  descriptionInput.focus();
  render();
});

render();
