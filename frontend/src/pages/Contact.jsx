import { useState } from "react";
import axios from "axios"; // ✅ ADD THIS

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:8080/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        throw new Error("Failed");
      }

      await res.json();

      alert("📩 Message sent!");

      // ✅ Reset form after submit
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (err) {
      console.error(err);
      alert("❌ Error sending message");
    }
  };

  return (
    <div className="contact-page">

      <div className="contact-header">
        <h1>📞 Contact Us</h1>
        <p>
          If you have any questions, suggestions, or need assistance,
          feel free to contact our disaster relief coordination team.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <div className="info-card">
            <h3>📍 Address</h3>
            <p>Disaster Relief Office</p>
            <p>Chennai, Tamil Nadu</p>
          </div>

          <div className="info-card">
            <h3>📧 Email</h3>
            <p>support@disasterrelief.org</p>
          </div>

          <div className="info-card">
            <h3>📱 Phone</h3>
            <p>+91 98765 43210</p>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            required
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            required
            onChange={handleChange}
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />

          <textarea
            name="message"
            placeholder="Write your message here..."
            value={formData.message}
            required
            onChange={handleChange}
          />

          <button type="submit" className="contact-btn">
            Send Message
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;