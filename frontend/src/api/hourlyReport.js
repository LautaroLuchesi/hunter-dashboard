import { fetchApi } from "./client";

export async function getHourlyReport(fecha, options = {}) {
    return fetchApi("/api/hourly-report", { fecha }, options);
}
