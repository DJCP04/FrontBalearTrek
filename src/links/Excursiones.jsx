// src/pages/Excursiones.jsx
import { useEffect, useState, useMemo } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getTreks } from "../api"; // API que devuelve los treks
import "./Excursiones.css";

export default function Excursiones() {
  const [searchTerm, setSearchTerm] = useState("");
  const [islandFilter, setIslandFilter] = useState("all");
  const [treks, setTreks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedTrek, setSelectedTrek] = useState(null); // Para mostrar detalles
  const [visibleCount, setVisibleCount] = useState(6); // Cantidad de treks visibles
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  useEffect(() => {
    const fetchTreks = async () => {
      try {
        setIsLoading(true);
        setError("");
        const data = await getTreks();
        setTreks(Array.isArray(data) ? data : []);
      } catch {
        setError("No se pudieron cargar las excursiones.");
      } finally {
        setIsLoading(false);
      }
    };
    fetchTreks();
  }, []);

  const getTrekIsland = (trek) => {
    return (
      trek?.municipality?.island?.name ??
      trek?.island?.name ??
      trek?.island ??
      trek?.isla ??
      ""
    )
      .toString()
      .toLowerCase();
  };

  const islandFilteredTreks = useMemo(() => {
    if (islandFilter === "all") return treks;

    return treks.filter((trek) => {
      const island = getTrekIsland(trek);
      return island.includes(islandFilter);
    });
  }, [treks, islandFilter]);

  // Filtrado por nombre + isla
  const filteredTreks = useMemo(() => {
    return islandFilteredTreks.filter((trek) =>
      trek.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [islandFilteredTreks, searchTerm]);

  // Treks que se muestran actualmente según visibleCount
  const visibleTreks = filteredTreks.slice(0, visibleCount);

  return (
    <div className="balear-treks-page">
      {/* NAVBAR */}
      <nav className="bt-navbar">
        <div className="nav-container">
          <Link to="/home" className="nav-logo">
            BALEAR<span className="logo-green">TREK</span>
          </Link>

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
          <Link  to="/perfil">
                        <button className="nav-btn" >Perfil</button>

          </Link>
        </div>
      </nav>

      {/* Catálogo de treks */}
      <main className="bt-catalog" id="excursiones">
        <div className="section-container">
          <h2>Catálogo de Excursiones</h2>

          {/* BUSCADOR */}
          <div
            className="filter-container"
            style={{ textAlign: "center", margin: "20px 0" }}
          >
            <input
              type="text"
              placeholder="Buscar por nombre..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setVisibleCount(6); // reset cuando cambia búsqueda
              }}
              style={{
                width: "100%",
                maxWidth: "400px",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />
          </div>

          {isLoading && <p>Cargando excursiones...</p>}
          {!isLoading && error && <p>{error}</p>}
          {!isLoading && filteredTreks.length === 0 && (
            <p>No hay excursiones disponibles.</p>
          )}

          {!isLoading && filteredTreks.length > 0 && (
            <>
              <div className="treks-grid">
                {visibleTreks.map((trek, idx) => (
                  <article key={idx} className="trek-card">
                    <div className="card-content">
                      <p className="card-meta">EXCURSIÓN</p>
                      <h3 className="card-title">{trek.name}</h3>
                      <div className="card-footer">
                        <span>Municipio: {trek.municipality?.name ?? "-"}</span>
                      </div>
                      <div className="card-footer">
                        <span>Reg. Number: {trek.regNumber}</span>
                      </div>
                      <button onClick={() => setSelectedTrek(trek)}>
                        Ver más
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* BOTÓN CARGAR MÁS */}
              {visibleCount < filteredTreks.length && (
                <div style={{ textAlign: "center", margin: "20px 0" }}>
                  <button
                    className="btn-load-more"
                    onClick={() => setVisibleCount(visibleCount + 6)}
                  >
                    Cargar más
                  </button>
                </div>
              )}
            </>
          )}

          {/* MODAL DETALLES */}
          {selectedTrek && (
            <div
              className="trek-modal"
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "rgba(0,0,0,0.6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                zIndex: 1000,
              }}
              onClick={() => setSelectedTrek(null)}
            >
              <div
                style={{
                  background: "#fff",
                  padding: "30px",
                  borderRadius: "10px",
                  minWidth: "300px",
                  maxWidth: "500px",
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <h3>{selectedTrek.name}</h3>
                <p>Municipio: {selectedTrek.municipality?.name ?? "-"}</p>
                <p>Reg. Number: {selectedTrek.regNumber}</p>
                <button
                  onClick={() => setSelectedTrek(null)}
                  style={{
                    marginTop: "20px",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    border: "none",
                    background: "#4CAF50",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  Cerrar
                </button>
              </div>
            </div>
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
