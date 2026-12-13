import { useState, useEffect } from "react";

export default function PostForm({ postEditando, onGuardar, onCancelar }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(postEditando?.title ?? "");
    setBody(postEditando?.body ?? "");
    setError("");
  }, [postEditando]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      setError("Todos los campos son obligatorios.");
      return;
    }
    onGuardar({ title: title.trim(), body: body.trim() });
    setTitle("");
    setBody("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>{postEditando ? "Editar publicación" : "Nueva publicación"}</h2>
      <input
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Contenido"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">{postEditando ? "Actualizar" : "Crear"}</button>
      {postEditando && (
        <button type="button" onClick={onCancelar}>Cancelar</button>
      )}
    </form>
  );
}