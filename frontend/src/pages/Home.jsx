import { useNavigate } from "react-router-dom";
function Home() {
    const navigate = useNavigate();
  return (
    <div className="home">

      <section className="hero-section">
        <h1>Disaster Relief Coordination System</h1>
        <p>
          A platform that connects communities, volunteers and authorities
          to respond quickly during disasters. Report incidents, request help,
          donate resources and support relief efforts.
        </p>

        <div className="home-actions">
        <button className="home-btn" onClick={() => navigate("/report")}>
          Report Disaster
        </button>
        <button className="home-btn" onClick={() => navigate("/help")}>
          Request Help
        </button>
      </div>
      </section>


      <section className="features">

        <div className="feature-card">
          <h3>🚨 Report Disaster</h3>
          <p>
            Quickly notify authorities about floods, earthquakes,
            fires or other emergencies.
          </p>
        </div>

        <div className="feature-card">
          <h3>🙏 Request Help</h3>
          <p>
            Victims can request food, shelter, medical support
            and emergency rescue.
          </p>
        </div>

        <div className="feature-card">
          <h3>💰 Donate</h3>
          <p>
            Contribute money, food supplies and other resources
            to support disaster victims.
          </p>
        </div>

        <div className="feature-card">
          <h3>🤝 Volunteer</h3>
          <p>
            Join our volunteer network and help rescue teams
            and relief operations.
          </p>
        </div>

      </section>


      <section className="info-section">

        <div className="info-box">
          <h2>Our Mission</h2>
          <p>
            Our mission is to improve disaster response by providing a
            centralized platform where communities, organizations and
            volunteers can coordinate relief efforts efficiently.
          </p>
        </div>

        <div className="info-box">
          <h2>Why This System?</h2>
          <p>
            During disasters, communication delays can cost lives.
            This system helps people report disasters instantly,
            request help and locate relief camps faster.
          </p>
        </div>
        

      </section>

    </div>
  );
}
 
export default Home;