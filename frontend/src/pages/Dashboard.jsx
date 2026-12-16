import { useEffect, useState, useMemo } from "react";
import { useReport } from "../hooks/useReport";
import DateSelector from "../components/DateSelector";
import AdvisorTable from "../components/AdvisorTable";
import ResumenSkillTurno from "../components/ResumenSkillTurno";
import "../styles/dashboard.css";
import "../styles/skillTable.css";
import GeneralKpi from "../components/GeneralKpi";
import { skills } from "../config/skills";
import SkillTable from "../components/SkillTable";
import { agruparAsesores } from "../utils/advisorUtils";
import logoGout from "../assets/Logo_gout.png";
import logoHunter from "../assets/Logo_hunter.png";
import { useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import { FiBarChart2 } from "react-icons/fi";
import LoadingScreen from "../components/LoadingScreen";
import ReportError from "../components/ReportError";
import "../styles/LoadingScreen.css";

function Dashboard() {

    const navigate = useNavigate();

    const [fechaSeleccionada, setFechaSeleccionada] = useState("");
    const [retryKey, setRetryKey] = useState(0);

    const {
        fechas,
        dashboard,
        asesores,
        loading,
        error,
        presentismo
    } = useReport(fechaSeleccionada, retryKey);

    const asesoresAgrupados = useMemo(() => agruparAsesores(asesores), [asesores]);

    useEffect(() => {

        if (fechas.length > 0 && !fechaSeleccionada) {
            setFechaSeleccionada(fechas[fechas.length - 1]);
        }

    }, [fechas, fechaSeleccionada]);

    if (loading) {
        return <LoadingScreen />;
    }

    if (error) {
        return <ReportError error={error} onRetry={() => setRetryKey((key) => key + 1)} title="No pudimos cargar el dashboard" />;
    }

    return (

        <div className="dashboard">

            <Header
                title="Seguimiento Hunter Uruguay"
                date={fechaSeleccionada}
                navigation={[
                    {
                        label: "Reporte por Hora",
                        link: "/hourly-report"
                    },
                    {
                        label: "Reporte Mensual",
                        link: "/monthly-report"
                    }
                ]}
            />

            <section className="dashboard-section">

                <DateSelector
                    fechas={fechas}
                    fecha={fechaSeleccionada}
                    onChange={setFechaSeleccionada}
                />

                <GeneralKpi dashboard={dashboard} />

            </section>


            <section className="dashboard-section">

                <h2 className="section-title">
                    Rendimiento por Skill
                </h2>

                <div className="resumen-grid">

                    {skills.map((skill) => (

                        <ResumenSkillTurno
                            key={skill.key}
                            titulo={skill.titulo}
                            datos={dashboard[skill.key]}
                        />

                    ))}

                </div>

            </section>

            <section className="dashboard-section">

                <h2 className="section-title">
                    Rendimiento detallado por asesor y skill
                </h2>

                <SkillTable
                    titulo="Inbound"
                    skill="INBOUND"
                    color="inbound"
                    datos={asesores}
                    presentismo={presentismo}
                />

                <SkillTable
                    titulo="Google"
                    skill="Google"
                    color="google"
                    datos={asesores}
                    presentismo={presentismo}
                />

                <SkillTable
                    titulo="Facebook"
                    skill="Facebook"
                    color="facebook"
                    datos={asesores}
                    presentismo={presentismo}
                />

                <SkillTable
                    titulo="Formulario"
                    skill="Formulario"
                    color="formulario"
                    datos={asesores}
                    presentismo={presentismo}
                />

            </section>


            <section className="dashboard-section">

                <h2 className="section-title">
                    Detalle de Asesores
                </h2>

                <AdvisorTable
                    datos={asesoresAgrupados}
                />

            </section>

        </div>

    );

}

export default Dashboard;