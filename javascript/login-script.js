const loginForm = document.getElementById("loginForm")
const errorMessage = document.getElementById("errorMessage")

loginForm.addEventListener("submit", function(event){
    event.preventDefault();

    console.log("Login button clicked!");

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "staff" && password === "cafe123") {
        sessionStorage.setItem("isLoggedIn", "true");
        window.location.href = "admin.html";

    } else {
        errorMessage.textContent = "Incorrect username or password.";
    }

});