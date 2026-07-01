document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const inputs = this.querySelectorAll("input");
  let valid = true;

  inputs.forEach(input => {
    if (input.value.trim() === "") {
      valid = false;
      input.parentElement.style.border = "2px solid red";
    } else {
      input.parentElement.style.border = "";
    }
  });

  if (valid) {
    alert("Appointment registration successful!");
  } else {
    alert("Please fill in all fields.");
  }
});