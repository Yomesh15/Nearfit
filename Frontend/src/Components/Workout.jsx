import React from "react";
import "../css/Homepage.css";

const Workout = () => {
  return (
    <section className="workout">
      <div className="workout-header">
        <h2>Our Workouts</h2>
        <p>
          Build strength, burn fat, and improve endurance with our professional
          gym workout programs.
        </p>
      </div>

      <div className="workout-grid">
        <div className="workout-card">
          <h3>Strength Training</h3>
          <p>
            Increase muscle mass and power with guided strength workouts using
            modern equipment.
          </p>
        </div>

        <div className="workout-card">
          <h3>Cardio Training</h3>
          <p>
            Boost stamina and burn calories with high-energy cardio and HIIT
            sessions.
          </p>
        </div>

        <div className="workout-card">
          <h3>Yoga & Flexibility</h3>
          <p>
            Improve flexibility, posture, and mental focus through yoga and
            stretching.
          </p>
        </div>

        <div className="workout-card">
          <h3>Bodyweight Workout</h3>
          <p>
            Train anywhere using your own body weight for strength and balance.
          </p>
        </div>

        <div className="workout-card">
          <h3>Cross Training</h3>
          <p>
            Combine multiple workout styles for full-body conditioning and
            performance.
          </p>
        </div>

        <div className="workout-card">
          <h3>Personal Training</h3>
          <p>
            Get customized workout plans with one-on-one professional guidance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Workout;
