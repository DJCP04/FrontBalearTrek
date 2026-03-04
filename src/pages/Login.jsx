import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export const Login = () => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Actualiza los valores de los inputs
  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  // Maneja el login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const user = await login(credentials.email, credentials.password);
      const token = localStorage.getItem("token");

      // NUEVO: Verificar status del usuario
      if (user?.status === "no") {
        setError("Tu cuenta no está activa. Contacta con soporte.");
        return; // Salimos sin redirigir ni continuar
      }

      // Redirección según rol
      if (
        Boolean(
          user?.is_admin ?? Number(user?.rol_id ?? user?.role_id) === 1
        ) &&
        token
      ) {
        // Admin → Laravel dashboard
        const backofficeUrl =
          import.meta.env.VITE_BACKOFFICE_URL?.replace(/\/+$/, "") ||
          import.meta.env.VITE_BACKEND_URL?.replace(/\/+$/, "") ||
          "http://baleartrek.test";
        // Redirección con SSO token
        window.location.href = `${backofficeUrl}/backoffice/sso?token=${encodeURIComponent(
          token
        )}`;
        return;
      }

      // Usuario normal → Home React
      navigate("/home");
    } catch (err) {
      console.error("Login error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Error al iniciar sesión");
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
            VOLVER
          </Link>
        </header>

        <main className="hero-content">
          <div className="glass-panel login-panel">
            <span className="subtitle">CLIENTES</span>
            <h1 className="main-title">Acceso</h1>

            {error && <p className="error-message">{error}</p>}

            <form onSubmit={handleSubmit} className="login-form">
              <div className="input-group">
                <label>Correo </label>
                <input
                  type="text"
                  name="email"
                  value={credentials.email}
                  onChange={handleChange}
                  required
                  placeholder="example@baltreck.com o 00000000A"
                />
              </div>

              <div className="input-group">
                <label>Contraseña </label>
                <input
                  type="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                  placeholder="••••••••"
                />
              </div>

              <div className="action-group">
                <button
                  type="submit"
                  disabled={loading}
                  className="primary-button w-full"
                >
                  {loading ? "VERIFICANDO..." : "ENTRAR"}
                </button>
                <Link to="/register" className="secondary-link">
                  Crear una cuenta nueva
                </Link>
              </div>
            </form>
          </div>
        </main>

        <footer className="minimal-footer">
          <div className="footer-content">
            <span>© 2026 BAL TRECK. ACCESO SEGURO.</span>
          </div>
        </footer>
      </div>
    </section>
  );
};