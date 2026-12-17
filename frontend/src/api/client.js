const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export async function fetchApi(endpoint, params = {}, options = {}) {
    const url = new URL(endpoint, API_BASE_URL);
    
    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== "") {
            url.searchParams.append(key, value);
        }
    });

    const response = await fetch(url.toString(), {
        signal: options.signal
    });

    if (!response.ok) {
        throw new Error("Error en la solicitud a la API");
    }

    return response.json();
}
