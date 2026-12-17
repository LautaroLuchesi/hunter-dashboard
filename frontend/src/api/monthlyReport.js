import { fetchApi } from "./client";

export async function getMonthlyReport(mes, options = {}) {
    return fetchApi("/api/monthly-report", { mes }, options);
}
