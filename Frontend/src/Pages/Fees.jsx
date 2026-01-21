import React from "react";
import "../css/Fees.css";

const Fees = () => {
  return (
    <section className="fees">
      <div className="fees-header">
        <h2>Membership Plans</h2>
        <p>Choose the plan that fits your fitness goals and lifestyle.</p>
      </div>

      <div className="fees-grid">
        {/* Basic Plan */}
        <div className="fees-card">
          <h3>Basic</h3>
          <p className="price">₹999 <span>/ month</span></p>
          <ul>
            <li>✔ Gym Access</li>
            <li>✔ Cardio Area</li>
            <li>✖ Personal Trainer</li>
            <li>✖ Diet Plan</li>
          </ul>
          <button>Get Started</button>
        </div>

        {/* Standard Plan */}
        <div className="fees-card popular">
          <span className="badge">Most Popular</span>
          <h3>Standard</h3>
          <p className="price">₹1,499 <span>/ month</span></p>
          <ul>
            <li>✔ Gym + Cardio</li>
            <li>✔ Strength Training</li>
            <li>✔ Personal Trainer</li>
            <li>✖ Diet Plan</li>
          </ul>
          <button>Get Started</button>
        </div>

        {/* Premium Plan */}
        <div className="fees-card">
          <h3>Premium</h3>
          <p className="price">₹2,499 <span>/ month</span></p>
          <ul>
            <li>✔ All Gym Access</li>
            <li>✔ Personal Trainer</li>
            <li>✔ Diet & Nutrition Plan</li>
            <li>✔ Priority Support</li>
          </ul>
          <button>Get Started</button>
        </div>
      </div>
    </section>
  );
};

export default Fees;
