// ===============================
// APPOINTMENT BUTTON
// ===============================
const appointmentBtn = document.getElementById("appointmentBtn");

if (appointmentBtn) {
  appointmentBtn.addEventListener("click", () => {
    window.location.href = "pages/registration.html";
  });
}

// ===============================
// APPOINTMENT FORM
// ===============================
const form = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

if (form && successMessage) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, select, textarea");
    const phoneInput = form.querySelector("input[type='tel']");

    let isValid = true;

    inputs.forEach((input) => {
      if (input.hasAttribute("required") && input.value.trim() === "") {
        input.style.border = "1px solid red";
        isValid = false;
      } else {
        input.style.border = "1px solid rgba(255,255,255,0.2)";
      }
    });

    if (phoneInput && phoneInput.value.trim().length !== 11) {
      phoneInput.style.border = "1px solid red";
      successMessage.style.display = "block";
      successMessage.style.color = "yellow";
      successMessage.innerText = "Phone number must be exactly 11 digits.";
      isValid = false;
    }

    if (isValid) {
      successMessage.style.display = "block";
      successMessage.style.color = "#bfd3ff";
      successMessage.innerText = "Appointment booked successfully!";

      form.reset();

      setTimeout(() => {
        successMessage.innerText = "";
        successMessage.style.display = "none";
      }, 3000);
    } else {
      if (!successMessage.innerText.includes("Phone")) {
        successMessage.style.display = "block";
        successMessage.style.color = "yellow";
        successMessage.innerText = "Please fill in all required fields.";
      }
    }
  });
}

// ===============================
// NEWSLETTER
// ===============================
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (newsletterEmail.value.trim() === "") {
      newsletterMessage.style.color = "yellow";
      newsletterMessage.innerText = "Please enter your email address.";
      return;
    }

    newsletterMessage.style.color = "#bfd3ff";
    newsletterMessage.innerText = "Thank you for subscribing!";

    newsletterForm.reset();

    setTimeout(() => {
      newsletterMessage.innerText = "";
    }, 3000);
  });
}