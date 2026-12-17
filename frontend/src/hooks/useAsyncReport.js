import { useEffect, useState } from "react";

export function useAsyncReport(fetchFunction, selectedParam) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [retryKey, setRetryKey] = useState(0);

    const retry = () => setRetryKey((key) => key + 1);

    useEffect(() => {
        const controller = new AbortController();

        async function cargarDatos() {
            setLoading(true);
            setError(null);

            try {
                const reporte = await fetchFunction(selectedParam, { signal: controller.signal });
                setData(reporte);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        cargarDatos();
        return () => controller.abort();
    }, [fetchFunction, selectedParam, retryKey]);

    return {
        data,
        setData,
        loading,
        error,
        retry
    };
}
