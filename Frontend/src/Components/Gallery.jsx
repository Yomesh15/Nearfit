import React from "react";
import "../css/Homepage.css";

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1558611848-73f7eb4001a1",
    "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    "https://images.unsplash.com/photo-1571019613576-2b22c76fd955",
    "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    "https://images.unsplash.com/photo-1579758629938-03607ccdbaba"
  ];

  return (
    <section className="gallery">
      <div className="gallery-header">
        <h2>Our Gallery</h2>
        <p>
          Take a look at our gym environment, equipment, and workout sessions.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((img, index) => (
          <div className="gallery-item" key={index}>
            <img src={img} alt={`Gym ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
