document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

const user = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
    role: document.getElementById("role").value
};

try {
    const response = await fetch(
        "http://localhost:5000/api/users/register",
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
      alert("Registration Successful");
      window.location.href = "login.html";
    } else {
      const message = data.message || `Registration failed (status ${response.status})`;
      alert(message);
      console.error("Registration error:", response.status, data);
    }
  } catch (error) {
    alert("Registration Failed: " + error.message);
    console.log(error);
  }

});
