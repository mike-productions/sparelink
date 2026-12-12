const vehicleDialog = document.querySelector("#vehicle-dialog");
const vehicleForm = document.querySelector("#vehicle-form");
const vehicleList = document.querySelector("#vehicle-list");
const toast = document.querySelector("#dashboard-toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
}

function openVehicleDialog() {
  vehicleDialog.showModal();
}

function updateEmptyStates() {
  document.querySelector("#requests-empty").hidden = document.querySelectorAll("#request-list .request-item").length > 0;
  document.querySelector("#quotes-empty").hidden = document.querySelectorAll(".quotes-panel .quote-item").length > 0;
  document.querySelector("#vehicles-empty").hidden = vehicleList.querySelectorAll(".vehicle-item").length > 0;
}

document.querySelector("#add-vehicle").addEventListener("click", openVehicleDialog);
document.querySelector("#add-vehicle-link").addEventListener("click", openVehicleDialog);
document.querySelector(".dialog-close").addEventListener("click", () => vehicleDialog.close());

vehicleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!vehicleForm.reportValidity()) return;
  const data = new FormData(vehicleForm);
  const model = data.get("model").trim();
  const year = data.get("year");
  const plate = data.get("plate").trim();

  const vehicle = document.createElement("article");
  vehicle.className = "vehicle-item";
  const icon = document.createElement("span");
  icon.className = "vehicle-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = '<svg viewBox="0 0 24 24"><path d="M4 12h16M6 12l2-6h8l2 6M6 12l-1 6h14l-1-6M8 18v2M16 18v2"/></svg>';
  const details = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = model;
  const meta = document.createElement("span");
  meta.textContent = `${year}${plate ? ` · ${plate}` : ""}`;
  details.append(name, meta);
  vehicle.append(icon, details);
  vehicleList.append(vehicle);
  updateEmptyStates();
  vehicleDialog.close();
  vehicleForm.reset();
  showToast(`${model} added to your demo garage.`);
});

document.querySelector("#mark-read").addEventListener("click", () => {
  document.querySelector("#unread-total").textContent = "0";
  document.querySelector(".message-panel > p").innerHTML = "You’re all caught up on your breakdown requests.";
  document.querySelector("#mark-read").disabled = true;
  document.querySelector("#mark-read").textContent = "All caught up";
  showToast("Messages marked as read in this demo.");
});

document.querySelectorAll(".vehicle-menu").forEach((button) => {
  button.addEventListener("click", () => {
    const vehicle = button.closest(".vehicle-item").querySelector("strong").textContent;
    showToast(`${vehicle} options are available from your vehicle settings.`);
  });
});

updateEmptyStates();
