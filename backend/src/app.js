const express = require("express");
const cors = require("cors");

const reportRoutes = require("./routes/report.routes");
const hourlyReportRoutes = require("./routes/hourlyReport.routes");
const monthlyReportRoutes = require("./routes/monthlyReport.routes");

const app = express();

const defaultAllowedOrigins = [
    "http://localhost:5173",
    "https://hunter-dashboard-nine.vercel.app"
];

const allowedOrigins = process.env.ALLOWED_ORIGINS
    ? process.env.ALLOWED_ORIGINS.split(",").map(origin => origin.trim()).filter(Boolean)
    : defaultAllowedOrigins;

const corsOptions = {
    origin: function (origin, callback) {
        // Permitir solicitudes sin encabezado Origin (como curl, Postman, server-to-server)
        if (!origin) return callback(null, true);
        if (allowedOrigins.indexOf(origin) !== -1) {
            callback(null, true);
        } else {
            callback(new Error("Bloqueado por la política CORS"));
        }
    }
};

app.use(cors(corsOptions));
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend Hunter funcionando");
});

app.use("/api/report", reportRoutes);
app.use("/api/hourly-report", hourlyReportRoutes);
app.use("/api/monthly-report", monthlyReportRoutes);

module.exports = app;
