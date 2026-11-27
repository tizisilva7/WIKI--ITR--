import { useState } from "react";
import { ANIOS, DIVISIONES, divisionesPorAnio } from "../data/apuntes.js";

// Primero se elige el año. De 1° a 3° la división queda en "Ciclo básico";
// de 4° a 7° se elige Programación o Mecánica.
function SelectorCursada({ anioInicial = 1, divisionInicial }) {
  const [anio, setAnio] = useState(anioInicial);
  const opciones = divisionesPorAnio(anio);
  const [division, setDivision] = useState(
    opciones.includes(divisionInicial) ? divisionInicial : opciones[0],
  );

  const cambiarAnio = (nuevo) => {
    setAnio(nuevo);
    const nuevasOpciones = divisionesPorAnio(nuevo);
    if (!nuevasOpciones.includes(division)) setDivision(nuevasOpciones[0]);
  };

  return (
    <div className="campos-fila">
      <div className="campo">
        <label>Año</label>
        <select value={anio} onChange={(e) => cambiarAnio(Number(e.target.value))}>
          {ANIOS.map((a) => (
            <option key={a} value={a}>
              {a}° año
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label>División</label>
        <select
          value={division}
          onChange={(e) => setDivision(e.target.value)}
          disabled={opciones.length === 1}
        >
          {opciones.map((d) => (
            <option key={d} value={d}>
              {DIVISIONES[d].corto}
            </option>
          ))}
        </select>
        {opciones.length === 1 && (
          <span className="ayuda-campo">
            De 1° a 3° todos cursan el ciclo básico.
          </span>
        )}
      </div>
    </div>
  );
}

export default SelectorCursada;
