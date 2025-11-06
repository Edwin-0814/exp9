import React, { useState } from "react";
import axios from "axios";

const Register = () => {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://exp9-taupe.vercel.app/api/auth/register", form);
      alert(res.data.message);
      setForm({
        full_name: "",
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Join Mentorship & Skill Platform</h2>
      <p className="auth-subtitle">Empower your learning journey</p>

      <form onSubmit={handleSubmit} className="auth-form">
        <input
          name="full_name"
          value={form.full_name}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          required
        />
        <input
          type="password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm Password"
          required
        />

        <button type="submit" className="btn-primary">
          Register
        </button>
      </form>

      <p className="switch-link">
        Already have an account?{" "}
        <a href="/login" className="link-text">
          Login here
        </a>
      </p>
    </div>
  );
};

export default Register;
