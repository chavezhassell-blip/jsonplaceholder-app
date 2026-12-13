import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getUser, getPostsByUser } from "../services/api";
import PostCard from "../components/PostCard";
import Mensaje from "../components/Mensaje";

export default function DetalleUsuario() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    Promise.all([getUser(id), getPostsByUser(id)])
      .then(([u, p]) => {
        setUser(u);
        setPosts(p);
      })
      .catch(() => setError("No se pudo cargar la información."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p>Cargando...</p>;

  return (
    <section>
      <Link to="/usuarios">← Volver</Link>
      <Mensaje tipo="error" texto={error} />
      {user && <h1>Publicaciones de {user.name}</h1>}
      {!error && posts.length === 0 && (
        <Mensaje tipo="info" texto="Este usuario aún no tiene publicaciones." />
      )}
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
    </section>
  );
}