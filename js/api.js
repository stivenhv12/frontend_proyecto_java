const API_URL = "http://localhost:8081";

function getToken() {
    return localStorage.getItem("token");
}

async function apiRequest(endpoint, method = "GET", body = null) {

    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    // Solo agregar token si existe
    if (getToken()) {
        options.headers["Authorization"] = "Bearer " + getToken();
    }

    if (body) {
        options.body = JSON.stringify(body);
    }

    const response = await fetch(API_URL + endpoint, options);

    if (response.status === 401) {
        logout();
        throw new Error("Sesión expirada");
    }

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Error en la petición");
    }

    return response.json();
}

