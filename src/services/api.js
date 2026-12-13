const BASE = "https://jsonplaceholder.typicode.com";

async function request(url, options) {
  const res = await fetch(`${BASE}${url}`, options);
  if (!res.ok) throw new Error("Error en la petición");
  return res.json();
}

const headers = { "Content-Type": "application/json" };

export const getUsers = () => request("/users");
export const getPosts = () => request("/posts");
export const getPostsByUser = (userId) => request(`/posts?userId=${userId}`);
export const getUser = (id) => request(`/users/${id}`);

export const createPost = (post) =>
  request("/posts", { method: "POST", headers, body: JSON.stringify(post) });

export const updatePost = (id, post) =>
  request(`/posts/${id}`, { method: "PUT", headers, body: JSON.stringify(post) });

export const deletePost = (id) => request(`/posts/${id}`, { method: "DELETE" });