import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Inicio from "./pages/Inicio";
import Usuarios from "./pages/Usuarios";
import Publicaciones from "./pages/Publicaciones";
import DetalleUsuario from "./pages/DetalleUsuario";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/publicaciones" element={<Publicaciones />} />
          <Route path="/usuarios/:id" element={<DetalleUsuario />} />
          <Route path="*" element={<p>Página no encontrada</p>} />
        </Routes>
      </main>
    </>
  );
}