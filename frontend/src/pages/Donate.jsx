import { useState } from "react";
import axios from "axios";

function Donate() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    amount: "",
    donationType: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8080/api/donate",
        formData
      );

      alert("💖 Donation successful!");
      console.log(response.data);

      // ✅ reset form
      setFormData({
        name: "",
        email: "",
        amount: "",
        donationType: "",
        message: ""
      });

    } catch (error) {
      console.error(error);
      alert("❌ Error submitting donation");
    }
  };

  return (
    <div className="donate-page">
      <div className="donate-container">

        <h1 className="donate-title">💖 Support Disaster Relief</h1>

        <p className="donate-subtitle">
          Your donation helps provide food, shelter, medical aid and rescue support.
        </p>

        <div className="donation-options">
          <button type="button" onClick={() => setFormData({...formData, amount: 10})}>$10</button>
          <button type="button" onClick={() => setFormData({...formData, amount: 25})}>$25</button>
          <button type="button" onClick={() => setFormData({...formData, amount: 50})}>$50</button>
          <button type="button" onClick={() => setFormData({...formData, amount: 100})}>$100</button>
        </div>

        <form className="donate-form" onSubmit={handleSubmit}>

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
              type="number"
              name="amount"
              placeholder="Custom Amount ($)"
              value={formData.amount}
              onChange={handleChange}
              required
            />

            <select
              name="donationType"
              value={formData.donationType}
              onChange={handleChange}
              required
            >
              <option value="">Donation Type</option>
              <option value="Money">Money</option>
              <option value="Food Supplies">Food Supplies</option>
              <option value="Clothes">Clothes</option>
              <option value="Medical Supplies">Medical Supplies</option>
            </select>
          </div>

          <textarea
            name="message"
            placeholder="Optional message..."
            value={formData.message}
            onChange={handleChange}
          />

          <button type="submit" className="donate-btn">
            Donate Now
          </button>

        </form>

      </div>
    </div>
  );
}

export default Donate;