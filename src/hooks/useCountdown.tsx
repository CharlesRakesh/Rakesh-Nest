import { useEffect, useState } from "react";

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

/**
 * Countdown timer — replaces the [data-countdown] jQuery plugin block in main.js.
 *
 * Usage:
 *   const timeLeft = useCountdown("2024-12-31T23:59:59");
 *
 *   <span className="countdown-amount">{timeLeft.days}</span>
 *   <span className="countdown-period"> days </span>
 *   ...
 */
const useCountdown = (targetDate: string): TimeLeft => {
    const calculateTimeLeft = (): TimeLeft => {
        const difference = new Date(targetDate).getTime() - Date.now();
        if (difference <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

        return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60),
        };
    };

    const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft);

    useEffect(() => {
        const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
        return () => clearInterval(timer);
    }, [targetDate]);

    return timeLeft;
};

export default useCountdown;
