function Camps() {
  return (
    <div className="camps-page">

      <div className="camps-header">
        <h1>🏕 Relief Camps</h1>
        <p>
          Find safe shelters and relief camps available during disasters.
          These camps provide food, medical support, and temporary accommodation.
        </p>
      </div>

      <div className="camps-grid">

        <div className="camp-card">
          <h3>Central Relief Camp</h3>
          <p><strong>Location:</strong> Chennai</p>
          <p><strong>Capacity:</strong> 300 People</p>
          <p><strong>Facilities:</strong> Food, Medical Aid, Shelter</p>
        </div>

        <div className="camp-card">
          <h3>Emergency Shelter Camp</h3>
          <p><strong>Location:</strong> Madurai</p>
          <p><strong>Capacity:</strong> 200 People</p>
          <p><strong>Facilities:</strong> Water, Food, First Aid</p>
        </div>

        <div className="camp-card">
          <h3>Community Relief Center</h3>
          <p><strong>Location:</strong> Coimbatore</p>
          <p><strong>Capacity:</strong> 150 People</p>
          <p><strong>Facilities:</strong> Shelter, Food Supplies</p>
        </div>

        <div className="camp-card">
          <h3>Safe Haven Camp</h3>
          <p><strong>Location:</strong> Trichy</p>
          <p><strong>Capacity:</strong> 250 People</p>
          <p><strong>Facilities:</strong> Medical Aid, Shelter</p>
        </div>

      </div>

    </div>
  );
}

export default Camps;