import { Link } from "react-router-dom";

export default function Inicio() {
  return (
    <section className="hero">
      <h1>Bienvenido 👋</h1>
      <p>Explora usuarios y publicaciones desde JSONPlaceholder.</p>
      <div className="acciones" style={{ justifyContent: "center" }}>
        <Link className="btn" to="/usuarios">Ver Usuarios</Link>
        <Link className="btn" to="/publicaciones">Ver Publicaciones</Link>
      </div>
    </section>
  );
}