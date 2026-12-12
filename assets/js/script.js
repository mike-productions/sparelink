const views = [...document.querySelectorAll(".auth-view")];
const toast = document.querySelector("#toast");
const otpInputs = [...document.querySelectorAll(".otp-input")];
const loginIdentifier = document.querySelector("#login-identifier");
const signupPassword = document.querySelector("#signup-password");
const signupPasswordConfirmation = document.querySelector("#signup-confirm-password");
const legalDialog = document.querySelector("#legal-dialog");
let loginMethod = "email";
let toastTimeout;
let resendTimeout;

function showView(name) {
  views.forEach((view) => {
    const active = view.dataset.view === name;
    view.classList.toggle("is-active", active);
    view.setAttribute("aria-hidden", String(!active));
  });
  const titles = {
    login: "Welcome back",
    signup: "Create your account",
    forgot: "Reset your password",
    otp: "Enter demo code",
    success: "Demo complete",
  };
  document.title = `${titles[name]} | Spare Link`;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 3600);
}

document.querySelectorAll("[data-navigate]").forEach((button) => {
  button.addEventListener("click", () => showView(button.dataset.navigate));
});

const legalNotices = {
  terms: {
    title: "Demo terms notice",
    copy: "This site is a frontend prototype. Submitting forms does not create an account, send a request, or form a service agreement.",
  },
  privacy: {
    title: "Demo privacy notice",
    copy: "Do not enter real passwords or sensitive personal information. This prototype has no backend; sample messages and form changes are not sent to SpareLink.",
  },
};

document.querySelectorAll("[data-legal]").forEach((button) => {
  button.addEventListener("click", () => {
    const notice = legalNotices[button.dataset.legal];
    document.querySelector("#legal-dialog-title").textContent = notice.title;
    document.querySelector("#legal-dialog-copy").textContent = notice.copy;
    legalDialog.showModal();
  });
});

function validateSignupPasswords() {
  signupPasswordConfirmation.setCustomValidity(
    signupPasswordConfirmation.value === signupPassword.value ? "" : "The passwords do not match.",
  );
}

signupPassword.addEventListener("input", validateSignupPasswords);
signupPasswordConfirmation.addEventListener("input", validateSignupPasswords);

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.passwordToggle);
    const showing = input.type === "password";
    input.type = showing ? "text" : "password";
    button.setAttribute("aria-label", showing ? "Hide password" : "Show password");
  });
});

document.querySelectorAll("[data-login-method]").forEach((button) => {
  button.addEventListener("click", () => {
    loginMethod = button.dataset.loginMethod;
    const isPhone = loginMethod === "phone";
    document.querySelectorAll("[data-login-method]").forEach((methodButton) => {
      const selected = methodButton === button;
      methodButton.classList.toggle("is-selected", selected);
      methodButton.setAttribute("aria-pressed", String(selected));
    });
    document.querySelector("#login-identifier-label").textContent = isPhone ? "Phone number" : "Email address";
    loginIdentifier.name = isPhone ? "phone" : "email";
    loginIdentifier.type = isPhone ? "tel" : "email";
    loginIdentifier.placeholder = isPhone ? "+254 712 345 678" : "you@example.com";
    loginIdentifier.autocomplete = isPhone ? "tel" : "email";
    loginIdentifier.setCustomValidity("");
    document.querySelector("#login-identifier-icon").innerHTML = isPhone
      ? '<path d="M7 3.5h10a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M10 17h4"/>'
      : '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><path d="m4.5 7 7.5 6 7.5-6"/>';
    loginIdentifier.value = "";
  });
});

loginIdentifier.addEventListener("input", () => loginIdentifier.setCustomValidity(""));

document.querySelectorAll("[data-provider]").forEach((button) => {
  button.addEventListener("click", () => {
    showToast(`${button.dataset.provider} sign-in will work once backend authentication is connected.`);
  });
});

document.querySelector("#login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  loginIdentifier.setCustomValidity("");
  if (!event.currentTarget.reportValidity()) return;
  if (loginMethod === "phone" && !/^\+?[\d\s()-]{7,20}$/.test(loginIdentifier.value)) {
    loginIdentifier.setCustomValidity("Enter a valid phone number, including country code.");
    loginIdentifier.reportValidity();
    return;
  }
  document.querySelector("#otp-destination").textContent = loginIdentifier.value;
  document.querySelector("#otp-title").textContent = "Enter your demo code";
  otpInputs.forEach((input) => { input.value = ""; });
  document.querySelector("#otp-message").textContent = "";
  showView("otp");
  otpInputs[0].focus();
});

document.querySelector("#signup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  validateSignupPasswords();
  if (!event.currentTarget.reportValidity()) return;
  document.querySelector("#otp-destination").textContent = new FormData(event.currentTarget).get("email");
  document.querySelector("#otp-title").textContent = "Enter your demo code";
  otpInputs.forEach((input) => { input.value = ""; });
  document.querySelector("#otp-message").textContent = "";
  showView("otp");
  otpInputs[0].focus();
});

document.querySelector("#forgot-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  showToast("Password recovery is a demo; no reset email was sent.");
  event.currentTarget.reset();
  showView("login");
});

otpInputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    if (input.value && index < otpInputs.length - 1) otpInputs[index + 1].focus();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      otpInputs[index - 1].focus();
    }
    if (event.key === "ArrowLeft" && index > 0) otpInputs[index - 1].focus();
    if (event.key === "ArrowRight" && index < otpInputs.length - 1) otpInputs[index + 1].focus();
  });

  input.addEventListener("paste", (event) => {
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    pasted.split("").forEach((digit, digitIndex) => {
      otpInputs[digitIndex].value = digit;
    });
    otpInputs[Math.min(pasted.length, otpInputs.length) - 1].focus();
  });
});

document.querySelector("#otp-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const code = otpInputs.map((input) => input.value).join("");
  const message = document.querySelector("#otp-message");
  if (code.length !== otpInputs.length) {
    message.textContent = "Enter all 6 digits to continue.";
    message.classList.remove("is-success");
    otpInputs.find((input) => !input.value)?.focus();
    return;
  }
  message.textContent = "";
  showView("success");
});

document.querySelector("#resend-code").addEventListener("click", (event) => {
  const button = event.currentTarget;
  if (button.disabled) return;
  button.disabled = true;
  let seconds = 30;
  button.textContent = `Resend in ${seconds}s`;
  showToast("A new code would be sent once OTP delivery is connected.");
  window.clearInterval(resendTimeout);
  resendTimeout = window.setInterval(() => {
    seconds -= 1;
    if (seconds <= 0) {
      window.clearInterval(resendTimeout);
      button.disabled = false;
      button.textContent = "Resend code";
    } else {
      button.textContent = `Resend in ${seconds}s`;
    }
  }, 1000);
});
