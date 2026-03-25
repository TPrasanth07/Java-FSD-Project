import { useState } from "react";
import axios from "axios";

function Volunteer() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skill: "",
    availability: "",
    experience: ""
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
      await axios.post("http://localhost:8080/api/volunteer", formData);

      alert("🤝 Thank you for registering as a volunteer! Our team will reach out soon.");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        location: "",
        skill: "",
        availability: "",
        experience: ""
      });

    } catch (error) {
      console.error(error);
      alert("❌ Failed to register. Please try again.");
    }
  };

  return (
    <div className="volunteer-page">
      <div className="volunteer-container">

        <h1 className="volunteer-title">🤝 Become a Volunteer</h1>

        <p className="volunteer-subtitle">
          Join our disaster relief volunteer network and help communities
          during emergencies. Your time and skills can save lives.
        </p>

        <form className="volunteer-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />

            <input 
              type="email" 
              name="email"
              placeholder="Email Address" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-row">
            <input 
              type="text" 
              name="phone"
              placeholder="Phone Number" 
              value={formData.phone}
              onChange={handleChange}
              required 
            />

            <input 
              type="text" 
              name="location"
              placeholder="City / Location" 
              value={formData.location}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-row">
            <select 
              name="skill"
              value={formData.skill}
              onChange={handleChange}
            >
              <option value="">Select Your Skill</option>
              <option>Medical Assistance</option>
              <option>Rescue Operations</option>
              <option>Food Distribution</option>
              <option>Logistics Support</option>
              <option>Camp Management</option>
            </select>

            <select 
              name="availability"
              value={formData.availability}
              onChange={handleChange}
            >
              <option value="">Availability</option>
              <option>Weekends</option>
              <option>Weekdays</option>
              <option>Anytime (Emergency Ready)</option>
            </select>
          </div>

          <textarea 
            name="experience"
            placeholder="Tell us about your experience or skills..."
            value={formData.experience}
            onChange={handleChange}
          />

          <button className="volunteer-btn">Register as Volunteer</button>

        </form>

      </div>
    </div>
  );
}

export default Volunteer;