"use client";
import { useState, useEffect } from "react";
import styles from './Time.module.css'
export default function Time() {
    const [currentTime, setCurrentTime] = useState({
        time: "",
        date: "",
        day: "",
    });

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            setCurrentTime({
                time: now.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                }),
                date: now.toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "long",
                }),
                day: now.toLocaleDateString("en-IN", {
                    weekday: "long",
                }),
            });
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={styles.clockContainer}>
            <div className={styles.clockContent}>
                {/* <span className={styles.title}>Time</span> */}
                <span className={styles.timeDisplay}>{currentTime.time}</span>
                <span className={styles.dateDisplay}>
                    <span>{currentTime.day},</span>
                    <span>{currentTime.date}</span>
                </span>
            </div>
        </div>
    );
}