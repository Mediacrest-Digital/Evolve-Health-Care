import React, { useState } from "react";
import "./TestimonialSection.css";

const TestimonialSection = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Wanjiku",
      location: "Nairobi",
      text: "I loved meeting the nurses and therapists who came to my home. They were caring, encouraging, and so helpful with my recovery. Now I am independent again and feeling great after my surgery.",
      rating: 5,
    },
    {
      id: 2,
      name: "John Kimani",
      location: "Mombasa",
      text: "The physiotherapy sessions at home made such a difference in my recovery. The team was professional and made me feel comfortable throughout the entire process.",
      rating: 5,
    },
    {
      id: 3,
      name: "Grace Achieng",
      location: "Kisumu",
      text: "Evolve Homecare provided exceptional care for my elderly mother. Their compassionate approach and professional service gave our family peace of mind.",
      rating: 5,
    },
    {
      id: 4,
      name: "David Mwangi",
      location: "Nakuru",
      text: "The convenience of having medical care at home is unmatched. The staff is knowledgeable, friendly, and truly cares about patient well-being.",
      rating: 5,
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="testimonial-section">
      <div className="testimonial-header">
        <h2>Stories from the Heart</h2>
        <p>Hear from our patients about their healthcare journey with us</p>
      </div>

      <div className="testimonial-carousel">
        <button className="carousel-btn prev-btn" onClick={prevTestimonial}>
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="testimonial-card">
          <div className="testimonial-content">
            <div className="quote-icon">
              <i className="fas fa-quote-left"></i>
            </div>
            <p className="testimonial-text">
              "{testimonials[currentTestimonial].text}"
            </p>
            <div className="testimonial-author">
              <div className="author-info">
                <h4>{testimonials[currentTestimonial].name}</h4>
                <p>{testimonials[currentTestimonial].location}</p>
              </div>
              <div className="testimonial-rating">
                {[...Array(testimonials[currentTestimonial].rating)].map(
                  (_, index) => (
                    <i key={index} className="fas fa-star"></i>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <button className="carousel-btn next-btn" onClick={nextTestimonial}>
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>

      <div className="testimonial-dots">
        {testimonials.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentTestimonial ? "active" : ""}`}
            onClick={() => setCurrentTestimonial(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default TestimonialSection;
