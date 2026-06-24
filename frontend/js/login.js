document.getElementById("loginForm").addEventListener("submit", async (e) => {

e.preventDefault();

const user = {
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
};

try {

    const response = await fetch(
        "http://localhost:5000/api/users/login",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        }
    );

    const data = await response.json();

    if (response.ok) {
        localStorage.setItem(
            "user",
            JSON.stringify(data)
        );

        alert("Login Successful");

        if (data.role === "farmer") {
            window.location.href = "farmer-dashboard.html";
        } else {
            window.location.href = "products.html";
        }
    } else {
        const message = data.message || `Login failed (status ${response.status})`;
        alert(message);
        console.error("Login error:", response.status, data);
    }
} catch (error) {
    console.log(error);
    alert("Login Failed: " + error.message);
}

});
