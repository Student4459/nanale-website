document.getElementById("logout").addEventListener("click", function() {
    sessionStorage.removeItem("isLoggedIn");
    window.location.href = "login.html"
});