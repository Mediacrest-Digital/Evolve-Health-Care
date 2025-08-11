import React, { useState } from "react";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
      setTimeout(() => setIsSubmitted(false), 3000);
    }
  };

  return (
    <div className="newsletter">
      <h3 className="newsletter-title">Get Notified When We Launch</h3>
      {!isSubmitted ? (
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            className="newsletter-input"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="newsletter-btn">
            Notify Me
          </button>
        </form>
      ) : (
        <div className="newsletter-success">
          <i className="fas fa-check-circle"></i>
          <p>Thank you! We'll notify you when we launch.</p>
        </div>
      )}
    </div>
  );
};

export default Newsletter;
