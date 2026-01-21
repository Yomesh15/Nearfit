import React, { useState } from "react";
import "../css/Auth.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const loginUser = async (e) => {
    e.preventDefault(); // stop refresh

    try {
      const res = await axios.post(
        "http://localhost:2006/api/login",
        form
      );

      alert("Login successful ✅");

      // Optional: save user
      localStorage.setItem("user", JSON.stringify(res.data.user));

      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login to NearFit</h2>
        <p>Welcome back! Please login to continue.</p>

        <form onSubmit={loginUser}>
          <input
            type="email"
            placeholder="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="toggle-text">
          Don't have an account?{" "}
          <span
            onClick={() => {
              navigate("/register");
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            style={{ cursor: "pointer" }}
          >
            Register
          </span>
        </p>

      </div>
    </div>
  );
};


export default Login;
