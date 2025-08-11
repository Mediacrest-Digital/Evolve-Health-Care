import React from "react";
import "./FeatureCards.css";

const FeatureCards = () => {
  const features = [
    {
      icon: "fas fa-home",
      title: "Home Health Care",
      description:
        "Our skilled care brings you healing and recovery in your own home with professional medical services.",
    },
    {
      icon: "fas fa-heart",
      title: "Hospice Care",
      description:
        "Our hospice care responds to unique needs of each patient and family we serve with compassion.",
    },
    {
      icon: "fas fa-user-nurse",
      title: "Professional Nursing",
      description:
        "Licensed healthcare professionals providing quality medical services at your doorstep 24/7.",
    },
    {
      icon: "fas fa-stethoscope",
      title: "Medical Equipment",
      description:
        "State-of-the-art medical equipment and supplies delivered directly to your home.",
    },
    {
      icon: "fas fa-pills",
      title: "Medication Management",
      description:
        "Expert medication management and administration services for optimal health outcomes.",
    },
    {
      icon: "fas fa-ambulance",
      title: "Emergency Response",
      description:
        "Quick emergency response services and coordination with local healthcare facilities.",
    },
  ];

  return (
    <div className="features">
      {features.map((feature, index) => (
        <div key={index} className="feature-card">
          <div className="feature-icon">
            <i className={feature.icon}></i>
          </div>
          <div className="feature-content">
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureCards;
