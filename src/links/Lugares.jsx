// src/pages/Lugares.jsx
import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getPlaces } from "../api";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./Lugares.css";

export default function Lugares() {
  const { logout } = useAuth();
  const [lugares, setLugares] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [islandFilter, setIslandFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(8); // Mostrar 8 inicialmente

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  useEffect(() => {
    const fetchPlaces = async () => {
      try {
        const data = await getPlaces();
        setLugares(data);
      } catch (error) {
        console.error("Error cargando lugares:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlaces();
  }, []);

  const getLugarIsland = (lugar) => {
    return (
      lugar?.municipality?.island?.name ??
      lugar?.island?.name ??
      lugar?.island ??
      lugar?.isla ??
      lugar?.municipality_name ??
      ""
    )
      .toString()
      .toLowerCase();
  };

  const islandFilteredLugares = lugares.filter((lugar) => {
    if (islandFilter === "all") return true;

    const island = getLugarIsland(lugar);
    return island.includes(islandFilter);
  });

  // Filtra los lugares según búsqueda + isla
  const filteredLugares = islandFilteredLugares.filter((lugar) =>
    lugar.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Límite de lugares visibles (para paginación)
  const visibleLugares = filteredLugares.slice(0, visibleCount);

  const loadMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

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
          <Link to="/perfil">
            <button className="nav-btn">Perfil</button>
          </Link>
        </div>
      </nav>

      {/* MAIN */}
      <main className="bt-lugares" id="lugares">
        <div className="section-container">
          <h2>Lugares Destacados</h2>

          {loading ? (
            <p>Cargando lugares...</p>
          ) : (
            <>
              {/* MAPA */}
              <div className="mapa-lugares">
                <MapContainer
                  center={[39.5, 3]}
                  zoom={9}
                  style={{ height: "400px", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                  {visibleLugares.map((lugar) => {
                    if (!lugar.gps) return null;
                    const coords = lugar.gps.split(",").map(Number);
                    return (
                      <Marker key={lugar.id} position={coords}>
                        <Popup>
                          <strong>{lugar.name}</strong>
                          <br />
                          Tipo: {lugar.place_type_name ?? "-"}
                          <br />
                          Municipio: {lugar.municipality_name ?? "-"}
                        </Popup>
                      </Marker>
                    );
                  })}
                </MapContainer>
              </div>

              {/* BUSCADOR */}
              <div className="buscador-lugares" style={{ margin: "20px 0" }}>
                <input
                  type="text"
                  placeholder="Buscar lugar..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setVisibleCount(8);
                  }}
                  className="input-buscador"
                />
              </div>

              {/* CARDS DE LUGARES */}
              <div className="lugares-cards">
                {visibleLugares.map((lugar) => (
                  <div key={lugar.id} className="lugar-card">
                    <h3>{lugar.name}</h3>
                    <div className="lugar-gps">📍 {lugar.gps}</div>
                    <div className="lugar-info">
                      <p>Tipo: {lugar.place_type_name ?? "-"}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* BOTÓN VER MÁS */}
              {visibleCount < filteredLugares.length && (
                <div className="vermas">
                  <button className="load-more-btn" onClick={loadMore}>
                    Ver más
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
