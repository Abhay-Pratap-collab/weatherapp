"use client";

import { Paper, Typography, Box } from "@mui/material";
import Image from "next/image";

export default function FiveDayForecast({ daily = [] }) {
    return (
        <Paper
            elevation={5}
            sx={{
                width: "100%",
                borderRadius: "25px",
                p: 3,
                mt: 2,
                background: "#F5F5F5",
            }}
        >
            <Typography
                variant="h5"
                fontWeight="bold"
                sx={{ mb: 2 }}
            >
                5 Days Forecast:
            </Typography>

            {daily.map((day, index) => (
                <Box
                    key={index}
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        py: 1.5,
                        borderBottom:
                            index !== daily.length - 1
                                ? "1px solid #ddd"
                                : "none",
                    }}
                >
                    {/* Weather Icon */}
                    <img
                        src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                        alt={day.description}
                        width={55}
                        height={55}
                    />

                    {/* Temperature */}
                    <Typography
                        sx={{
                            fontWeight: 700,
                            fontSize: "24px",
                            width: "90px",
                            textAlign: "center",
                        }}
                    >
                        {Math.round(day.temp)}°C
                    </Typography>

                    {/* Day & Date */}
                    <Typography
                        sx={{
                            fontWeight: 600,
                            fontSize: "18px",
                            flex: 1,
                            textAlign: "right",
                        }}
                    >
                        {new Date(day.date).toLocaleDateString("en-US", {
                            weekday: "long",
                            day: "numeric",
                            month: "short",
                        })}
                    </Typography>
                </Box>
            ))}
        </Paper>
    );
}