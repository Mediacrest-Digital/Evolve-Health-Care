import React from "react";
import "./HeroImages.css";
import healthImage from "../images/health.jpg";

const HeroImages = () => {
  return (
    <div className="hero-images-container">
      <div className="main-hero-image">
        <div className="hero-image-placeholder">
          <img
            src={healthImage}
            alt="Healthcare Professional"
            className="hero-image"
          />
          <div className="image-overlay">
            <div className="overlay-content">
              <i className="fas fa-user-md"></i>
              <h3>Professional Care</h3>
              <p>Licensed healthcare professionals at your service</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        {/* <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-heart"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">1000+</div>
            <div className="stat-label">Happy Patients</div>
          </div>
        </div> */}

        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-clock"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Available</div>
          </div>
        </div>

        {/* <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-star"></i>
          </div>
          <div className="stat-info">
            <div className="stat-number">5.0</div>
            <div className="stat-label">Rating</div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default HeroImages;
