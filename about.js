// script.js

// ================= PSEUDOCODE =================

/*
1. Select the appointment button
2. When user clicks the button:
    - Show alert message
3. Select all navigation links
4. When user clicks a link:
    - Prevent page refresh
    - Show which menu was clicked
*/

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
// DOT ACTIVE EFFECT

const dots = document.querySelectorAll(".dot");

dots.forEach(dot => {
    dot.addEventListener("click", () => {

        dots.forEach(d => {
            d.classList.remove("active");
        });

        dot.classList.add("active");
    });
});


// SIMPLE AUTO ANIMATION

let current = 0;

setInterval(() => {

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    current++;

    if(current >= dots.length){
        current = 0;
    }

    dots[current].classList.add("active");

}, 3000);