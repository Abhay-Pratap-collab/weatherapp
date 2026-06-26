"use client";

import { Paper, Typography, Box } from "@mui/material";

export default function HourlyForecast({ hourly = [] }) {
    return (
        <Paper
            elevation={5}
            sx={{
                mt: 2,
                p: 3,
                borderRadius: "25px",
                background: "#F5F5F5",
                width: '100%',
                height: '100%'
            }}
        >
            <Typography
                variant="h5"
                fontWeight="bold"
                align="center"
                mb={3}
            >
                Hourly Forecast
            </Typography>

            <Box
                sx={{
                    display: "flex",
                    gap: 2,
                    padding: '10px',
                    overflowX: "auto",
                    "&::-webkit-scrollbar": {
                        display: "none",
                    },
                }}
            >
                {hourly.map((hour, index) => {
                    const isNight = hour.icon.includes("n");

                    return (
                        <Paper
                            key={index}
                            elevation={3}
                            sx={{
                                minWidth: 105,
                                height: 180,
                                borderRadius: "25px",
                                p: 2,
                                textAlign: "center",
                                flexShrink: 0,
                                background: isNight
                                    ? "linear-gradient(180deg,#8E8CC8,#B5B4E7)"
                                    : "linear-gradient(180deg,#F8B84D,#FFE6B5)",
                            }}
                        >
                            <Typography
                                fontWeight="bold"
                                fontSize={18}
                            >
                                {new Date(hour.time).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                    hour12: false,
                                })}
                            </Typography>

                            <img
                                src={`https://openweathermap.org/img/wn/${hour.icon}@2x.png`}
                                width={55}
                                height={55}
                                alt={hour.description}
                            />

                            <Typography
                                fontWeight="bold"
                                fontSize={22}
                            >
                                {Math.round(hour.temp)}°
                            </Typography>

                            <Typography
                                fontSize={14}
                                color="text.secondary"
                            >
                                {hour.windSpeed} km/h
                            </Typography>
                        </Paper>
                    );
                })}
            </Box>
        </Paper>
    );
}