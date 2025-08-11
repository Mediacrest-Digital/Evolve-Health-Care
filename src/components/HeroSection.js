import React, { useState } from "react";
import FeatureCards from "./FeatureCards";
import Newsletter from "./Newsletter";
import HeroImages from "./HeroImages";
import TestimonialSection from "./TestimonialSection";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Live your best life with Kenya's most compassionate homecare
            </h1>
            <p className="hero-subtitle">
              Through compassionate care and innovative programs, our highly
              trained staff offers a gentle hand to assist you in making the
              most of your life and your recovery.
            </p>
            <div className="hero-buttons">
              <button className="btn-primary">
                <i className="fas fa-calendar-check"></i>
                Book Appointment
              </button>
              <button className="btn-secondary">
                <i className="fas fa-phone"></i>
                Call Now
              </button>
            </div>
          </div>
          <div className="hero-image">
            <HeroImages />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="services-intro">
            <h2>
              Evolve Homecare offers a full range of home health care services
            </h2>
            <p>
              Focusing on the needs of the patient and their families,
              including:
            </p>
          </div>
          <FeatureCards />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section">
        <div className="container">
          <TestimonialSection />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="container">
          <Newsletter />
        </div>
      </section>
    </>
  );
};

export default HeroSection;
