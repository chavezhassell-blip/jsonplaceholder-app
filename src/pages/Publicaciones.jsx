import { useState, useEffect } from "react";
import { getPosts, createPost, updatePost, deletePost } from "../services/api";
import PostForm from "../components/PostForm";
import PostCard from "../components/PostCard";
import Mensaje from "../components/Mensaje";

export default function Publicaciones() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState({ tipo: "", texto: "" });
  const [editando, setEditando] = useState(null);

  useEffect(() => {
    getPosts()
      .then((data) => setPosts(data.slice(0, 20)))
      .catch(() => setMsg({ tipo: "error", texto: "Error al cargar publicaciones." }))
      .finally(() => setLoading(false));
  }, []);

  const mostrar = (tipo, texto) => {
    setMsg({ tipo, texto });
    setTimeout(() => setMsg({ tipo: "", texto: "" }), 3000);
  };

  const handleGuardar = async (datos) => {
    try {
      if (editando) {
        let actualizado = { ...editando, ...datos };
        // Los posts creados localmente (id > 100) no existen en la API
        if (editando.id <= 100) {
          actualizado = await updatePost(editando.id, { ...editando, ...datos });
        }
        setPosts(posts.map((p) => (p.id === editando.id ? { ...p, ...actualizado } : p)));
        setEditando(null);
        mostrar("exito", "Publicación editada correctamente.");
      } else {
        const nuevo = await createPost({ ...datos, userId: 1 });
        // La API siempre devuelve id 101, así que generamos uno único local
        setPosts([{ ...nuevo, id: Date.now() }, ...posts]);
        mostrar("exito", "Publicación creada correctamente.");
      }
    } catch {
      mostrar("error", "Ocurrió un error al guardar.");
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta publicación?")) return;
    try {
      if (id <= 100) await deletePost(id);
      setPosts(posts.filter((p) => p.id !== id));
      mostrar("exito", "Publicación eliminada.");
    } catch {
      mostrar("error", "No se pudo eliminar.");
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <section>
      <h1>Publicaciones</h1>
      <Mensaje tipo={msg.tipo} texto={msg.texto} />
      <PostForm
        postEditando={editando}
        onGuardar={handleGuardar}
        onCancelar={() => setEditando(null)}
      />
      {posts.length === 0 && (
        <Mensaje tipo="info" texto="No hay publicaciones disponibles." />
      )}
      {posts.map((p) => (
        <PostCard key={p.id} post={p} onEditar={setEditando} onEliminar={handleEliminar} />
      ))}
    </section>
  );
}