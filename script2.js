// ------------------- SIGNUP VALIDATION -------------------
function signupValidation() {
    const fname = document.getElementById("firstname").value.trim();
    const lname = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim();
    const pwd = document.getElementById("pwd").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const agree = document.getElementById("agree").checked;

    if (!fname || !lname || !email || !pwd || !phone) {
        alert("All fields are required!");
        return false;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,4}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
        return false;
    }

    if (pwd.length < 6) {
        alert("Password must be at least 6 characters long!");
        return false;
    }

    if (!agree) {
        alert("You must agree to the terms and conditions.");
        return false;
    }

    // Save user data in localStorage
    const userData = { fname, lname, email, pwd, phone };
    localStorage.setItem("userData", JSON.stringify(userData));
    alert("Sign-Up Successful! Redirecting to Login...");
    window.location.href = "login.html";
    return false;
}

// ------------------- LOGIN VALIDATION -------------------
function loginValidation() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!email || !password) {
        alert("Please fill in all fields!");
        return false;
    }

    const storedData = JSON.parse(localStorage.getItem("userData"));

    if (storedData && storedData.email === email && storedData.pwd === password) {
        alert("Login Successful! Redirecting to Home Page...");
        window.location.href = "index.html"; // ✅ redirect to home page
        return false;
    } else {
        alert("Invalid email or password!");
        return false;
    }
}
