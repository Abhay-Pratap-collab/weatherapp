// "use client";

// import { useState, useEffect } from "react";

// export default function Time() {
//     const [currentTime, setCurrentTime] = useState({
//         time: "",
//         date: "",
//         day: "",
//     });

//     useEffect(() => {
//         const updateTime = () => {
//             const now = new Date();

//             setCurrentTime({
//                 time: now.toLocaleTimeString("en-IN", {
//                     hour: "2-digit",
//                     minute: "2-digit",
//                     hour12: false,
//                 }),
//                 date: now.toLocaleDateString("en-IN", {
//                     day: "numeric",
//                     month: "long",

//                 }),
//                 day: now.toLocaleDateString("en-IN", {
//                     weekday: "long",
//                 }),
//             });
//         };

//         updateTime(); // run immediately

//         const interval = setInterval(updateTime, 1000);

//         return () => clearInterval(interval);
//     }, []);

//     return (
//         <div
//             style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 height: "500px",
//                 width: "100%",
//                 // background: "#BDBDBD",
//                  background: "#f4f4f4",
//                 boxShadow: "0 8px 20px rgba(0, 0, 0, 0.15)",
//                 borderRadius:'10%'
//             }}
//         >
//             <div
//                 style={{
//                     display: "flex",
//                     flexDirection: "column",
//                     alignItems: "center",
//                     gap: "10px",
//                 }}
//             >
//                 <span style={{
//                     fontFamily: "'Patua One', serif",
//                     fontSize: "30px",
//                     letterSpacing: "3px",
//                 }}>
//                     Time
//                 </span>

//                 <span style={{
//                     fontFamily: "'Patua One', serif",
//                     fontSize: "100px",
//                     letterSpacing: "8px",
//                 }}>
//                     {currentTime.time}
//                 </span>

//                 <span style={{
//                     display: "flex", gap: "8px", letterSpacing: "2px", fontFamily: "'Patua One', serif",
//                     fontSize: "18px",
//                 }}>
//                     <span>{currentTime.day},</span>
//                     <span>{currentTime.date}</span>
//                 </span>
//             </div>
//         </div>
//     );
// }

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