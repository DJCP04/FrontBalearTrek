import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMeetings, getTreks } from "../api";
import "./Encuentros.css"; // reutilizamos estilos

export default function Encuentros() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [dayFilter, setDayFilter] = useState("");
  const [islandFilter, setIslandFilter] = useState("all");
  const [meetings, setMeetings] = useState([]);
  const [treks, setTreks] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [meetingsData, treksData] = await Promise.all([
          getMeetings(),
          getTreks(),
        ]);

        const sorted = Array.isArray(meetingsData) ? meetingsData : [];
        const allTreks = Array.isArray(treksData) ? treksData : [];

        sorted.forEach((m) => {
          m.puntuacioTotal =
            m.countScore > 0 ? (m.totalScore / m.countScore).toFixed(1) : 0;
        });

        sorted.sort((a, b) => b.puntuacioTotal - a.puntuacioTotal);

        setMeetings(sorted);
        setTreks(allTreks);
      } catch {
        setError("No se pudieron cargar los encuentros.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const treksById = useMemo(() => {
    const map = new Map();

    treks.forEach((trek) => {
      const trekId = Number(trek?.id);
      if (!Number.isNaN(trekId)) {
        map.set(trekId, trek);
      }
    });

    return map;
  }, [treks]);

  const getMeetingIsland = useCallback(
    (meeting) => {
      const meetingTrekId = Number(meeting?.trek_id ?? meeting?.trek?.id);
      const trekFromId = Number.isNaN(meetingTrekId)
        ? null
        : treksById.get(meetingTrekId);
      const trek = meeting?.trek ?? trekFromId;

      const municipalityId = Number(
        trek?.municipality_id ?? meeting?.municipality_id,
      );

      if (!Number.isNaN(municipalityId) && !meeting?.trek) {
        const byMunicipality = treks.find(
          (item) => Number(item?.municipality_id) === municipalityId,
        );

        if (byMunicipality) {
          return (
            byMunicipality?.municipality?.island?.name ??
            byMunicipality?.island?.name ??
            ""
          )
            .toString()
            .toLowerCase();
        }
      }

      return (
        trek?.municipality?.island?.name ??
        trek?.island?.name ??
        trek?.island ??
        trek?.isla ??
        trek?.place ??
        meeting?.island ??
        meeting?.isla ??
        ""
      )
        .toString()
        .toLowerCase();
    },
    [treksById, treks],
  );

  const islandFilteredMeetings = useMemo(() => {
    if (islandFilter === "all") return meetings;

    return meetings.filter((meeting) => {
      const island = getMeetingIsland(meeting);
      return island.includes(islandFilter);
    });
  }, [meetings, islandFilter, getMeetingIsland]);

  const filteredMeetings = useMemo(() => {
    return islandFilteredMeetings.filter((meeting) => {
      const matchSearch = meeting.trek?.name
        ?.toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchDay = !dayFilter || meeting.day === dayFilter;

      return matchSearch && matchDay;
    });
  }, [islandFilteredMeetings, searchTerm, dayFilter]);

  const formatMeetingDate = (dateText) => {
    if (!dateText) return "Sin fecha";
    const parsed = new Date(dateText);
    if (Number.isNaN(parsed.getTime())) return dateText;
    return parsed.toLocaleDateString("es-ES");
  };

  const loadMore = () => setVisibleCount((prev) => prev + 8);

  return (
    <div className="balear-treks-page">
      {/* NAVBAR */}
      <nav className="bt-navbar">
        <div className="nav-container">
          <div className="nav-logo">
            BALEAR<span className="logo-green">TREK</span>
          </div>

          <div className="islas">
            <select
              className="islas-select"
              value={islandFilter}
              onChange={(e) => {
                setIslandFilter(e.target.value);
                setVisibleCount(8);
              }}
            >
              <option value="all">Todas las islas</option>
              <option value="mallorca">Mallorca</option>
              <option value="menorca">Menorca</option>
              <option value="ibiza">Ibiza</option>
              <option value="formentera">Formentera</option>
            </select>
          </div>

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

          <Link  to="/perfil">
            <button className="nav-btn">Perfil</button>
          </Link>
        </div>
      </nav>

      {/* CATÁLOGO DE ENCUENTROS */}
      <main className="bt-catalog">
        <div className="section-container">
          <div className="catalog-header">
            <h2>Encuentros</h2>
          </div>

          <div className="filter-container">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="date-filter-wrapper">
              <input
                type="date"
                className="date-input"
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
              />
              <button className="filter-btn" onClick={() => setVisibleCount(8)}>
                Filtrar
              </button>
            </div>
          </div>

          {loading && <p>Cargando encuentros...</p>}
          {error && <p>{error}</p>}

          {!loading && filteredMeetings.length === 0 && (
            <p>No hay encuentros disponibles.</p>
          )}

          {!loading && filteredMeetings.length > 0 && (
            <>
              <div className="treks-grid">
                {filteredMeetings.slice(0, visibleCount).map((meeting) => (
                  <article key={meeting.id} className="trek-card">
                    <div className="card-content">
                      <p className="card-meta">ENCUENTRO</p>
                      <h3 className="card-title">
                        {meeting.trek?.name ?? `#${meeting.trek_id}`}
                      </h3>

                      <div className="card-footer">
                        <span>
                          Guía: {meeting.user?.name ?? `#${meeting.user_id}`}
                        </span>
                        <span>Día: {formatMeetingDate(meeting.day)}</span>
                      </div>

                      <div className="card-footer">
                        <span>Hora: {meeting.time ?? "-"}</span>
                        <span>Puntuación: {meeting.puntuacioTotal ?? 0}</span>
                      </div>

                      <Link
                        to={`/meeting/${meeting.id}`}
                        className="btn-view-more"
                      >
                        <button>Ver más</button>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {visibleCount < filteredMeetings.length && (
                <div className="loadMore">
                  <button className="load-more-btn" onClick={loadMore}>
                    Cargar más
                  </button>
                </div>
              )}
            </>
          )}
        </div>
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
