
const adminLoginForm = document.getElementById("adminLoginForm");

const loginMessage = document.getElementById("loginMessage");

const loginButton = document.getElementById("loginButton");

adminLoginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    loginButton.disabled = true;
    loginButton.textContent = "Logging in...";

    loginMessage.textContent = "";

    try {
        const response = await fetch(
            "http://https://sahil-portfolio-backend-0eu5.onrender.com/api/admin/login",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Login failed.");
        }

        sessionStorage.setItem("adminToken", data.token);

        sessionStorage.setItem(
            "adminUser",
            JSON.stringify(data.admin)
        );

        loginMessage.style.color = "green";
        loginMessage.textContent = "Login successful!";

        window.location.href = "admin-dashboard.html";

    } catch (error) {
        loginMessage.style.color = "red";
        loginMessage.textContent = error.message;

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login to Dashboard";
    }
});