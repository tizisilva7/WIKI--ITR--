import { Link, useParams } from "react-router-dom";
import { apuntes, buscarApunte, DIVISIONES } from "../data/apuntes.js";

function Apunte() {
  const { id } = useParams();
  const apunte = id ? buscarApunte(id) : apuntes[0];

  if (!apunte) {
    return (
      <div className="apunte-page">
        <p className="sin-resultados">
          No encontramos ese apunte. <Link to="/apuntes">Volver a los apuntes</Link>
        </p>
      </div>
    );
  }

  const division = DIVISIONES[apunte.division];

  return (
    <div className="apunte-page">
      <div className="apunte-container">
        <nav className="breadcrumb">
          <Link to="/">Inicio</Link> ›{" "}
          <Link to={`/apuntes?division=${apunte.division}`}>{division.corto}</Link> ›{" "}
          <span>{apunte.materia}</span>
        </nav>

        <div className="apunte-card-main">
          <div className="apunte-contenido">
            <div className="titulo-banner-yellow">
              <h1>{apunte.titulo.toUpperCase()}</h1>
            </div>

            <h2 className="materia-subtitulo">
              {apunte.materia} · {apunte.anio}° año · {division.corto}
            </h2>

            <p className="intro-texto">{apunte.intro}</p>

            <p className="subseccion-titulo">Qué vas a encontrar en este apunte:</p>

            <ul className="puntos-lista">
              {apunte.puntos.map(([titulo, texto]) => (
                <li key={titulo}>
                  <strong>{titulo}:</strong> {texto}
                </li>
              ))}
            </ul>

            <div className="meta-info-box">
              <div className="autor-yellow-box">
                <p>
                  <strong>Autor original:</strong> {apunte.autor} (editado por
                  última vez {apunte.editado}, con aportes de otros{" "}
                  {apunte.colaboradores} estudiantes).
                </p>
              </div>
              <div className="resenas-grey-box">
                <p className="rating-texto">
                  ⭐ <strong>{apunte.puntaje}/5</strong> (basado en {apunte.resenas} reseñas).
                </p>
                <p className="verificado-texto">
                  <strong>Estado del contenido:</strong>{" "}
                  {apunte.verificado
                    ? "Verificado por la comunidad (revisión técnica aprobada)."
                    : "Pendiente de revisión por la comunidad."}
                </p>
              </div>
            </div>
          </div>

          <div className="apunte-sidebar-descargas">
            {apunte.archivos ? (
              <>
                <a
                  className="btn-descarga"
                  href={apunte.archivos.ver}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="icon-doc">👁</span>
                  Ver apunte
                </a>
                <a
                  className="btn-descarga"
                  href={apunte.archivos.descargar}
                  download
                >
                  <span className="icon-doc">⬇</span>
                  Descargar PDF
                </a>
              </>
            ) : (
              <p className="sin-archivo">
                Este apunte todavía no tiene PDF.{" "}
                <Link to="/subir">¿Lo subís vos?</Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Apunte;
