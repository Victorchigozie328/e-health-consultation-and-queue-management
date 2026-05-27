// Appointment Button
const appointmentBtn = document.querySelector(".appointment-btn");

appointmentBtn.addEventListener("click", () => {
  alert("Appointment Booking Coming Soon!");
});

const form = document.getElementById("appointmentForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input, select, textarea");

    let isValid = true;

    inputs.forEach(input => {

        if(input.value.trim() === ""){
            input.style.border = "1px solid red";
            isValid = false;
        }else{
            input.style.border = "1px solid rgba(255,255,255,0.2)";
        }

    });

    if(isValid){

        successMessage.style.display = "block";
        successMessage.innerText = "Appointment booked successfully!";

        form.reset();

    }else{

        successMessage.style.display = "block";
        successMessage.style.color = "yellow";
        successMessage.innerText = "Please fill all fields.";

    }

});
