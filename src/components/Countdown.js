import React, { useState, useEffect } from "react";
import "./Countdown.css";

const Countdown = ({ onLaunch }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isLaunched, setIsLaunched] = useState(false);

  useEffect(() => {
    // Set launch date to September 6, 2025
    const launchDate = new Date("2025-09-06 12:00:00").getTime();

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        setIsLaunched(true);
        onLaunch && onLaunch();
        clearInterval(timer);
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [onLaunch]);

  if (isLaunched) {
    return null;
  }

  return (
    <div className="countdown">
      <div className="time-unit">
        <span className="time-number">
          {String(timeLeft.days).padStart(2, "0")}
        </span>
        <span className="time-label">days</span>
      </div>
      <div className="time-unit">
        <span className="time-number">
          {String(timeLeft.hours).padStart(2, "0")}
        </span>
        <span className="time-label">hours</span>
      </div>
      <div className="time-unit">
        <span className="time-number">
          {String(timeLeft.minutes).padStart(2, "0")}
        </span>
        <span className="time-label">minutes</span>
      </div>
      <div className="time-unit">
        <span className="time-number">
          {String(timeLeft.seconds).padStart(2, "0")}
        </span>
        <span className="time-label">seconds</span>
      </div>
    </div>
  );
};

export default Countdown;
