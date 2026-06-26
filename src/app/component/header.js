"use client";

import { styled } from "@mui/material/styles";
import Switch from "@mui/material/Switch";
import { useState } from "react";

import styles from "./header.module.css"
import { Grid, Box, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import InputAdornment from "@mui/material/InputAdornment";
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import { Info } from "@mui/icons-material";

const FigmaSwitch = styled(Switch)({
    width: 58,
    height: 30,
    padding: 0,
    "& .MuiSwitch-switchBase": {
        padding: 2,

        "&.Mui-checked": {
            transform: "translateX(28px)",

            "& + .MuiSwitch-track": {
                backgroundColor: "#BDBDBD",
            },
        },
    },

    "& .MuiSwitch-thumb": {
        backgroundColor: "#000",
        width: 26,
        height: 26,
    },

    "& .MuiSwitch-track": {
        borderRadius: 15,
        backgroundColor: "#BDBDBD",
        opacity: 1,
    },
});

export default function Header({ updateInfo }) {

    const [darkMode, setDarkMode] = useState(false);
    let [city, setCity] = useState('')
    const [displayLocation, setDisplayLocation] = useState('Current location');
    let [error, setError] = useState(false)

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "0154606d239086118ead61bbbc102a8a"

    let getWeatherInfo = async () => {
        try {

            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`)
            let jsonResponse = await response.json();
            const { lat, lon } = jsonResponse.coord;


            // 5-Day / 3-Hour Forecast
            let forecastResponse = await fetch(
                `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
            );

            let forecastData = await forecastResponse.json();

            console.log("Forecast:", forecastData);


            const hourlyForecast = forecastData.list.slice(0, 8).map((item) => ({
                time: item.dt_txt,
                temp: item.main.temp,
                tempMin: item.main.temp_min,
                tempMax: item.main.temp_max,
                humidity: item.main.humidity,
                icon: item.weather[0].icon,
                description: item.weather[0].description,
                rainChance: item.pop * 100,
                windSpeed: item.wind.speed,
            }));

            // ===========================
            // 5-Day Forecast
            // ===========================
            const dailyForecast = forecastData.list
                .filter((item) => item.dt_txt.includes("12:00:00"))
                .map((item) => ({
                    date: item.dt_txt,
                    temp: item.main.temp,
                    min: item.main.temp_min,
                    max: item.main.temp_max,
                    humidity: item.main.humidity,
                    icon: item.weather[0].icon,
                    description: item.weather[0].description,
                    rainChance: item.pop * 100,
                    windSpeed: item.wind.speed,
                }));


            console.log(jsonResponse);
            let result = {
                city: city,
                temp: jsonResponse.main.temp,
                tempMin: jsonResponse.main.temp_min,
                tempMax: jsonResponse.main.temp_max,
                humidity: jsonResponse.main.humidity,
                feelsLike: jsonResponse.main.feels_like,
                sunrise: jsonResponse.sys.sunrise,
                sunset: jsonResponse.sys.sunset,
                weather: jsonResponse.weather[0].description,
                iconCode: jsonResponse.weather[0].icon,
                main: jsonResponse.weather[0].main,
                pressure: jsonResponse.main.pressure,
                speed: jsonResponse.wind.speed,
                // new data
                rainChance: forecastData.list[0].pop * 100,
                // New Data
                hourlyForecast,
                dailyForecast,





            };
            console.log(result);
            return result
        }
        catch (err) {
            throw err;
        }
    }
    const handleSubmit = async () => {
        if (!city.trim()) return;
        try {
            let newinfo = await getWeatherInfo();
            if (newinfo) {
                updateInfo(newinfo);

                // Set the green box value to the verified city name from the API response
                setDisplayLocation(newinfo.city);

                // setCity(''); // Optional: Clear the search bar input field
            }
        } catch (error) {
            alert("Could not fetch data for that city. Please try again.");
        }
    };

    return (
        <div style={{ padding: '10px' }}>
            <Grid container spacing={4}>
                <Grid size={3}>
                    <div style={{ display: 'flex', padding: '10px', flexDirection: "column" }}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                            }}
                        >

                            <FigmaSwitch
                                checked={darkMode}
                                onChange={() => setDarkMode(!darkMode)}
                            />
                        </div>
                        <div>
                            <span style={{
                                fontSize: "12px",
                                fontWeight: 600,
                                textAlign: "center",
                            }} >{darkMode ? "Dark Mode" : "Light Mode"}
                            </span>
                        </div>
                    </div>
                </Grid>
                <Grid size={5}>
                    <Box >

                        <TextField fullWidth
                            value={city}
                            placeholder="Search for your preferred city..."
                            onChange={(e) => setCity(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    handleSubmit()
                                }
                            }}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "50px",
                                    backgroundColor: "#D9D9D9",

                                    "& fieldset": {
                                        border: "none",
                                    },
                                },
                            }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="last" >
                                            <SearchIcon />

                                        </InputAdornment>
                                    ),
                                },
                            }}

                        />
                    </Box>

                </Grid>
                <Grid size={3}>
                    <Box >

                        <TextField fullWidth
                            // placeholder="Current location"
                            value={city && city ? city : "Current location"}

                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: "50px",
                                    backgroundColor: "#1b9c37",
                                    color: "white",
                                    opacity: 1, // important

                                    "& fieldset": {
                                        border: "none",
                                    },
                                },
                            }}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <AddLocationAltIcon />

                                        </InputAdornment>
                                    ),
                                },
                            }}

                        />
                    </Box>

                </Grid>
            </Grid>
        </div>
    );
}
