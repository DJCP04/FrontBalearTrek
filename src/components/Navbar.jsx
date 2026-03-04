import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

export const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="logo">
          BAL-TRECK
        </Link>

        <div className="nav-right">
          {isAuthenticated ? (
            <>
              <Link to="/treks" className="nav-btn">
                Rutas
              </Link>

              {isAdmin && (
                <Link to="/users" className="nav-btn">
                  Usuarios
                </Link>
              )}

              <span className="username">
                {user?.name} {user?.lastname}
              </span>

              <button onClick={handleLogout} className="nav-btn">
                Cerrar sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-btn">
                Iniciar sesión
              </Link>
              <Link to="/register" className="nav-btn">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
