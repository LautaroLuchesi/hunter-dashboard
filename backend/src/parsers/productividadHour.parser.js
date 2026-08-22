function normalizeProductividadDate(fecha) {

    if (!fecha) return "";

    const texto = String(fecha).trim();

    // DD/MM/YYYY
    if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(texto)) {

        const [dia, mes, anio] = texto.split("/");

        return `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;

    }

    // DD-MM-YYYY
    if (/^\d{1,2}-\d{1,2}-\d{4}$/.test(texto)) {

        const [dia, mes, anio] = texto.split("-");

        return `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;

    }

    // YYYY-MM-DD
    if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(texto)) {

        const [anio, mes, dia] = texto.split("-");

        return `${anio}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;

    }

    return texto;
}


function parseHora(hora) {

    if (hora === undefined || hora === null) {
        return null;
    }

    const texto = String(hora).trim();

    if (!texto || texto.toUpperCase() === "TOTALES") {
        return null;
    }

    // Ejemplo: "09:00" → 9
    const match = texto.match(/^(\d{1,2}):\d{2}$/);

    if (match) {
        return Number(match[1]);
    }

    // Por si Google Sheets devuelve solamente el número
    const numero = Number(texto);

    return Number.isFinite(numero)
        ? numero
        : null;
}


function parseNumero(valor) {

    if (
        valor === undefined ||
        valor === null ||
        String(valor).trim() === ""
    ) {
        return 0;
    }

    const numero = Number(
        String(valor)
            .trim()
            .replace(",", ".")
    );

    return Number.isFinite(numero)
        ? numero
        : 0;
}


function parseProductividadHour(filas) {

    const registros = [];

    const totales = [];

    filas.slice(1).forEach((fila) => {

        // A = Fecha
        const fecha = normalizeProductividadDate(fila[0]);

        // B = Rango Horario
        const horaTexto = fila[1];

        if (
            horaTexto &&
            String(horaTexto).trim().toUpperCase() === "TOTALES"
        ) {

            totales.push({
                fecha,
                llamadasTotales: parseNumero(fila[3]),
                abandonadasRinging: parseNumero(fila[6]),
                abandonadasCola: parseNumero(fila[7])
            });

            return;
        }

        // B = Rango Horario
        const hora = parseHora(horaTexto);

        // C = Agentes Promedio
        const agentes = parseNumero(fila[2]);

        // D = Llamadas Totales
        const llamadasTotales = parseNumero(fila[3]);

        // G = Llamadas Abandonadas (En Ringing)
        const abandonadasRinging = parseNumero(fila[6]);

        // H = Llamadas Abandonadas (En Cola)
        const abandonadasCola = parseNumero(fila[7]);

        // Ignorar filas inválidas
        if (!fecha || hora === null) {
            return;
        }

        registros.push({
            fecha,
            hora,
            agentes,
            llamadasTotales,
            abandonadasRinging,
            abandonadasCola
        });

    });

    return {
        registros,
        totales
    };
}


module.exports = {
    parseProductividadHour
};