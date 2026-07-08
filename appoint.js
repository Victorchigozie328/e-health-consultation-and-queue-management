// ==========================================
// CAREPULSE APPOINTMENT JAVASCRIPT
// ==========================================

// Get Elements
const form = document.getElementById("appointmentForm");

const doctorSelect = document.getElementById("doctorSelect");
const doctorDropdown = document.getElementById("doctorDropdown");
const doctorName = document.getElementById("doctorName");
const doctorAvatar = document.getElementById("doctorAvatar");
const doctorOptions = document.querySelectorAll(".doctor-option");

const reason = document.getElementById("reason");
const notes = document.getElementById("notes");
const appointmentDate = document.getElementById("appointmentDate");

// ==========================================
// TOGGLE DOCTOR DROPDOWN
// ==========================================

doctorSelect.addEventListener("click", function (e) {

    e.stopPropagation();

    doctorDropdown.classList.toggle("show");

    doctorSelect.classList.toggle("open");

});

// ==========================================
// SELECT A DOCTOR
// ==========================================

doctorOptions.forEach(function (option) {

    option.addEventListener("click", function (e) {

        e.stopPropagation();

        doctorName.textContent = this.dataset.name;

        doctorAvatar.src = this.dataset.avatar;

        doctorDropdown.classList.remove("show");

        doctorSelect.classList.remove("open");

    });

});

// ==========================================
// CLOSE DROPDOWN WHEN CLICKING OUTSIDE
// ==========================================

document.addEventListener("click", function () {

    doctorDropdown.classList.remove("show");

    doctorSelect.classList.remove("open");

});

// ==========================================
// TODAY'S DATE AS MINIMUM DATE
// ==========================================

const today = new Date().toISOString().split("T")[0];

appointmentDate.min = today;

// ==========================================
// LIVE CHARACTER COUNTER
// ==========================================

reason.addEventListener("input", function () {

    console.log("Reason:", reason.value.length, "characters");

});

notes.addEventListener("input", function () {

    console.log("Notes:", notes.value.length, "characters");

});

// ==========================================
// FORM SUBMISSION
// ==========================================

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const appointment = {

        doctor: doctorName.textContent,

        reason: reason.value.trim(),

        notes: notes.value.trim(),

        date: appointmentDate.value

    };

    // =====================
    // VALIDATION
    // =====================

    if (appointment.reason === "") {

        alert("Please enter the reason for your appointment.");

        reason.focus();

        return;

    }

    if (appointment.date === "") {

        alert("Please choose an appointment date.");

        appointmentDate.focus();

        return;

    }

    // =====================
    // SAVE TO LOCAL STORAGE
    // =====================

    localStorage.setItem(

        "appointment",

        JSON.stringify(appointment)

    );

    console.log(appointment);

    alert(

        "Appointment request submitted successfully!"

    );

    form.reset();

    // Restore Default Doctor

    doctorName.textContent = "Dr. Adam Smith";

    doctorAvatar.src =

    "https://i.pravatar.cc/50?img=12";

});

// ==========================================
// AUTO RESIZE TEXTAREA
// ==========================================

const textareas = document.querySelectorAll("textarea");

textareas.forEach(function (textarea) {

    textarea.addEventListener("input", function () {

        this.style.height = "auto";

        this.style.height = this.scrollHeight + "px";

    });

});

// ==========================================
// HOVER EFFECT ON DOCTOR OPTIONS
// ==========================================

doctorOptions.forEach(function (option) {

    option.addEventListener("mouseenter", function () {

        this.style.background = "#1f2937";

    });

    option.addEventListener("mouseleave", function () {

        this.style.background = "";

    });

});

// ==========================================
// DATE VALIDATION
// ==========================================

appointmentDate.addEventListener("change", function () {

    if (appointmentDate.value < today) {

        alert("Please select today or a future date.");

        appointmentDate.value = "";

    }

});

// ==========================================
// PAGE LOADED
// ==========================================

window.addEventListener("load", function () {

    console.log("CarePulse Appointment Page Loaded Successfully.");

});g