import React from "react";
import "../../styles/hourly/QueueHourlyTable.css";
import {
    redondearAgentesPromedio,
    tieneActividadCola
} from "../../utils/calcUtils";

const formatHora = (hora) => {
    return `${String(hora).padStart(2, "0")}:00`;
};

const QueueHourlyTable = ({
    cola = [],
    totalesCola = [],
    fecha
}) => {

    const horasConActividad = cola.filter(tieneActividadCola);

    const totalDelDia = totalesCola.find(
        (registro) => registro.fecha === fecha
    );

    return (
        <div className="queue-hourly-table-container">

            <table className="queue-hourly-table">

                <thead>
                    <tr>
                        <th>Hora</th>
                        <th>Agentes Promedio</th>
                        <th>Llamadas Totales</th>
                        <th>Abandonadas (En Ringing)</th>
                        <th>Abandonadas (En Cola)</th>
                    </tr>
                </thead>

                <tbody>

                    {horasConActividad.map((registro) => (

                        <tr key={registro.hora}>

                            <td>
                                {formatHora(registro.hora)}
                            </td>

                            <td>
                                {redondearAgentesPromedio(registro.agentes)}
                            </td>

                            <td>
                                {registro.llamadasTotales}
                            </td>

                            <td>
                                {registro.abandonadasRinging}
                            </td>

                            <td>
                                {registro.abandonadasCola}
                            </td>

                        </tr>

                    ))}

                    {totalDelDia && (
                        <tr className="queue-hourly-total-row">

                            <td>
                                <strong>TOTALES</strong>
                            </td>

                            <td>
                                —
                            </td>

                            <td>
                                <strong>{totalDelDia.llamadasTotales}</strong>
                            </td>

                            <td>
                                <strong>{totalDelDia.abandonadasRinging}</strong>
                            </td>

                            <td>
                                <strong>{totalDelDia.abandonadasCola}</strong>
                            </td>

                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
};

export default QueueHourlyTable;