import { useNavigate, useSearchParams } from "react-router-dom";
import { apuntes, DIVISIONES } from "../data/apuntes.js";

const FILTROS = [
  { valor: "", texto: "Todos" },
  { valor: "basico", texto: DIVISIONES.basico.corto },
  { valor: "P", texto: DIVISIONES.P.corto },
  { valor: "M", texto: DIVISIONES.M.corto },
];

function Apuntes() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const division = DIVISIONES[params.get("division")] ? params.get("division") : "";

  const lista = apuntes
    .filter((a) => !division || a.division === division)
    .sort((a, b) => b.puntaje - a.puntaje);

  const [destacado, ...otros] = lista;

  const elegirFiltro = (valor) => setParams(valor ? { division: valor } : {});

  return (
    <div className="apuntes-page">
      <div className="banner-subnav">
        <span>
          {division
            ? `APUNTES: ${DIVISIONES[division].largo.toUpperCase()}`
            : "TODOS LOS APUNTES Y NOTAS"}
        </span>
      </div>

      <div className="filtros-division">
        {FILTROS.map((f) => (
          <button
            key={f.texto}
            className={`filtro-btn ${division === f.valor ? "filtro-activo" : ""}`}
            onClick={() => elegirFiltro(f.valor)}
          >
            {f.texto}
          </button>
        ))}
      </div>

      {!destacado ? (
        <p className="sin-resultados">Todavía no hay apuntes en esta división.</p>
      ) : (
        <div className="apuntes-layout">
          <div className="columna-secundaria">
            {otros.slice(0, 3).map((a) => (
              <div
                key={a.id}
                className="card-secundaria"
                onClick={() => navigate(`/apunte/${a.id}`)}
              >
                <span className="label-destacado-sec">Otros destacados:</span>
                <p className="texto-destacado-sec">{a.materia}</p>
                <p className="meta-card">
                  {a.anio}° año · {DIVISIONES[a.division].corto} · ⭐ {a.puntaje}
                </p>
              </div>
            ))}
          </div>

          <div className="columna-principal">
            <div
              className="card-principal"
              onClick={() => navigate(`/apunte/${destacado.id}`)}
            >
              <h2>
                <span className="label-destacado-pri">Destacado de la semana:</span>{" "}
                {destacado.materia}
              </h2>
              <p className="meta-card meta-card-pri">
                {destacado.anio}° año · {DIVISIONES[destacado.division].corto} · ⭐{" "}
                {destacado.puntaje} ({destacado.resenas} reseñas)
              </p>
              <p className="descripcion-principal">{destacado.resumen}</p>
              <p className="ver-mas">Ver apunte →</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Apuntes;
