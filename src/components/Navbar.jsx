import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/usuarios">Usuarios</NavLink>
      <NavLink to="/publicaciones">Publicaciones</NavLink>
    </nav>
  );
}