// booking.js

import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    collection,
    addDoc,
    serverTimestamp,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";


// ================================
// HTML Elements
// ================================

const patientName = document.getElementById("patient-name-display");

const doctorSelect = document.getElementById("doctor");

const bookBtn = document.getElementById("bookAppointmentBtn");

const errorMessage = document.getElementById("errorMessage");


// ================================
// Check Logged-in User
// ================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";

        return;

    }

    try {

        // Read patient profile

        const userRef = doc(db, "users", user.uid);

        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {

            patientName.textContent =
                "Welcome " + userSnap.data().fullName;

        }

        else {

            patientName.textContent =
                "Welcome " + user.email;

        }

    }

    catch (error) {

        console.log(error);

    }

});


// ================================
// Open Calendly
// ================================

bookBtn.addEventListener("click", () => {

    errorMessage.textContent = "";

    const doctor = doctorSelect.value;

    if (doctor === "") {

        errorMessage.textContent =
            "Please select a doctor.";

        return;

    }

    Calendly.initPopupWidget({

        url:
        "https://calendly.com/chigozievictor517/new-meeting"

    });

});


// ================================
// Detect Successful Booking
// ================================

window.addEventListener("message", async (event) => {

    if (event.data.event !== "calendly.event_scheduled") {

        return;

    }

    const user = auth.currentUser;

    if (!user) {

        alert("Please login again.");

        return;

    }

    try {

        // ==========================
        // Save Appointment
        // ==========================

        const appointmentRef = await addDoc(

            collection(db, "appointments"),

            {

                patientId: user.uid,

                doctor: doctorSelect.value,

                patientEmail: user.email,

                calendlyEventUri:

                    event.data.payload.event.uri,

                status: "scheduled",

                createdAt:

                    serverTimestamp()

            }

        );


        // ==========================
        // Generate Queue Number
        // ==========================

        const ticketNumber =

            "T-" +

            Math.floor(

                100 +

                Math.random() * 900

            );


        // ==========================
        // Save Queue
        // ==========================

        const queueRef = await addDoc(

            collection(db, "queue"),

            {

                patientId: user.uid,

                appointmentId:

                    appointmentRef.id,

                doctor:

                    doctorSelect.value,

                ticketNumber:

                    ticketNumber,

                status:

                    "waiting",

                joinedAt:

                    serverTimestamp()

            }

        );


        // ==========================
        // Success Message
        // ==========================

        alert(

            "Appointment booked successfully!\n\nYour Queue Number is "

            + ticketNumber

        );


        // ==========================
        // Redirect
        // ==========================

        window.location.href =

            `queue-tracker.html?queueId=${queueRef.id}`;

    }

    catch (error) {

        console.error(error);

        errorMessage.textContent =

            "Something went wrong while booking.";

    }

});