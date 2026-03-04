import { Routes, Route } from "react-router-dom";
import { ProtectedRoute} from "./components/ProtectedRoute";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import MeetingDetails from "./pages/MeetingDetails";
import { Register } from "./pages/Register";
import Contacto from "./links/Contacto";
import Encuentros from "./links/Encuentros";
import Excursiones from "./links/Excursiones";
import Informacion from "./links/Informacion";
import Lugares from "./links/Lugares";
import { NotFound } from "./pages/NotFound";
import { Landing } from "./pages/Landing";
import Perfil from "./links/Perfil";

function App() {
  return (
    <div className="min-h-screen text-slate-900">
      <main className="min-h-[calc(100vh-64px)]">
        <Routes>
          <Route path="/" element={<Landing />} />

          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />
          <Route
            path="/lugares"
            element={
              <ProtectedRoute>
                <Lugares />
              </ProtectedRoute>
            }
          />
          <Route
            path="/excursiones"
            element={
              <ProtectedRoute>
                <Excursiones />
              </ProtectedRoute>
            }
          />
          <Route
            path="/encuentros"
            element={
              <ProtectedRoute>
                <Encuentros />
              </ProtectedRoute>
            }
          />
          <Route
            path="/informacion"
            element={
              <ProtectedRoute>
                <Informacion />
              </ProtectedRoute>
            }
          />
          <Route
            path="/contacto"
            element={
              <ProtectedRoute>
                <Contacto />
              </ProtectedRoute>
            }
          />
          <Route
            path="/perfil"
            element={
              <ProtectedRoute>
                <Perfil />
              </ProtectedRoute>
            }
          />
          <Route
            path="/meeting/:id"
            element={
              <ProtectedRoute>
                <MeetingDetails />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
