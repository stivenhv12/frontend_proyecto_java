document.getElementById("registerForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const rol = document.getElementById("rol").value;

    try {
        await fetch("http://localhost:8081/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre, email, password, rol })
        });

        document.getElementById("mensaje").innerText = "Cuenta creada correctamente";
        document.getElementById("mensaje").style.color = "green";

        setTimeout(() => {
            window.location.href = "index.html";
        }, 2000);

    } catch (error) {
        document.getElementById("mensaje").innerText = "Error al crear cuenta";
    }
});

