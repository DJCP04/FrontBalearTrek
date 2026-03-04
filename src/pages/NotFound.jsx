import { Link } from "react-router-dom";
import "./NotFound.css"; // importamos los estilos

export const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="bubble-left" />
      <div className="bubble-right" />

      <div className="notfound-card">
        <p className="error-text">Error</p>
        <h1>404</h1>
        <p className="description">No encontramos la pagina que buscas.</p>
        <Link to="/home" className="btn-primary">
          Volver al inicio
        </Link>
      </div>
    </div>
  );
};