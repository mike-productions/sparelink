const profileForm = document.querySelector("#profile-form");
const profilePhoto = document.querySelector("#profile-photo");
const profileAvatar = document.querySelector("#profile-avatar");
const photoFilename = document.querySelector("#photo-filename");
const toast = document.querySelector("#profile-toast");
const deleteDialog = document.querySelector("#delete-dialog");
const deleteConfirmation = document.querySelector("#delete-confirmation");
const confirmDelete = document.querySelector("#confirm-delete");
let photoUrl;
let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3300);
}

profilePhoto.addEventListener("change", () => {
  const [file] = profilePhoto.files;
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    profilePhoto.value = "";
    showToast("Choose an image file for your profile photo.");
    return;
  }
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  profileAvatar.replaceChildren();
  const image = document.createElement("img");
  image.src = photoUrl;
  image.alt = "";
  profileAvatar.append(image);
  photoFilename.textContent = file.name;
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!profileForm.reportValidity()) return;
  document.querySelector("#profile-display-name").textContent = profileForm.elements.name.value.trim();
  showToast("Profile updated in this demo. Connect a backend to save changes.");
});

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const showing = input.type === "password";
    input.type = showing ? "text" : "password";
    button.textContent = showing ? "Hide" : "Show";
    const label = input.labels[0].children[0].textContent.trim().toLowerCase();
    button.setAttribute("aria-label", `${showing ? "Hide" : "Show"} ${label}`);
  });
});

document.querySelector("#password-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const newPassword = document.querySelector("#new-password");
  const confirmPasswordInput = document.querySelector("#confirm-password");
  confirmPasswordInput.setCustomValidity(
    confirmPasswordInput.value === newPassword.value ? "" : "The new passwords do not match.",
  );
  if (!event.currentTarget.reportValidity()) return;
  event.currentTarget.reset();
  showToast("Password update is ready for backend integration; no password was changed.");
});

document.querySelector("#confirm-password").addEventListener("input", (event) => {
  event.currentTarget.setCustomValidity("");
});

document.querySelector("#open-delete-dialog").addEventListener("click", () => {
  deleteConfirmation.value = "";
  confirmDelete.disabled = true;
  deleteDialog.showModal();
  deleteConfirmation.focus();
});

deleteConfirmation.addEventListener("input", () => {
  confirmDelete.disabled = deleteConfirmation.value !== "DELETE";
});

document.querySelector("#cancel-delete").addEventListener("click", () => deleteDialog.close());

document.querySelector("#delete-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (deleteConfirmation.value !== "DELETE") return;
  deleteDialog.close();
  showToast("Account deletion requires a secure backend. No account data was deleted.");
});

document.querySelector(".dialog-close").addEventListener("click", () => deleteDialog.close());
