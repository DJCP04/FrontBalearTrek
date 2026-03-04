import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Informacion.css";

const infoBlocks = [
  {
    title: "Qué es BalearTrek",
    text: "BalearTrek es una comunidad de turismo activo para descubrir rutas y experiencias al aire libre en las Islas Baleares.",
  },
  {
    title: "Cómo participar",
    text: "Explora excursiones, filtra por tus preferencias y apúntate a encuentros para compartir la experiencia con otros senderistas.",
  },
  {
    title: "Recomendaciones",
    text: "Lleva agua, calzado adecuado, protección solar y revisa siempre la dificultad y duración antes de iniciar una ruta.",
  },
  {
    title: "Seguridad",
    text: "Respeta el entorno natural, sigue las indicaciones del guía y comunica cualquier incidencia durante la actividad.",
  },
];

export default function Informacion() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  return (
    <div className="balear-treks-page">
      <nav className="bt-navbar">
        <div className="nav-container">
          <Link to="/home" className="nav-logo">
            BALEAR<span className="logo-green">TREK</span>
          </Link>

          <ul className="nav-links">
            <li>
              <NavLink
                to="/home"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Inicio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/excursiones"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Excursiones
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/lugares"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Lugares Remarcables
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/encuentros"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Encuentros
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/informacion"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Información
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contacto"
                className={({ isActive }) => (isActive ? "active-link" : "")}
              >
                Contacto
              </NavLink>
            </li>
          </ul>

          <button onClick={handleLogout} className="nav-btn">
            Salir
          </button>
          <Link to="/perfil">
            <button className="nav-btn">Perfil</button>
          </Link>
        </div>
      </nav>

      <main className="bt-catalog" id="informacion">
        <div className="section-container">
          <header className="info-header">
            <h2>Información útil</h2>
            <p>
              Todo lo que necesitas saber para disfrutar de tus excursiones con
              BalearTrek.
            </p>
          </header>

          <section className="info-grid">
            {infoBlocks.map((block) => (
              <article className="info-card" key={block.title}>
                <h3>{block.title}</h3>
                <p>{block.text}</p>
              </article>
            ))}
          </section>
        </div>
      </main>

      <footer className="bt-footer">
        <div className="footer-container">
          <div className="footer-brand">
            BALEAR<span className="logo-green">TREK</span>
            <p>Turismo activo en las Islas Baleares.</p>
          </div>
          <div className="footer-links">
            <a href="#privacitat">Privacidad</a>
            <a href="#legal">Aviso Legal</a>
            <a href="#cookies">Cookies</a>
          </div>
          <p className="copyright">
            © 2026 BalearTreks - Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
