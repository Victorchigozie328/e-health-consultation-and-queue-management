import { auth, db } from "./firebase-config.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const form = document.getElementById("loginForm");
form.addEventListener("submit", async (e) => {

    e.preventDefault();

    document.getElementById("errorMessage").textContent = "";

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {

        // Login
        const userCredential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        const user = userCredential.user;

        // Read Firestore
        const userDoc =
            await getDoc(doc(db, "users", user.uid));

        if (!userDoc.exists()) {

            alert("User profile not found.");
            return;

        }

        const data = userDoc.data();

        if (data.role === "patient") {

    window.location.href = "booking.html";

}
else if (data.role === "doctor") {

    window.location.href = "booking.html";

}
else if (data.role === "staff") {

    window.location.href = "booking.html";

}
        else {

            alert("Unknown user role.");

        }

    } catch (error) {

        const errorMessage =
            document.getElementById("errorMessage");

        switch (error.code) {

            case "auth/invalid-credential":
                errorMessage.textContent =
                    "Invalid email or password.";
                break;

            case "auth/user-not-found":
                errorMessage.textContent =
                    "No account found with this email.";
                break;

            case "auth/wrong-password":
                errorMessage.textContent =
                    "Incorrect password.";
                break;

            case "auth/invalid-email":
                errorMessage.textContent =
                    "Please enter a valid email.";
                break;

            case "auth/too-many-requests":
                errorMessage.textContent =
                    "Too many failed attempts. Try again later.";
                break;

            default:
                errorMessage.textContent =
                    "Login failed. Please try again.";
                console.error(error);

        }

    }
});