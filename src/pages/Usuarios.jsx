import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../services/api";
import Mensaje from "../components/Mensaje";

export default function Usuarios() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => setError("No se pudieron cargar los usuarios."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando...</p>;

  return (
    <section>
      <h1>Usuarios</h1>
      <Mensaje tipo="error" texto={error} />
      {!error && users.length === 0 && (
        <Mensaje tipo="info" texto="No hay usuarios disponibles." />
      )}
      <div className="grid">
        {users.map((u) => (
          <article key={u.id} className="card">
            <h3>{u.name}</h3>
            <p>📧 {u.email}</p>
            <p>🏢 {u.company.name}</p>
            <Link className="btn" to={`/usuarios/${u.id}`}>Ver publicaciones</Link>
          </article>
        ))}
      </div>
    </section>
  );
}