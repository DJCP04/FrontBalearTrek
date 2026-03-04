// src/pages/MeetingDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getMeeting } from "../api";
import { useAuth } from "../context/AuthContext";
import "./MeetingDetails.css";

export default function MeetingDetails() {
  const { id } = useParams();
  const { logout } = useAuth();
  const [meeting, setMeeting] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMeeting = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getMeeting(id); // Trae meeting con comments.user
        setMeeting(data);
      } catch (err) {
        setError("No se pudo cargar la reunión.");
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchMeeting();
  }, [id]);

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  const formatDate = (dateText) => {
    if (!dateText) return "Sin fecha";
    const parsed = new Date(dateText);
    if (Number.isNaN(parsed.getTime())) return dateText;
    return parsed.toLocaleDateString("es-ES", {
      weekday: "short",
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (isLoading) return <p className="loading">Cargando reunión...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!meeting) return <p className="error">Reunión no encontrada.</p>;

  return (
    <div className="meeting-details-page">
      {/* NAVBAR */}
      <nav className="bt-navbar">
        <div className="nav-container">
          <Link to="/home" className="nav-logo">
            BALEAR<span className="logo-green">TREK</span>
          </Link>
          <button onClick={handleLogout} className="nav-btn">
            Salir
          </button>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <main className="meeting-details-container">
        <section className="meeting-header">
          <h2>{meeting.trek?.name ?? `#${meeting.trek_id}`}</h2>
          <p>
            <strong>Guía:</strong> {meeting.user?.name ?? `#${meeting.user_id}`}
          </p>
          <p>
            <strong>Día:</strong> {formatDate(meeting.day)} |{" "}
            <strong>Hora:</strong> {meeting.time ?? "-"}
          </p>
          <p>
            <strong>Fecha inicio:</strong> {formatDate(meeting.appDateIni)} |{" "}
            <strong>Fecha fin:</strong> {formatDate(meeting.appDateEnd)}
          </p>
          <p>
            <strong>Puntuación:</strong> {meeting.puntuacioTotal ?? 0}
          </p>
        </section>

        {/* DETALLES DEL TREK */}
        <section className="meeting-trek-details">
          <h3>Detalles del Trek</h3>
          {meeting.trek ? (
            <div className="trek-info">
              <p>
                <strong>Reg. Number:</strong> {meeting.trek.regNumber}
              </p>
              <p>
                <strong>Municipio:</strong>{" "}
                {meeting.trek.municipality?.name ?? "-"}
              </p>
              <p>
                <strong>Isla:</strong>{" "}
                {meeting.trek.municipality?.island?.name ?? "-"}
              </p>
            </div>
          ) : (
            <p>Información del trek no disponible</p>
          )}
        </section>

        {/* COMENTARIOS */}
        <section className="meeting-comments">
          <h3>Comentarios</h3>
          {meeting.comments && meeting.comments.length > 0 ? (
            <div className="comments-list">
              {meeting.comments.map((c, i) => (
                <div key={i} className="comment-card">
                  <div className="comment-user">
                    {c.user?.name ?? "Anónimo"} dice:
                  </div>
                  <div className="comment-text">{c.comment}</div>
                  <div className="comment-date">
                    {new Date(c.created_at).toLocaleDateString("es-ES", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No hay comentarios aún.</p>
          )}
        </section>

        {/* ACCIONES */}
        <section className="meeting-actions">
          <button className="btn-signup">Inscribirse</button>
          <Link to="/home" className="btn-back">
            Volver
          </Link>
        </section>
      </main>
      {/* FOOTER */}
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
