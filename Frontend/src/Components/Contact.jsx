import React, { useState } from "react";
import "../css/Homepage.css";
import axios from "axios";

const Contact = () => {

  const [form, setform] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })

  const handlechange = ((e) => {
    setform({
      ...form,
      [e.target.name]: e.target.value
    })
  })

  const sendcontact = () => {
    console.log(form);
    try {
      const res = axios.post("http://localhost:2006/api/contact", form);
      alert("Message sent successfully");
    } catch (error) {
      alert("error")
    }
  }

  return (
    <section className="contact">
      <div className="contact-header">
        <h2>Contact Us</h2>
        <p>
          Have questions or want to start your fitness journey? Get in touch
          with us today.
        </p>
      </div>

      <div className="contact-container">
        {/* Left Info */}
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>
            We’re here to help you achieve your fitness goals. Reach out to us
            anytime.
          </p>

          <div className="info-item">
            <span>📍</span>
            <p>NearFit Gym, Main Road, India</p>
          </div>

          <div className="info-item">
            <span>📞</span>
            <p>+91 98765 43210</p>
          </div>

          <div className="info-item">
            <span>✉️</span>
            <p>support@nearfit.com</p>
          </div>
        </div>

        {/* Right Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" name="name" value={form.name} onChange={handlechange} required />
          <input type="email" placeholder="Your Email" name="email" value={form.email} onChange={handlechange} required />
          <input type="text" placeholder="Subject" name="subject" value={form.subject} onChange={handlechange} />
          <textarea placeholder="Your Message" name="message" rows="5" value={form.message} onChange={handlechange} ></textarea>
          <button type="submit" onClick={sendcontact}>Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
