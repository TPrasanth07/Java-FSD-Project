import { useState } from "react";
import axios from "axios";

function ReportDisaster() {

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    location: "",
    date: "",
    disasterType: "",
    severity: "",
    description: "",
    file: null
  });

  // ✅ Separate file state (optional but clean)
  const [selectedFile, setSelectedFile] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // ✅ File handler (merged properly)
  const handleFileChange = (e) => {
    const file = e.target.files[0];

    setSelectedFile(file); // optional
    setFormData({
      ...formData,
      file: file
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();

      data.append("name", formData.name);
      data.append("contact", formData.contact);
      data.append("location", formData.location);
      data.append("date", formData.date);
      data.append("disasterType", formData.disasterType);
      data.append("severity", formData.severity);
      data.append("description", formData.description);

      if (formData.file) {
        data.append("file", formData.file);
      }

      // ✅ Correct backend API call
      const res = await axios.post(
        "http://localhost:8080/api/report",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert("✅ Disaster reported successfully!");
      console.log(res.data);

      // ✅ Reset form
      setFormData({
        name: "",
        contact: "",
        location: "",
        date: "",
        disasterType: "",
        severity: "",
        description: "",
        file: null
      });

      setSelectedFile(null);

    } catch (error) {
  console.log(error.response?.data);
  console.log(error.response?.status);

      alert("❌ Error submitting report");
    }
  };

  return (
    <div className="report-page">
      <div className="report-container">

        <h1 className="report-title">🚨 Report a Disaster</h1>

        <form onSubmit={handleSubmit} className="report-form">

          <div className="form-row">
            <input type="text" name="name" placeholder="Full Name"
              value={formData.name} onChange={handleChange} required />

            <input type="text" name="contact" placeholder="Contact Number"
              value={formData.contact} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <input type="text" name="location" placeholder="Disaster Location"
              value={formData.location} onChange={handleChange} required />

            <input type="date" name="date"
              value={formData.date} onChange={handleChange} required />
          </div>

          <div className="form-row">
            <select name="disasterType"
              value={formData.disasterType}
              onChange={handleChange} required>
              <option value="">Select Disaster Type</option>
              <option value="Flood">Flood</option>
              <option value="Earthquake">Earthquake</option>
              <option value="Cyclone">Cyclone</option>
              <option value="Fire">Fire</option>
              <option value="Landslide">Landslide</option>
            </select>

            <select name="severity"
              value={formData.severity}
              onChange={handleChange} required>
              <option value="">Severity Level</option>
              <option value="Low">Low</option>
              <option value="Moderate">Moderate</option>
              <option value="Severe">Severe</option>
              <option value="Critical">Critical</option>
            </select>
          </div>

          <textarea
            name="description"
            placeholder="Describe the disaster situation..."
            value={formData.description}
            onChange={handleChange}
          />

          {/* ✅ Correct file handler */}
          <input
            type="file"
            name="file"
            onChange={handleFileChange}
          />

          <button type="submit" className="submit-btn">
            Submit Disaster Report
          </button>

        </form>

      </div>
    </div>
  );
}

export default ReportDisaster;