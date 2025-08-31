const firstName = document.getElementById("fname");
const lastName = document.getElementById("lname");
const emailAddress = document.getElementById("email");
const firstRadioButton = document.getElementById("general-enquiry");
const secondRadioButton = document.getElementById("support-request");
const textArea = document.getElementById("message");
const checkBox = document.getElementById("consent");
const counter = document.getElementById("char-count");
const submitBtn = document.getElementById("submit-form");
const popup = document.getElementById("popup");

if (textArea && counter) {
  textArea.addEventListener("input", () => {
    const currentLength = textArea.value.length;
    const maxLength = textArea.getAttribute("maxlength") || "∞";
    counter.textContent = `${currentLength} / ${maxLength}`;
  });
}

function getFormValues() {
  return {
    firstname: firstName.value.trim(),
    lastname: lastName.value.trim(),
    myemail: emailAddress.value.trim(),
    textarea: textArea.value.trim(),
  };
}

function clearErrors() {
  [
    "fname-error",
    "lname-error",
    "email-error",
    "radio-error",
    "textarea-error",
    "checkbox-error",
  ].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.style.display = "none";
      el.textContent = "";
    }
  });
  firstName.style.borderColor = "";
  lastName.style.borderColor = "";
  emailAddress.style.borderColor = "";
  textArea.style.borderColor = "";
}

function formValidation() {
  let valid = true;
  clearErrors();

  const namePattern = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // First name
  if (!firstName.value.trim()) {
    showError("fname-error", "This field is required");
    firstName.style.borderColor = "var(--Red)";
    valid = false;
  } else if (!namePattern.test(firstName.value.trim())) {
    showError("fname-error", "Invalid input");
    firstName.style.borderColor = "var(--Red)";
    valid = false;
  }

  // Last name
  if (!lastName.value.trim()) {
    showError("lname-error", "This field is required");
    lastName.style.borderColor = "var(--Red)";
    valid = false;
  } else if (!namePattern.test(lastName.value.trim())) {
    showError("lname-error", "Invalid input");
    lastName.style.borderColor = "var(--Red)";
    valid = false;
  }

  // Email
  if (!emailAddress.value.trim()) {
    showError("email-error", "Please enter a valid email address");
    emailAddress.style.borderColor = "var(--Red)";
    valid = false;
  } else if (!emailPattern.test(emailAddress.value.trim())) {
    showError("email-error", "Invalid email format");
    emailAddress.style.borderColor = "var(--Red)";
    valid = false;
  }

  // Text area
  if (!textArea.value.trim()) {
    showError("textarea-error", "This field is required");
    textArea.style.borderColor = "var(--Red)";
    valid = false;
  }

  // Radio buttons
  if (!firstRadioButton.checked && !secondRadioButton.checked) {
    showError("radio-error", "Please select a query type");
    valid = false;
  }

  // Checkbox
  if (!checkBox.checked) {
    showError(
      "checkbox-error",
      "To submit this form, please consent to being contacted"
    );
    valid = false;
  }

  return valid;
}

// Utility: show error
function showError(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.style.display = "block";
    el.textContent = message;
  }
}

function clearInputs() {
  document.getElementById("myForm").reset();
}

// Popup logic
function openPopup() {
  if (formValidation()) {
    popup.style.display = "block";
    setTimeout(() => {
      popup.style.display = "none";
    }, 4000);
  }
}

// Submit button handler
submitBtn.addEventListener("click", function (event) {
  event.preventDefault();

  if (formValidation()) {
    openPopup();

    clearInputs();
    clearErrors();
  }
});
