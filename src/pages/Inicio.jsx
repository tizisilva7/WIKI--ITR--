import { useNavigate } from "react-router-dom";

function Inicio() {
  const navigate = useNavigate();

  return (
    <div className="inicio-container">
      <div
        className="division-hitbox hitbox-p"
        role="link"
        tabIndex={0}
        onClick={() => navigate("/apuntes?division=P")}
        onKeyDown={(e) => e.key === "Enter" && navigate("/apuntes?division=P")}
      >
        <div className="division-visual visual-p">
          <div>
            <h2>DIVISIÓN: P</h2>
            <p className="division-subtitulo">Programación · 4° a 7° año</p>
          </div>
        </div>
      </div>

      <div
        className="division-hitbox hitbox-m"
        role="link"
        tabIndex={0}
        onClick={() => navigate("/apuntes?division=M")}
        onKeyDown={(e) => e.key === "Enter" && navigate("/apuntes?division=M")}
      >
        <div className="division-visual visual-m">
          <div>
            <h2>DIVISIÓN: M</h2>
            <p className="division-subtitulo">Mecánica · 4° a 7° año</p>
          </div>
        </div>
      </div>

      <div className="circulo-hitbox" onClick={() => navigate("/apuntes")}>
        <button className="circulo-explorar">
          EXPLORAR TODOS LOS APUNTES
        </button>
      </div>

      <button
        className="btn-ciclo-basico"
        onClick={() => navigate("/apuntes?division=basico")}
      >
        CICLO BÁSICO <span>1° a 3° año</span>
      </button>
    </div>
  );
}

export default Inicio;
