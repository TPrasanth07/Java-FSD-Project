import { useState } from "react";
import axios from "axios"; // ✅ ADD THIS

function HelpRequest() {
  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    location: "",
    peopleAffected: "",
    helpType: "",
    urgency: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // ✅ REPLACED handleSubmit WITH AXIOS VERSION
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/api/help", formData);
      alert("✅ Help request sent!");
    } catch (error) {
      console.error(error);
      alert("❌ Error");
    }
  };

  return (
    <div className="help-page">
      <div className="help-container">

        <h1 className="help-title">🙏 Request Emergency Help</h1>

        <p className="help-subtitle">
          Submit a help request. Our relief teams will respond ASAP.
        </p>

        <form className="help-form" onSubmit={handleSubmit}>

          <div className="form-row">
            <input 
              type="text" 
              name="name"
              placeholder="Full Name" 
              required 
              onChange={handleChange}
            />

            <input 
              type="text" 
              name="contactNumber"
              placeholder="Contact Number" 
              required 
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <input 
              type="text" 
              name="location"
              placeholder="Current Location" 
              required 
              onChange={handleChange}
            />

            <input 
              type="number" 
              name="peopleAffected"
              placeholder="Number of People Affected" 
              required 
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <select name="helpType" onChange={handleChange} required>
              <option value="">Select Type of Help</option>
              <option>Food Supplies</option>
              <option>Medical Assistance</option>
              <option>Rescue Support</option>
              <option>Shelter</option>
              <option>Drinking Water</option>
            </select>

            <select name="urgency" onChange={handleChange} required>
              <option value="">Urgency Level</option>
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>

          <textarea 
            name="description"
            placeholder="Describe your situation..."
            onChange={handleChange}
          />

          <input type="file" />

          <button type="submit" className="help-btn">
            Submit Request Help
          </button>

        </form>

      </div>
    </div>
  );
}

export default HelpRequest;