import React from "react";
import { Routes, Route } from "react-router-dom";

import Homepage from "./Pages/Homepage";
import Footer from "./Components/Footer";
import Workout from "./Components/Workout";
import Gallery from "./Components/Gallery";
import BMI from "./Components/BMI";
import Contact from "./Components/Contact";
import Fees from "./Pages/Fees";
import Navbar from "./Components/Navbar";
import About from "./Pages/About";
import Register from "./Pages/Register";
import Login from "./Pages/Login";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/workouts" element={<Workout />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/bmi" element={<BMI />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/fees" element={<Fees />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
