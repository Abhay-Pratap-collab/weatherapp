
"use client";

import { Grid } from "@mui/material";
import Image from "next/image";
import styles from "./CurrentDetails.module.css";

export default function CurrentDetails({ info }) {
    const weatherImages = {
        Clear: "/sunny.png",
        Rain: "/rainy.png",
        Drizzle: "/rainy.png",
        Thunderstorm: "/rainy.png",
        Clouds: "/cloudy.png",
        Snow: "/snowy.png",

    };

    const currentImage = weatherImages[info.main] || "";

    return (
        <div className={styles.weatherCard}>
            <Grid container spacing={3}>
                {/* Left Section */}
                <Grid size={{ xs: 12, md: 5 }}>
                    <div className={styles.leftSection}>
                        <h1 className={styles.temp}>
                            {info.temp ? `${info.temp}°C` : "--"}
                        </h1>

                        <p className={styles.feels}>
                            Feels Like {info.feelsLike ?? "--"}°C
                        </p>

                        {/* Sunrise */}
                        <div className={styles.sunRow}>
                            <i className={`bi bi-sunrise ${styles.sunIcon}`}></i>

                            <div className={styles.sunText}>
                                <h3>Sunrise</h3>

                                <span>
                                    {info.sunrise
                                        ? new Date(info.sunrise * 1000).toLocaleTimeString(
                                            "en-IN",
                                            {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            }
                                        )
                                        : "--"}
                                </span>
                            </div>
                        </div>

                        {/* Sunset */}
                        <div className={styles.sunRow}>
                            <i className={`bi bi-sunset-fill ${styles.sunIcon}`}></i>

                            <div className={styles.sunText}>
                                <h3>Sunset</h3>

                                <span>
                                    {info.sunset
                                        ? new Date(info.sunset * 1000).toLocaleTimeString(
                                            "en-IN",
                                            {
                                                hour: "2-digit",
                                                minute: "2-digit",
                                            }
                                        )
                                        : "--"}
                                </span>
                            </div>
                        </div>
                    </div>
                </Grid>

                {/* Center Weather */}

                <Grid
                    size={{ xs: 12, md: 3 }}
                    display="flex"
                // justifyContent="center"
                >
                    {info && info.main ? (
                        <div className={styles.weatherCenter}>
                            {/* 1. Sabse pehle sirf Image dikhegi */}
                            <Image
                                src={currentImage}
                                alt="weather"
                                width={180}
                                height={180}
                                className={styles.weatherImage}
                            />

                            {/* 2. Uske niche Weather Type (e.g., Clear, Clouds) dikhega */}
                            <h2 className={styles.weatherName}>{info.main}</h2>
                        </div>
                    ) : (
                        /* Jab tak search nahi kiya, tab tak kuch nahi dikhega */
                        null
                    )}
                </Grid>

                {/* Right Section */}
                <Grid size={{ xs: 12, md: 4 }}>
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <img src="/himidity.png" alt="Humidity" />
                            <span className={styles.statValue}>
                                {info.humidity ?? "--"}%
                            </span>
                            <p className={styles.statLabel}>Humidity</p>
                        </div>

                        <div className={styles.statItem}>
                            <img src="/windspeed.png" alt="Wind" />
                            <span className={styles.statValue}>
                                {info.speed
                                    ? `${(info.speed * 3.6).toFixed(1)} km/h`
                                    : "--"}
                            </span>
                            <p className={styles.statLabel}>Wind Speed</p>
                        </div>

                        <div className={styles.statItem}>
                            <img src="/pressure.png" alt="Pressure" />
                            <span className={styles.statValue}>
                                {info.pressure ?? "--"} hPa
                            </span>
                            <p className={styles.statLabel}>Pressure</p>
                        </div>

                        <div className={styles.statItem}>
                            <img src="/rainchance.png" alt="Rain Chance" />
                            <span className={styles.statValue}>
                                {info.rainChance ?? 0}%
                            </span>
                            <p className={styles.statLabel}>Rain Chance</p>
                        </div>
                    </div>
                </Grid>
            </Grid>
        </div>
    );
}