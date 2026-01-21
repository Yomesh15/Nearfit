import React, { useState } from "react";
import "../css/Auth.css"; // shared CSS
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate()
  const [form, setform] = useState({
    name: "",
    email: "",
    password: ""
  })

  const handlechange = (e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const registeruser = () => {
    try {
      const res = axios.post("http://localhost:2006/api/register", form)
      alert("Registration Successful")
      navigate("/login")
    } catch (error) {
      alert("Registration Failed")
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Register for NearFit</h2>
        <p>Create your account and start your fitness journey.</p>

        <form>
          <input type="text" placeholder="Full Name" name="name" value={form.name} onChange={handlechange} required />
          <input type="email" placeholder="Email" name="email" value={form.email} onChange={handlechange} required />
          <input type="password" placeholder="Password" name="password" value={form.password} onChange={handlechange} required />
          <input type="password" placeholder="Confirm Password" required />
          <button type="submit" onClick={registeruser}>Register</button>
        </form>

        <p className="toggle-text">
          Don't have an account?{" "}
          <span
            onClick={() => {
              navigate("/login");
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              });
            }}
            style={{ cursor: "pointer" }}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Register;
