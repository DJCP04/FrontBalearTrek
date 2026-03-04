import { Link } from "react-router-dom";
import "./Landing.css";

export const Landing = () => {
  return (
    <section className="landing-hero">
      <div className="overlay">
        <header className="main-header">
          <div className="brand-logo">
            <span className="logo-balay">BALEAR</span>{" "}
            <span className="logo-treck">TRECK</span>
          </div>
        </header>

        <main className="landing-content">
          <div className="glass-panel landing-panel">
            <h1 className="main-title">Bienvenido a BalearTreks</h1>
            <p className="intro-text">
              Explora las mejores rutas y aventuras por Baleares. Descubre paisajes increíbles,
              actividades únicas y planes pensados para todos los amantes de la naturaleza y el turismo activo.
            </p>

            <div className="action-buttons">
              <Link to="/login" className="primary-button w-full">
                Iniciar sesión
              </Link>
              <Link to="/register" className="secondary-button w-full">
                Crear cuenta
              </Link>
            </div>
          </div>
        </main>

        <footer className="minimal-footer">
          <div className="footer-content">
            <span>© 2026 BAL TRECK. AVENTURAS SEGURAS.</span>
          </div>
        </footer>
      </div>
    </section>
  );
};