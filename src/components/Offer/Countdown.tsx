import { useEffect, useState } from "react";

interface CountdownProps {
  targetDate: string;
}

const Countdown = ({ targetDate }: CountdownProps) => {
  const calculateTimeLeft = () => {
    const difference = new Date(targetDate).getTime() - new Date().getTime();

    if (difference <= 0) {
      return {
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
      };
    }

    return {
      days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(2, "0"),
      hours: String(Math.floor((difference / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
      minutes: String(Math.floor((difference / (1000 * 60)) % 60)).padStart(2, "0"),
      seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="deals-countdown">
      <span className="countdown-section">
        <span className="countdown-amount hover-up">{timeLeft.days}</span>
        <span className="countdown-period"> days </span>
      </span>

      <span className="countdown-section">
        <span className="countdown-amount hover-up">{timeLeft.hours}</span>
        <span className="countdown-period"> hours </span>
      </span>

      <span className="countdown-section">
        <span className="countdown-amount hover-up">{timeLeft.minutes}</span>
        <span className="countdown-period"> mins </span>
      </span>

      <span className="countdown-section">
        <span className="countdown-amount hover-up">{timeLeft.seconds}</span>
        <span className="countdown-period"> sec </span>
      </span>
    </div>
  );
};

export default Countdown;