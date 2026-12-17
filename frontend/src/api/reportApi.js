import { fetchApi } from "./client";

export async function getReport(fecha, options = {}) {
    return fetchApi("/api/report", { fecha }, options);
}
