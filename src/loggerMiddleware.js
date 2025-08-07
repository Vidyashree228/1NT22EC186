// src/loggerMiddleware.js

export const logAction = (action, data) => {
  const user = JSON.parse(localStorage.getItem("user"));

  const logEntry = {
    user,
    action,
    timestamp: new Date().toISOString(),
    data
  };

  const logs = JSON.parse(localStorage.getItem("logs") || "[]");
  logs.push(logEntry);
  localStorage.setItem("logs", JSON.stringify(logs));

  console.log("Logged Action:", logEntry);
};
