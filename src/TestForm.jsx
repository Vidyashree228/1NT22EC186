import React, { useState } from 'react';
import { logAction } from './loggerMiddleware';

const TestForm = () => {
  const [form, setForm] = useState({ name: '', email: '', score: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    logAction("FORM_SUBMIT", { name: form.name, score: form.score });
    alert("Form Submitted & Logged");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Test</h2>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="email" placeholder="Email" onChange={handleChange} required />
      <input name="score" placeholder="Score" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
};

export default TestForm;
