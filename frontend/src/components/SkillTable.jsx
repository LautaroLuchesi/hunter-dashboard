import { useMemo } from "react";
import { ordenarAsesores } from "../utils/sortUtils";
import { calcularTotales } from "../utils/calcUtils";
import TurnoTable from "./TurnoTable";
import TotalCard from "./TotalCard";
import PresentismoCard from "./PresentismoCard";

function SkillTable({
    titulo,
    skill,
    color,
    datos = [],
    presentismo = []
}) {

    const { tm, tt, totalTM, totalTT, totalDiario } = useMemo(() => {
        const registros = datos.filter(
            (asesor) =>
                asesor.skill.toUpperCase() === skill.toUpperCase()
        );

        const tmOrdenado = ordenarAsesores(
            registros.filter((asesor) => asesor.turno === "TM")
        );

        const ttOrdenado = ordenarAsesores(
            registros.filter((asesor) => asesor.turno === "TT")
        );

        return {
            tm: tmOrdenado,
            tt: ttOrdenado,
            totalTM: calcularTotales(tmOrdenado),
            totalTT: calcularTotales(ttOrdenado),
            totalDiario: calcularTotales(registros)
        };
    }, [datos, skill]);

    return (

        <div className={`skill-table ${color}`}>

            <h2 className="skill-title">{titulo}</h2>

            <div className="turnos-container">

                <TurnoTable
                    titulo="TM"
                    color={color}
                    registros={tm}
                    total={totalTM}
                />

                <TurnoTable
                    titulo="TT"
                    color={color}
                    registros={tt}
                    total={totalTT}
                />

            </div>

            <div className="cards-container">

                <PresentismoCard
                    color={color}
                    registros={presentismo}
                />

                <TotalCard
                    color={color}
                    total={totalDiario}
                />

            </div>

        </div>

    );

}

export default SkillTable;