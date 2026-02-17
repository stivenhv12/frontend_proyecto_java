const API_URL = "http://localhost:8081";
const token = localStorage.getItem("token");

if (!token) {
    alert("Debes iniciar sesión");
    window.location.href = "index.html";
}

async function cargarHerramientas() {

    try {
        const response = await fetch(`${API_URL}/herramientas`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Error al cargar herramientas");
        }

        const herramientas = await response.json();
        const container = document.getElementById("herramientasContainer");
        container.innerHTML = "";

        herramientas.forEach(h => {

            const card = document.createElement("div");
            card.classList.add("card");

            let stockClass = "stock-alto";
            if (h.stock <= 2 && h.stock > 0) stockClass = "stock-bajo";
            if (h.stock === 0) stockClass = "stock-agotado";

            card.innerHTML = `
                <h3>${h.nombre}</h3>
                <p><strong>Categoría:</strong> ${h.categoria}</p>
                <p>${h.descripcion || "Sin descripción"}</p>
                <p><strong>Precio por día:</strong> $${h.precioPorDia}</p>
                
                <p class="${stockClass}">
                    Stock disponible: ${h.stock}
                </p>

                ${h.stock > 0 
                    ? `<button onclick="irAReservar(${h.id})">Reservar</button>` 
                    : `<button disabled>Agotado</button>`
                }
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error(error);
        alert("Error al cargar herramientas");
    }
}

function irAReservar(id) {
    localStorage.setItem("herramientaSeleccionada", id);
    window.location.href = "reservas.html";
}

cargarHerramientas();





