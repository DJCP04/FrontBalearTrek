import { useEffect, useMemo, useState, useRef, useCallback } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMeetings, getTreks } from "../api";
import { Link } from "react-router-dom";

import "./Home.css";

export const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [dayFilter, setDayFilter] = useState("");
  const [islandFilter, setIslandFilter] = useState("all");
  const [meetings, setMeetings] = useState([]);
  const [treks, setTreks] = useState([]);
  const [isLoadingMeetings, setIsLoadingMeetings] = useState(true);
  const [meetingsError, setMeetingsError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [visibleCount, setVisibleCount] = useState(6);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  useEffect(() => {
    const fetchMeetings = async () => {
      try {
        setIsLoadingMeetings(true);
        setMeetingsError("");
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

        setTreks(allTreks);
        setMeetings(sorted);
      } catch {
        setMeetingsError("No se pudieron cargar las reuniones.");
      } finally {
        setIsLoadingMeetings(false);
      }
    };
    fetchMeetings();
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

  // Filtrado con buscador, isla y fecha
  const filteredMeetings = useMemo(() => {
    return islandFilteredMeetings.filter((meeting) => {
      const matchSearch = meeting.trek?.name
        .toLowerCase()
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

  const loadMore = () => setVisibleCount((prev) => prev + 6);

  // Hero Carousel automático
  const images = [
    "/imagen2.jpg",
    "/imagen3.jpg",
    "/imagen4.jpg",
    "/imagen5.jpg",
  ];
  const HeroCarousel = ({ images }) => {
    const [current, setCurrent] = useState(0);
    useEffect(() => {
      const interval = setInterval(() => {
        setCurrent((prev) => (prev + 1) % images.length);
      }, 2000);
      return () => clearInterval(interval);
    }, [images.length]);

    return (
      <div className="carousel-container hero-carousel">
        <div
          className="carousel-slide"
          style={{
            transform: `translateX(-${current * 100}%)`,
            transition: "transform 1s ease",
          }}
        >
          {images.map((img, idx) => (
            <img key={idx} src={img} alt={`slide ${idx}`} />
          ))}
        </div>
      </div>
    );
  };

  // Carrusel de quedadas destacadas (2 por vista)
  const FeaturedCarousel = ({ meetings }) => {
    const carouselRef = useRef(null);
    const [index, setIndex] = useState(0);
    const visibleCards = 2;
    const displayed = meetings.slice(0, 8);

    const next = () => {
      if (index + visibleCards < displayed.length) {
        setIndex(index + 1);
        carouselRef.current.scrollTo({
          left: (index + 1) * (carouselRef.current.clientWidth / visibleCards),
          behavior: "smooth",
        });
      }
    };
    const prev = () => {
      if (index > 0) {
        setIndex(index - 1);
        carouselRef.current.scrollTo({
          left: (index - 1) * (carouselRef.current.clientWidth / visibleCards),
          behavior: "smooth",
        });
      }
    };

    if (displayed.length === 0) return <p>No hay reuniones disponibles.</p>;

    return (
      <div style={{ position: "relative" }}>
        <div
          className="featured-carousel-wrapper"
          ref={carouselRef}
          style={{
            display: "flex",
            gap: "20px",
            overflowX: "auto",
            overflowY: "visible",
            scrollBehavior: "smooth",
            paddingBottom: "40px",
            padding: "10px",
          }}
        >
          {displayed.map((meeting, i) => (
            <article
              key={i}
              className="trek-card featured-card"
              style={{ flex: `0 0 calc(50% - 10px)` }}
            >
              <div className="card-content">
                <p className="card-meta">REUNIÓN</p>
                <h3 className="card-title">
                  {meeting.trek.name ?? `#${meeting.trek_id}`}
                </h3>
                <div className="card-footer">
                  <span>
                    Guía: {meeting.user.name ?? `#${meeting.user_id}`}
                  </span>
                  <span>Día: {formatMeetingDate(meeting.day)}</span>
                </div>
                <div className="card-footer">
                  <span>Hora: {meeting.time ?? "-"}</span>
                  <span>
                    Fecha inicio: {formatMeetingDate(meeting.appDateIni)}
                  </span>
                  <span>
                    Fecha fin: {formatMeetingDate(meeting.appDateEnd)}
                  </span>
                  <span>Puntuación: {meeting.puntuacioTotal ?? 0}</span>
                </div>

                <Link to={`/meeting/${meeting.id}`}>
                  <button>Ver más</button>
                </Link>
              </div>
            </article>
          ))}
        </div>
        {index > 0 && (
          <button className="carousel-button prev" onClick={prev}>
            &#10094;
          </button>
        )}
        {index + visibleCards < displayed.length && (
          <button className="carousel-button next" onClick={next}>
            &#10095;
          </button>
        )}
      </div>
    );
  };

  const topMeetings = islandFilteredMeetings.slice(0, 8);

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
                setVisibleCount(6);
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

          <Link to="/perfil">
            <button className="nav-btn" >Perfil</button>
          </Link>
        </div>
      </nav>

      {/* Hero Carousel */}
      <HeroCarousel images={images} />

      {/* Featured Meetings */}
      <section className="bt-hero">
        <div className="section-container">
          <h2 className="section-title">Reuniones destacadas</h2>
          {isLoadingMeetings ? (
            <p>Cargando reuniones...</p>
          ) : (
            <FeaturedCarousel meetings={topMeetings} />
          )}
        </div>
      </section>

      {/* Catálogo de reuniones */}
      <main className="bt-catalog" id="excursions">
        <div className="section-container">
          <div className="catalog-header">
            <h2>Catálogo de reuniones</h2>
          </div>

          <div className="filter-container">
            {/* Buscador grande centrado */}
            <input
              type="text"
              placeholder="Buscar por nombre..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            {/* Selector de fecha + botón Filtrar */}
            <div className="date-filter-wrapper">
              <input
                type="date"
                className="date-input"
                value={dayFilter}
                onChange={(e) => setDayFilter(e.target.value)}
              />
              <button
                className="filter-btn"
                onClick={() => {
                  // El filtro se aplica automáticamente por filteredMeetings
                  // Puedes forzar setVisibleCount si quieres reiniciar el scroll
                  setVisibleCount(8);
                }}
              >
                Filtrar
              </button>
            </div>
          </div>

          {isLoadingMeetings && <p>Cargando reuniones...</p>}
          {!isLoadingMeetings && meetingsError && <p>{meetingsError}</p>}
          {!isLoadingMeetings && filteredMeetings.length === 0 && (
            <p>No hay reuniones disponibles.</p>
          )}
          {!isLoadingMeetings && filteredMeetings.length > 0 && (
            <>
              <div className="treks-grid">
                {filteredMeetings.slice(0, visibleCount).map((meeting, idx) => (
                  <article key={idx} className="trek-card">
                    <div className="card-content">
                      <p className="card-meta">REUNIÓN</p>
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
                        <span>
                          Fecha inicio: {formatMeetingDate(meeting.appDateIni)}
                        </span>
                        <span>
                          Fecha fin: {formatMeetingDate(meeting.appDateEnd)}
                        </span>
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
                <div class="loadMore">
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
};
