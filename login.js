const VALID_USER = {
    email: "Frontial@gmail.com",
    password: "Frontial@123"
};

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const errorMsg = document.getElementById("errorMsg");

    if (email === VALID_USER.email && password === VALID_USER.password){
        errorMsg.style.color = "green";
        errorMsg.textContent = "Logged in successfully";

        sessionStorage.setItem("isLoggedIn", "true");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 500);
    } else {
        errorMsg.style.color = "red";
        errorMsg.textContent = "Invalid email or password";
    }
});
