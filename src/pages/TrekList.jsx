import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { trekService } from "../services/trekService";
import "./TrekList.css";

export const TrekList = () => {
  const [treks, setTreks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadTreks();
  }, []);

  const loadTreks = async () => {
    try {
      setLoading(true);
      const data = await trekService.getAll();
      setTreks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("No se pudieron cargar las excursiones.");
      setTreks([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredTreks = useMemo(() => {
    if (!Array.isArray(treks)) return [];
    const search = searchTerm.toLowerCase();
    return treks.filter(
      (trek) =>
        trek.name?.toLowerCase().includes(search) ||
        trek.municipality?.name?.toLowerCase().includes(search),
    );
  }, [treks, searchTerm]);

  if (loading)
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="animate-pulse text-blue-600 font-bold">
          Cargando experiencias...
        </div>
      </div>
    );

  return (
    <div className="page-wrapper">
      <div className="home-container">
        <header>
          <h1 className="main-title">Descubre tu próxima aventura</h1>
          <p className="sub-title">
            Reserva excursiones y actividades inolvidables en las Baleares.
          </p>

          <div className="search-wrapper">
            <input
              type="text"
              placeholder="Ej: Sierra de Tramuntana, Sóller..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="search-button">Buscar</button>
          </div>

          <div className="filter-chips">
            {["Mallorca", "Menorca", "Ibiza", "Senderismo", "Costa"].map(
              (cat) => (
                <button key={cat} className="chip">
                  {cat}
                </button>
              ),
            )}
          </div>
        </header>

        <div className="treks-grid">
          {filteredTreks.map((trek) => (
            <Link key={trek.id} to={`/treks/${trek.id}`} className="trek-card">
              <div className="card-image-wrapper">
                <div className="badge-choice">MÁS POPULAR</div>
                <button className="btn-wishlist">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.78-8.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
                {/* Marcador de posición para imagen */}
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300"></div>
              </div>

              <div className="card-content">
                <p className="trek-meta uppercase font-bold text-[10px] tracking-widest text-blue-600">
                  {trek.municipality?.name || "Baleares"}
                </p>
                <h3 className="trek-title">{trek.name}</h3>

                <div className="trek-rating">
                  <span className="rating-stars">★★★★★</span>
                  <span className="rating-score ml-1">4.9</span>
                  <span className="text-gray-400 text-xs">(48)</span>
                </div>

                <div className="trek-price-container">
                  <span className="price-label font-medium">Desde</span>
                  <span className="price-value">49 €</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredTreks.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            No encontramos resultados para "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
};
