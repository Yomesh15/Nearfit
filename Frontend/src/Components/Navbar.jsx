import React, { useEffect, useState } from "react";
import bodyimg from "../assets/body.jpg";
import "../css/Homepage.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [isAuth, setIsAuth] = useState(false);

  // Check localStorage token on mount
  useEffect(() => {
    const token = localStorage.getItem("token"); // your auth token key
    setIsAuth(!!token); // true if token exists
  }, []);

  // Smooth scroll + navigate
  const handleNavClick = (path) => {
    navigate(path);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle auth button click
  const handleAuthClick = () => {
    if (isAuth) {
      // Logout
      localStorage.removeItem("token"); // remove token
      setIsAuth(false);
      navigate("/"); // redirect to home after logout
    } else {
      // Navigate to login page
      navigate("/login");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <img className="bodyimg" src={bodyimg} alt="NearFit Logo" />

      {/* Menu */}
      <ul className="nav-links">
        <li onClick={() => handleNavClick("/")}>Home</li>
        <li onClick={() => handleNavClick("/fees")}>Fees</li>
        <li onClick={() => handleNavClick("/about")}>About</li>
        <li onClick={() => handleNavClick("/contact")}>Contact</li>
      </ul>

      {/* Auth Button */}
      <button onClick={handleAuthClick} className="authbtn">
        {isAuth ? "Logout" : "Login"}
      </button>
    </nav>
  );
};

export default Navbar;
