export default function PostCard({ post, onEditar, onEliminar }) {
  return (
    <article className="card">
      <h3>{post.title}</h3>
      <p>{post.body}</p>
      {(onEditar || onEliminar) && (
        <div className="acciones">
          {onEditar && <button onClick={() => onEditar(post)}>Editar</button>}
          {onEliminar && (
            <button className="peligro" onClick={() => onEliminar(post.id)}>
              Eliminar
            </button>
          )}
        </div>
      )}
    </article>
  );
}