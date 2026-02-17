const API_URL = "http://localhost:8081";
const token = localStorage.getItem("token");
const herramientaId = localStorage.getItem("herramientaSeleccionada");

if (!token) {
    alert("Debes iniciar sesión");
    window.location.href = "index.html";
}

if (!herramientaId) {
    alert("No se seleccionó ninguna herramienta");
    window.location.href = "herramientas.html";
}

// 🔥 Cargar información de la herramienta
async function cargarHerramientaSeleccionada() {
    try {
        const response = await fetch(`${API_URL}/herramientas/${herramientaId}`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Error al cargar herramienta");
        }

        const herramienta = await response.json();

        document.getElementById("herramientaInfo").innerHTML = `
            <div class="card">
                <h3>${herramienta.nombre}</h3>
                <p><strong>Categoría:</strong> ${herramienta.categoria}</p>
                <p><strong>Precio por día:</strong> $${herramienta.precioPorDia}</p>
                <p><strong>Stock disponible:</strong> ${herramienta.stock}</p>
            </div>
        `;

    } catch (error) {
        console.error(error);
        alert("Error cargando herramienta");
    }
}

async function crearReserva() {

    const fechaInicio = document.getElementById("fechaInicio").value;
    const fechaFin = document.getElementById("fechaFin").value;

    if (!fechaInicio || !fechaFin) {
        alert("Debes seleccionar ambas fechas");
        return;
    }

    const data = {
        herramientaId: parseInt(herramientaId),
        fechaInicio: fechaInicio,
        fechaFin: fechaFin
    };

    try {
        const response = await fetch(`${API_URL}/reservas`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(data)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText);
        }

        alert("Reserva creada correctamente");

        localStorage.removeItem("herramientaSeleccionada");
        window.location.href = "dashboard.html";

    } catch (error) {
        console.error(error);
        alert("No se pudo crear la reserva: " + error.message);
    }
}

cargarHerramientaSeleccionada();



