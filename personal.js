// ===========================
// SELECT FORM
// ===========================

const form =
document.getElementById("registrationForm");

// ===========================
// SUBMIT EVENT
// ===========================

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        // ===========================
        // PERSONAL INFORMATION
        // ===========================

        const fullName =
        document.getElementById("fullname").value.trim();

        const email =
        document.getElementById("email").value.trim();

        const phone =
        document.getElementById("phone").value.trim();

        const dob =
        document.getElementById("dob").value;

        const gender =
        document.getElementById("gender").value;

        // ===========================
        // MEDICAL INFORMATION
        // ===========================

        const physician =
        document.getElementById("physician").value;

        const insurance =
        document.getElementById("insurance").value.trim();

        // ===========================
        // IDENTIFICATION
        // ===========================

        const idNumberInput =
        document.getElementById("idNumber");

        const idNumber =
        idNumberInput
        ? idNumberInput.value.trim()
        : "";

        // ===========================
        // CONSENT CHECKBOXES
        // ===========================

        const consent1 =
        document.getElementById("consent1");

        const consent2 =
        document.getElementById("consent2");

        const consent3 =
        document.getElementById("consent3");

        // ===========================
        // GENERAL VALIDATION
        // ===========================

        if (
            fullName === "" ||
            email === "" ||
            phone === "" ||
            dob === "" ||
            gender === ""
        ) {

            alert(
                "Please fill in all required fields."
            );

            return;
        }

        // ===========================
        // EMAIL VALIDATION
        // ===========================

        const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert(
                "Please enter a valid email address."
            );

            return;
        }

        // ===========================
        // PHONE VALIDATION
        // ===========================

        if (phone.length < 11) {

            alert(
                "Phone number must be at least 11 digits."
            );

            return;
        }

        // ===========================
        // ID NUMBER VALIDATION
        // ===========================

        if (
            idNumberInput &&
            idNumberInput.hasAttribute("required") &&
            idNumber === ""
        ) {

            alert(
                "Please enter Identification Number."
            );

            return;
        }

        // ===========================
        // CONSENT VALIDATION
        // ===========================

        if (
            !consent1.checked ||
            !consent2.checked ||
            !consent3.checked
        ) {

            alert(
                "Please accept all consent agreements."
            );

            return;
        }

        // ===========================
        // CREATE PATIENT OBJECT
        // ===========================

        const patientData = {

            fullName,
            email,
            phone,
            dob,
            gender,
            physician,
            insurance,
            idNumber

        };

        // ===========================
        // SAVE TO LOCAL STORAGE
        // ===========================

        localStorage.setItem(
            "patientData",
            JSON.stringify(patientData)
        );

        // ===========================
        // SUCCESS MESSAGE
        // ===========================

        alert(
            "Registration Successful!"
        );

        console.log(patientData);

        form.reset();

        // Hide ID field again after reset
        document
        .getElementById(
            "idNumberContainer"
        ).style.display = "none";

    });

}

// ===========================
// AGE CALCULATOR
// ===========================

const dobInput =
document.getElementById("dob");

if (dobInput) {

    dobInput.addEventListener(
        "change",
        function () {

            if (!this.value) return;

            const birthDate =
            new Date(this.value);

            const today =
            new Date();

            let age =
            today.getFullYear() -
            birthDate.getFullYear();

            const monthDiff =
            today.getMonth() -
            birthDate.getMonth();

            if (
                monthDiff < 0 ||
                (
                    monthDiff === 0 &&
                    today.getDate() <
                    birthDate.getDate()
                )
            ) {
                age--;
            }

            console.log(
                "Calculated Age:",
                age
            );

        }
    );

}

// ===========================
// ID TYPE TOGGLE
// ===========================

const idType =
document.getElementById("idType");

const idNumberContainer =
document.getElementById(
    "idNumberContainer"
);

const idField =
document.getElementById("idNumber");

if (
    idType &&
    idNumberContainer &&
    idField
) {

    idType.addEventListener(
        "change",
        function () {

            const noIdRequired = [
                "",
                "birth_certificate"
            ];

            if (
                noIdRequired.includes(
                    this.value
                )
            ) {

                idNumberContainer
                .style.display = "none";

                idField.value = "";

                idField.removeAttribute(
                    "required"
                );

            } else {

                idNumberContainer
                .style.display = "block";

                idField.setAttribute(
                    "required",
                    "required"
                );

            }

        }
    );

}

// ===========================
// FILE UPLOAD VALIDATION
// ===========================

const fileInput =
document.getElementById(
    "documentUpload"
);

if (fileInput) {

    fileInput.addEventListener(
        "change",
        function () {

            const file =
            this.files[0];

            if (!file) return;

            if (
                file.size > 5000000
            ) {

                alert(
                    "File size should not exceed 3MB."
                );

                this.value = "";

                return;
            }           
        }
    );

}