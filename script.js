function login() {
    const password = document.getElementById("password").value;

    if (password.toLowerCase() === "respect+") {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("message").innerText =
            "Invalid Password";
    }
}