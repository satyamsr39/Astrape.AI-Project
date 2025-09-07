const API_URL = `${import.meta.env.VITE_BACKEND_URL}/api`;

function getToken() {
  return localStorage.getItem("token");
}

async function request(path, method = "GET", data) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: method !== "GET" ? JSON.stringify(data) : undefined,
  });

  if (!res.ok) {
    throw new Error((await res.json()).error || "Request failed");
  }

  return res.json();
}

// Auth
export const signup = (email, password) => request("/auth/signup", "POST", { email, password });
export const login = (email, password) => request("/auth/login", "POST", { email, password });

// Items
export const getItems = (filters = {}) => {
  const params = new URLSearchParams(filters).toString();
  return request(`/items${params ? `?${params}` : ""}`);
};
export const addItem = (item) => request("/items", "POST", item);
export const updateItem = (id, data) => request(`/items/${id}`, "PUT", data);
export const deleteItem = (id) => request(`/items/${id}`, "DELETE");

// Cart
export const getCart = () => request("/cart");
export const addToCart = (itemId, qty) => request("/cart", "POST", { itemId, qty });
// export const removeFromCart = (itemId, qty) => request("/cart", "DELETE", { itemId, qty });
export const removeFromCart = (itemId, qty) =>
  request(`/cart/${itemId}`, "DELETE", qty ? { qty } : undefined);

