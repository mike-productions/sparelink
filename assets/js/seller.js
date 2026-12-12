const countryFilter = document.querySelector("#country-filter");
const categoryFilter = document.querySelector("#category-filter");
const requestCard = document.querySelector(".request-card");
const requestEmpty = document.querySelector("#request-empty");
const inventoryGrid = document.querySelector("#inventory-grid");
const toast = document.querySelector("#seller-toast");
const quotationDialog = document.querySelector("#quotation-dialog");
const quotationForm = document.querySelector("#quotation-form");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
}

function filterRequests() {
  const countryMatches = countryFilter.value === "all" || requestCard.dataset.country === countryFilter.value;
  const categoryMatches = categoryFilter.value === "all" || requestCard.dataset.category === categoryFilter.value;
  const hasMatch = countryMatches && categoryMatches;
  requestCard.hidden = !hasMatch;
  requestEmpty.hidden = hasMatch;
}

countryFilter.addEventListener("change", filterRequests);
categoryFilter.addEventListener("change", filterRequests);

document.querySelector("#clear-filters").addEventListener("click", () => {
  countryFilter.value = "all";
  categoryFilter.value = "all";
  filterRequests();
});

document.querySelector("#edit-profile").addEventListener("click", () => {
  document.querySelector("#profile-dialog").showModal();
});

document.querySelector("#profile-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const formData = new FormData(event.currentTarget);
  document.querySelector("#seller-name").textContent = formData.get("business");
  document.querySelector(".heading-subtitle").textContent = `${formData.get("location")} · Requests, quotations, stock and sales.`;
  document.querySelector("#profile-dialog").close();
  showToast("Seller profile updated in this demo.");
});

document.querySelector("#add-listing").addEventListener("click", () => {
  document.querySelector("#listing-dialog").showModal();
});

document.querySelector("#edit-quotation").addEventListener("click", () => {
  quotationDialog.showModal();
});

quotationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!quotationForm.reportValidity()) return;
  const data = new FormData(quotationForm);
  const formatPrice = (value) => `KSh ${Number(value).toLocaleString("en-KE")}`;
  document.querySelector("#quotation-price").textContent = formatPrice(data.get("price"));
  document.querySelector("#quotation-delivery").textContent = `${formatPrice(data.get("delivery"))} delivery`;
  document.querySelector("#quotation-status").textContent = "Updated in demo";
  const note = document.querySelector("#quotation-note");
  note.textContent = data.get("note").trim();
  note.hidden = !note.textContent;
  quotationDialog.close();
  showToast("Quotation updated in this demo only; no offer was sent.");
});

document.querySelector("#listing-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const listing = Object.fromEntries(new FormData(event.currentTarget));
  const card = document.createElement("article");
  card.className = "inventory-card";

  const image = document.createElement("img");
  image.src = "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=650&q=80";
  image.alt = "Auto workshop with vehicle parts";

  const body = document.createElement("div");
  body.className = "inventory-card-body";
  const title = document.createElement("h3");
  title.textContent = listing.part;
  const fitment = document.createElement("p");
  fitment.textContent = listing.vehicle;
  const condition = document.createElement("span");
  condition.className = "condition-tag";
  condition.textContent = listing.condition;
  const price = document.createElement("div");
  price.className = "price-row";
  price.innerHTML = `<span>Price</span><strong>KSh ${Number(listing.price).toLocaleString()}</strong>`;
  const stock = document.createElement("div");
  stock.className = "stock-row";
  stock.innerHTML = `<span>In stock: <strong class="stock-count">${Number(listing.quantity)}</strong></span>`;
  const stockButton = document.createElement("button");
  stockButton.className = "stock-button";
  stockButton.type = "button";
  stockButton.setAttribute("aria-label", `Increase ${listing.part} stock`);
  stockButton.textContent = "+";
  stock.append(stockButton);
  body.append(title, fitment, condition, price, stock);
  card.append(image, body);
  inventoryGrid.prepend(card);
  document.querySelector("#listing-dialog").close();
  event.currentTarget.reset();
  showToast("Part added to the demo inventory.");
});

inventoryGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".stock-button");
  if (!button) return;
  const count = button.closest(".stock-row").querySelector(".stock-count");
  count.textContent = String(Number(count.textContent) + 1);
});
