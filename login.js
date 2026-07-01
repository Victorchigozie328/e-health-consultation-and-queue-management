const form = document.getElementById("loginForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "") {
        alert("Please enter your email address");
        return;
    }

    if (password === "") {
        alert("Please enter your password");
        return;
    }

    // Example credentials
    if (
        email === "admin@carepulse.com" &&
        password === "123456"
    ) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    }
    else {
        alert("Invalid email or password");
    }

});