const API = import.meta.env.VITE_API_URL || "http://localhost:3000";
async function request(path, options) {
  const res = await fetch(API + path, options);
  if (!res.ok) throw new Error("Server error " + res.status);
  return res.json();
}

const send = (method, path, body) =>
  request(path, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

export const getUsers = () => request("/users");
export const getBooks = () => request("/books");
export const getLoans = (userId) =>
  request(`/loans?userId=${userId}&_sort=issueDate&_order=desc`);
export const createLoan = (loan) => send("POST", "/loans", loan);
export const updateLoan = (id, data) => send("PATCH", `/loans/${id}`, data);
export const updateBook = (id, data) => send("PATCH", `/books/${id}`, data);
