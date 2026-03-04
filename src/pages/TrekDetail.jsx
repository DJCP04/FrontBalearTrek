import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { trekService } from "../services/trekService";

export const TrekDetail = () => {
  const { id } = useParams();
  const [trek, setTrek] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTrek();
  }, [id]);

  const loadTrek = async () => {
    try {
      setLoading(true);
      const data = await trekService.getById(id);
      setTrek(data);
    } catch (err) {
      setError("Error al cargar la ruta");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Cargando ruta...</div>
      </div>
    );
  }

  if (error || !trek) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error || "Ruta no encontrada"}
        </div>
        <Link
          to="/treks"
          className="inline-block mt-4 text-blue-600 hover:underline"
        >
          ← Volver a rutas
        </Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="page-frame">
        <div className="p-6">
          <div className="retro-panel">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="muted">Excursion nombre</p>
                <h1 className="section-title mt-2">{trek.name}</h1>
              </div>
              <Link to="/treks" className="retro-btn">
                Volver
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_1.2fr]">
              <div className="retro-thumb" />
              <div className="retro-card">
                {trek.description && (
                  <p className="muted">{trek.description}</p>
                )}
                <div className="mt-3 flex flex-wrap gap-2">
                  {trek.municipality && (
                    <span className="retro-chip">{trek.municipality.name}</span>
                  )}
                  {trek.difficulty && (
                    <span className="retro-chip">{trek.difficulty}</span>
                  )}
                  {trek.distance && (
                    <span className="retro-chip">{trek.distance} km</span>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="retro-card">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Detalles
                </h2>
                <div className="muted mt-3 space-y-2">
                  {trek.regNumber && <div>Registro: {trek.regNumber}</div>}
                  {trek.duration && <div>Duracion: {trek.duration}</div>}
                  {trek.status && (
                    <div>
                      Estado: {trek.status === "yes" ? "Activo" : "Inactivo"}
                    </div>
                  )}
                </div>
              </div>
              <div className="retro-card">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Reserva
                </h2>
                <p className="muted mt-3">
                  Unete a la proxima quedada o guarda esta ruta.
                </p>
                <div className="mt-4">
                  <span className="retro-btn">Reservar</span>
                </div>
              </div>
            </div>
          </div>

          {trek.interestingPlaces && trek.interestingPlaces.length > 0 && (
            <div className="mt-6">
              <div className="retro-panel">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Lugares de interes
                </h2>
                <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {trek.interestingPlaces.map((place) => (
                    <div key={place.id} className="retro-card">
                      <div className="retro-thumb" />
                      <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                        {place.name}
                      </h3>
                      {place.description && (
                        <p className="muted mt-2">{place.description}</p>
                      )}
                      {place.placeType && (
                        <span className="retro-chip mt-3 inline-flex">
                          {place.placeType.name}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {trek.meetings && trek.meetings.length > 0 && (
            <div className="mt-6">
              <div className="retro-panel">
                <h2 className="text-sm font-semibold uppercase tracking-[0.2em]">
                  Quedadas programadas
                </h2>
                <div className="mt-4 space-y-3">
                  {trek.meetings.map((meeting) => (
                    <div key={meeting.id} className="retro-card">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-semibold uppercase tracking-[0.2em]">
                            {meeting.name || "Quedada"}
                          </h3>
                          {meeting.day && (
                            <p className="muted">
                              Fecha:{" "}
                              {new Date(meeting.day).toLocaleDateString(
                                "es-ES",
                              )}
                            </p>
                          )}
                          {meeting.description && (
                            <p className="muted mt-2">{meeting.description}</p>
                          )}
                        </div>
                        {meeting.users && (
                          <span className="retro-chip">
                            {meeting.users.length} participante(s)
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
