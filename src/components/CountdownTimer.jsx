import React, { useState, useEffect } from 'react';
import './CountdownTimer.css';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = + new Date(targetDate) - + new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    return timeLeft;
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearTimeout(timer);
  });

  const timerComponents = [];

  Object.keys(timeLeft).forEach((interval) => {
    timerComponents.push(
      <div className="time-block" key={interval}>
        <div className="time-value dark-maroon-text">{timeLeft[interval].toString().padStart(2, '0')}</div>
        <div className="time-label dark-maroon-text">{interval.toUpperCase()}</div>
      </div>
    );
  });

  return (
    <div className="countdown-container mt-20">
      <div className="countdown-divider">
        <span className="dark-maroon-text">~</span>
      </div>
      <div className="countdown-timer">
        {timerComponents}
      </div>
    </div>
  );
};

export default CountdownTimer;
