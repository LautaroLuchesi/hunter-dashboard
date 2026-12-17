import "../styles/ReportError.css";

function ReportError({ error, onRetry, title = "No pudimos cargar el reporte" }) {
    return (
        <main className="report-error-page">
            <section className="report-error-card" role="alert" aria-live="polite">
                <div className="report-error-icon" aria-hidden="true">!</div>
                <h1>{title}</h1>
                <p>{error?.message || "Ocurrió un problema inesperado. Volvé a intentarlo."}</p>
                <button className="report-error-retry" type="button" onClick={onRetry}>
                    Intentar nuevamente
                </button>
            </section>
        </main>
    );
}

export default ReportError;
