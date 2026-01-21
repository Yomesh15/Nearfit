import React from "react";
import "../css/About.css";

const About = () => {
  return (
    <section className="about">
      {/* Hero Section */}
      <div className="about-hero">
        <div className="hero-text">
          <h2>About NearFit</h2>
          <p>
            NearFit is dedicated to helping you reach your fitness goals. We
            combine expert trainers, modern equipment, and a motivating
            environment to make your fitness journey effective and enjoyable.
          </p>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1599058917212-d750089bc07e"
            alt="Gym Hero"
          />
        </div>
      </div>

      {/* Our Mission */}
      <div className="about-mission">
        <h3>Our Mission</h3>
        <p>
          To inspire and empower individuals to achieve their health and
          fitness goals through expert guidance, supportive community, and
          modern fitness solutions.
        </p>
      </div>

      {/* Features / Why Choose Us */}
      <div className="about-features">
        <h3>Why Choose NearFit?</h3>
        <div className="features-grid">
          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1"
              alt="Trainer"
            />
            <h4>Expert Trainers</h4>
            <p>Certified trainers who guide you through personalized programs.</p>
          </div>
          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Equipment"
            />
            <h4>Modern Equipment</h4>
            <p>State-of-the-art gym equipment for cardio, strength, and flexibility.</p>
          </div>
          <div className="feature-card">
            <img
              src="https://media.istockphoto.com/id/1279902517/photo/be-as-strong-as-you-were-born-to-be.jpg?s=2048x2048&w=is&k=20&c=bwzG-UqtsshRmmY3NurjOf8uUrbsguFu-Hot-mMGBBA="
              alt="Plans"
            />
            <h4>Flexible Plans</h4>
            <p>Membership plans to fit your schedule, goals, and lifestyle.</p>
          </div>
          <div className="feature-card">
            <img
              src="https://images.unsplash.com/photo-1545346315-f4c47e3e1b55?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Community"
            />
            <h4>Supportive Community</h4>
            <p>Join a motivating community to stay accountable and inspired.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
