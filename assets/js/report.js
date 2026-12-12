const form = document.querySelector("#breakdown-form");
const vehicleSelect = document.querySelector("#vehicle-select");
const vehicleForm = document.querySelector("#vehicle-form");
const photoInputs = [...document.querySelectorAll('input[name="photos"]')];
const photoCount = document.querySelector("#photo-count");
const partFields = document.querySelector(".part-fields");
const partName = document.querySelector("#part-name");
const partCategory = document.querySelector("#part-category");
const feedback = document.querySelector("#form-feedback");
const toast = document.querySelector("#report-toast");
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3200);
}

function updatePhotoPreview(input) {
  const label = input.closest(".photo-upload");
  const previousPreview = label.querySelector(".photo-preview");
  if (previousPreview) URL.revokeObjectURL(previousPreview.src);
  previousPreview?.remove();
  label.querySelector(".photo-remove")?.remove();
  const content = label.querySelector(".photo-content");
  content.hidden = false;

  const [file] = input.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    input.value = "";
    showToast("Choose an image file for your photo.");
    return;
  }

  const preview = document.createElement("img");
  preview.className = "photo-preview";
  preview.src = URL.createObjectURL(file);
  preview.alt = `Preview of ${file.name}`;
  label.append(preview);
  content.hidden = true;

  const removeButton = document.createElement("button");
  removeButton.className = "photo-remove";
  removeButton.type = "button";
  removeButton.setAttribute("aria-label", `Remove ${file.name}`);
  removeButton.textContent = "×";
  removeButton.addEventListener("click", (event) => {
    event.preventDefault();
    URL.revokeObjectURL(preview.src);
    input.value = "";
    preview.remove();
    removeButton.remove();
    content.hidden = false;
    updatePhotoCount();
  });
  label.append(removeButton);
  updatePhotoCount();
}

function updatePhotoCount() {
  const count = photoInputs.filter((input) => input.files.length > 0).length;
  photoCount.textContent = `${count} of 5 photo${count === 1 ? "" : "s"} added`;
}

photoInputs.forEach((input) => input.addEventListener("change", () => updatePhotoPreview(input)));

vehicleSelect.addEventListener("change", () => {
  const option = vehicleSelect.selectedOptions[0];
  if (!option.value) return;
  document.querySelector("#vehicle-make").value = option.dataset.make;
  document.querySelector("#vehicle-model").value = option.dataset.model;
  document.querySelector("#vehicle-year").value = option.dataset.year;
  document.querySelector("#vehicle-registration").value = option.dataset.registration;
});

document.querySelector("#unsure-part").addEventListener("change", (event) => {
  const unsure = event.currentTarget.checked;
  partFields.classList.toggle("is-disabled", unsure);
  partName.required = !unsure;
  partCategory.required = !unsure;
  partName.disabled = unsure;
  partCategory.disabled = unsure;
});

document.querySelector("#location-method").addEventListener("change", (event) => {
  if (event.currentTarget.value !== "gps") return;
  const methodSelect = event.currentTarget;
  if (!navigator.geolocation) {
    showToast("Location access is not available in this browser. Enter your location below.");
    methodSelect.value = "manual";
    return;
  }

  showToast("Requesting your location…");
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      document.querySelector("#area").value = `GPS: ${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}`;
      showToast("Location added. Please select your county.");
    },
    () => {
      showToast("Could not access your location. Enter it below instead.");
      methodSelect.value = "manual";
    },
    { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
  );
});

document.querySelector("#add-vehicle").addEventListener("click", () => {
  document.querySelector("#vehicle-dialog").showModal();
});

vehicleForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!vehicleForm.reportValidity()) return;
  const details = Object.fromEntries(new FormData(vehicleForm));
  const vehicleName = `${details.make} ${details.model} ${details.year}`;
  let option = [...vehicleSelect.options].find((item) => item.value === vehicleName);
  if (!option) {
    option = document.createElement("option");
    vehicleSelect.add(option);
  }
  option.value = vehicleName;
  option.textContent = `${vehicleName} · ${details.registration}`;
  option.dataset.make = details.make;
  option.dataset.model = details.model;
  option.dataset.year = details.year;
  option.dataset.registration = details.registration;
  vehicleSelect.value = option.value;
  vehicleSelect.dispatchEvent(new Event("change"));
  document.querySelector("#vehicle-dialog").close();
  vehicleForm.reset();
  showToast("Vehicle added to your demo list.");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = "";
  if (!form.reportValidity()) return;
  feedback.textContent = "Your breakdown report is ready. Nearby sellers will be notified once backend services are connected.";
  feedback.focus();
});

form.addEventListener("reset", () => {
  window.setTimeout(() => {
    photoInputs.forEach((input) => {
      const label = input.closest(".photo-upload");
      const preview = label.querySelector(".photo-preview");
      if (preview) URL.revokeObjectURL(preview.src);
      preview?.remove();
      label.querySelector(".photo-remove")?.remove();
      label.querySelector(".photo-content").hidden = false;
    });
    updatePhotoCount();
    feedback.textContent = "";
  }, 0);
});
