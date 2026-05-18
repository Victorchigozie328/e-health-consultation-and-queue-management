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

