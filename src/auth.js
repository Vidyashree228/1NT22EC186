// src/auth.js

export const login = (email, role) => {
  const token = "fake-token"; // simulate login token
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify({ email, role }));
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => !!localStorage.getItem("token");

export const isAdmin = () => {
  const user = getUser();
  return user?.role === "admin";
};
