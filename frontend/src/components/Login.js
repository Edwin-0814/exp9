import React, { useState } from "react";
import axios from "axios";

const Login = () => {
  const [form, setForm] = useState({ usernameOrEmail: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("https://exp9-taupe.vercel.app/api/auth/login", form);
      alert(res.data.message);
      localStorage.setItem("token", res.data.token);
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-card">
      <h2 className="auth-title">Welcome Back!</h2>
      <p className="auth-subtitle">Continue your mentorship journey</p>

      <form onSubmit={handleSubmit} className="auth-form">
        <input
          name="usernameOrEmail"
          value={form.usernameOrEmail}
          onChange={handleChange}
          placeholder="Username or Email"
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
        <button type="submit" className="btn-primary">
          Login
        </button>
      </form>

      <p className="switch-link">
        New to the platform?{" "}
        <a href="/" className="link-text">
          Register here
        </a>
      </p>
    </div>
  );
};

export default Login;
