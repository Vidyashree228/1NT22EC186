import React, { useEffect, useState } from 'react';
import { isAdmin } from './auth';
import { useNavigate } from 'react-router-dom';

const Logs = () => {
  const [logs, setLogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAdmin()) {
      alert("Access denied: Admins only");
      navigate('/form');
    } else {
      const stored = JSON.parse(localStorage.getItem("logs") || "[]");
      setLogs(stored);
    }
  }, []);

  return (
    <div>
      <h2>Submission Logs</h2>
      {logs.map((log, index) => (
        <div key={index}>
          <p>{log.timestamp}</p>
          <p>User: {log.user.email} ({log.user.role})</p>
          <p>Action: {log.action}</p>
          <p>Score: {log.data.score}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default Logs;
