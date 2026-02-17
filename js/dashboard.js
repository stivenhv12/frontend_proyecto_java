document.addEventListener("DOMContentLoaded", async () => {

    requireAuth();

    try {

        const usuario = await apiRequest("/usuarios/me");

        const usuarioInfo = document.getElementById("usuarioInfo");
        usuarioInfo.innerText = `${usuario.nombre} | ${usuario.rol.nombre}`;

        // 🔥 Control por rol
        const rol = usuario.rol.nombre;

        if (rol === "CLIENTE") {
            document.getElementById("btnHerramientas").style.display = "block";
            document.getElementById("btnReservas").style.display = "block";
        }

        if (rol === "PROVEEDOR") {
            document.getElementById("btnHerramientas").style.display = "block";
        }

        if (rol === "ADMIN") {
            document.getElementById("btnHerramientas").style.display = "block";
            document.getElementById("btnReservas").style.display = "block";
        }

    } catch (error) {
        console.error(error);
    }
});


