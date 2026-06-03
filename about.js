const appointmentBtn = document.querySelector(".appointment-btn");

if (appointmentBtn) {
  appointmentBtn.addEventListener("click", () => {
    alert("Appointment Booking Coming Soon!");
  });
}

const form = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

if (form && successMessage) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const inputs = form.querySelectorAll("input, select, textarea");
    const phoneinput = form.querySelector( "input[type='tel']" );

    let isValid = true;

    inputs.forEach(input => {
      if (input.value.trim() === "") {
        input.style.border = "1px solid red";
        isValid = false;
      } else {
        input.style.border = "1px solid rgba(255,255,255,0.2)";
      }
    });
        if (phoneinput.value.trim().length <11) {
            phoneinput.style.border = "1px solid red";
            successMessage.style.display = "block";
            successMessage.style.color = "yellow";
            successMessage.innerText = "Phone number must be 11 digits.";
            isValid = false;
        }

    if (isValid){

    successMessage.style.display = "block";
    successMessage.style.color = "#00ff99";
    successMessage.innerText = "Appointment booked successfully!";

    form.reset();

    setTimeout(() => {
        window.location.reload();
    }, 2000);
    } else {
      successMessage.style.color = "yellow";
      successMessage.innerText = "Please fill all fields.";
    }
  });
}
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