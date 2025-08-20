import React from "react";
import "./NursingSection.css";

const NursingSection = () => {
  return (
    <section className="nursing-section">
      <div className="container">
        <div className="content-wrapper">
          <div className="text-content">
            <h2 className="section-title">
              Home-based Nursing - clinical excellence right to the doorstep
            </h2>
            <div className="description">
              <p>
                Post surgical recovery, long-term disease management and
                palliative care. We operate a robust network of over 10,000
                licensed nurses, trained caregivers, physiotherapists, and
                occupational therapists who deliver clinical excellence right in
                the comfort of patients' homes.
              </p>
              <p>
                Chronic diseases such as cancers, cardiovascular disorders,
                stroke, diabetes, dementia (and many more) can overwhelm
                families with long-term care costs. We lift this burden by
                delivering expert, affordable care at home.
              </p>
            </div>
            <button className="read-more-btn">Read More</button>
          </div>
          <div className="image-content">
            <div className="image-container">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                alt="Healthcare professional providing care to elderly patient at home"
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NursingSection;
