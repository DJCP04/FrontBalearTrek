import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Register.css";
export const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    lastname: "",
    dni: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.password_confirmation) {
      setError("Las contraseñas no coinciden");
      return;
    }
    setLoading(true);
    try {
      await register(formData);
      navigate("/home");
    } catch (err) {
      const responseData = err.response?.data;
      const validationErrors = responseData?.errors;
      const firstValidationError = validationErrors
        ? Object.values(validationErrors)[0]?.[0]
        : null;

      setError(
        responseData?.message || firstValidationError || "Error al registrarse",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="hero-section">
      <div className="overlay">
        <header className="main-header">
          <div className="brand-logo">
            <span className="logo-balay">BALEAR</span>{" "}
            <span className="logo-treck">TRECK</span>
          </div>
          <Link to="/" className="lang-selector">
            VOLVER AL ACCESO
          </Link>
        </header>

        <main className="hero-content">
          <div className="glass-panel register-panel">
            <span className="subtitle">NUEVA EXPERIENCIA</span>
            <h1 className="main-title">Registro</h1>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="login-form">
              {/* Fila 1: Nombre y Apellido */}
              <div className="grid-form">
                <div className="input-group">
                  <label>Nombre</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-group">
                  <label>Apellido</label>
                  <input
                    type="text"
                    name="lastname"
                    value={formData.lastname}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* Fila 2: DNI y Teléfono */}
              <div className="grid-form">
                <div className="input-group">
                  <label>DNI</label>
                  <input
                    type="text"
                    name="dni"
                    value={formData.dni}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="input-group">
                  <label>Teléfono</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Email (Ancho completo para mejor lectura) */}
              <div className="input-group">
                <label>Correo electrónico</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Fila 3: Contraseñas */}
              <div className="grid-form">
                <div className="input-group">
                  <label>Contraseña</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="8"
                  />
                </div>
                <div className="input-group">
                  <label>Confirmar</label>
                  <input
                    type="password"
                    name="password_confirmation"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    required
                    minLength="8"
                  />
                </div>
              </div>

              <div className="action-group" style={{ marginTop: "1rem" }}>
                <button
                  type="submit"
                  disabled={loading}
                  className="primary-button w-full"
                >
                  {loading ? "PROCESANDO..." : "CREAR CUENTA"}
                </button>
              </div>
            </form>
          </div>
        </main>

        <footer className="minimal-footer">
          <div className="footer-content">
            <span>© 2026 BAL TRECK. MEMBRESÍA EXCLUSIVA.</span>
          </div>
        </footer>
      </div>
      <footer className="minimal-footer">
        <div className="footer-content">
          <span>© 2026 BAL TRECK. ACCESO SEGURO.</span>
        </div>
      </footer>
    </section>
  );
};
