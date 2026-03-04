import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getUser, updateProfile, updatePassword, deleteAccount } from "../api";
import "./Contacto.css";

export default function Perfil() {
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    window.location.href = "/login";
  };

  /* ------------------ ESTADOS ------------------ */

  const [profileData, setProfileData] = useState({
    nombre: "",
    apellido: "",
    email: "",
  });

  const [profileMessage, setProfileMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [deleteMessage, setDeleteMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const [passwordData, setPasswordData] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });

  const [deletePassword, setDeletePassword] = useState("");

  /* ------------------ CARGAR USUARIO ------------------ */

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getUser();

        setProfileData({
          nombre: data.name || "",
          apellido: data.lastname || "",
          email: data.email || "",
        });
      } catch (error) {
        console.error("Error cargando usuario:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  /* ------------------ EDITAR PERFIL ------------------ */

  const handleProfileChange = (e) => {
    setProfileData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage("");

    try {
      await updateProfile(profileData);
      setProfileMessage("Perfil actualizado correctamente.");
    } catch (error) {
      setProfileMessage(
        error.response?.data?.message || "Error al actualizar el perfil.",
      );
    }
  };

  /* ------------------ CAMBIAR PASSWORD ------------------ */

  const handlePasswordChange = (e) => {
    setPasswordData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setPasswordMessage("");

    try {
      await updatePassword(passwordData);

      setPasswordMessage("Contraseña actualizada correctamente.");

      setPasswordData({
        current_password: "",
        password: "",
        password_confirmation: "",
      });
    } catch (error) {
      setPasswordMessage(
        error.response?.data?.message || "Error al cambiar la contraseña.",
      );
    }
  };

  /* ------------------ BORRAR CUENTA ------------------ */

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteMessage("");

    if (!window.confirm("¿Estás seguro de que quieres eliminar tu cuenta?"))
      return;

    try {
      await deleteAccount(deletePassword);
      await logout();
      window.location.href = "/";
    } catch (error) {
      setDeleteMessage(
        error.response?.data?.message || "Contraseña incorrecta.",
      );
    }
  };

  if (loading) {
    return (
      <div className="balear-treks-page">
        <div className="section-container">
          <h2>Cargando perfil...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="balear-treks-page">
      {/* NAVBAR */}
      <nav className="bt-navbar">
        <div className="nav-container">
          <Link to="/home" className="nav-logo">
            BALEAR<span className="logo-green">TREK</span>
          </Link>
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
            Cerrar sesión
          </button>
        </div>
      </nav>

      {/* PERFIL */}
      <main className="bt-catalog">
        <div className="section-container">
          <h2>Mi Perfil</h2>

          {/* EDITAR PERFIL */}
          <form className="contact-form" onSubmit={handleProfileSubmit}>
            <h3>Editar información</h3>

            <div className="form-row">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={profileData.nombre}
                onChange={handleProfileChange}
                required
              />
              <input
                type="text"
                name="apellido"
                placeholder="Apellido"
                value={profileData.apellido}
                onChange={handleProfileChange}
                required
              />
            </div>

            <div className="form-row">
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                value={profileData.email}
                onChange={handleProfileChange}
                required
              />
            </div>

            <button type="submit" className="filter-btn">
              Guardar cambios
            </button>

            {profileMessage && (
              <p className="submit-message">{profileMessage}</p>
            )}
          </form>

          {/* CAMBIAR PASSWORD */}
          <form className="contact-form" onSubmit={handlePasswordSubmit}>
            <h3>Cambiar contraseña</h3>

            <div className="form-row">
              <input
                type="password"
                name="current_password"
                placeholder="Contraseña actual"
                value={passwordData.current_password}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <div className="form-row">
              <input
                type="password"
                name="password"
                placeholder="Nueva contraseña"
                value={passwordData.password}
                onChange={handlePasswordChange}
                required
              />
              <input
                type="password"
                name="password_confirmation"
                placeholder="Confirmar contraseña"
                value={passwordData.password_confirmation}
                onChange={handlePasswordChange}
                required
              />
            </div>

            <button type="submit" className="filter-btn">
              Actualizar contraseña
            </button>

            {passwordMessage && (
              <p className="submit-message">{passwordMessage}</p>
            )}
          </form>

          {/* BORRAR CUENTA */}
          <form className="contact-form" onSubmit={handleDeleteAccount}>
            <h3 style={{ color: "red" }}>Eliminar cuenta</h3>

            <div className="form-row">
              <input
                type="password"
                placeholder="Introduce tu contraseña para confirmar"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="filter-btn"
              style={{ backgroundColor: "#c0392b" }}
            >
              Eliminar cuenta
            </button>

            {deleteMessage && <p className="submit-message">{deleteMessage}</p>}
          </form>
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
