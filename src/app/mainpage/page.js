
"use client"
import Header from "../component/header"
import Time from "../component/Time"
import CurrentDetails from "../component/CurrentDetails"
import { Grid } from "@mui/material"
import FiveDayForecast from "../component/FiveDayForecast"
import { useState } from "react"
import Footer from "../component/Footer"
import HourlyForecast from "../component/HourlyForecast";
export default function Mainpage() {
    const [weatherInfo, setWeatherInfo] = useState({})
    const [darkMode, setDarkMode] = useState(false);


    let updateInfo = (newinfo) => {
        // console.log("Parent received:", newinfo);
        setWeatherInfo(newinfo)
    }

    return (<div style={{
        background: darkMode ? "#121212" : "#F5F5F5",
        // color: darkMode ? "#fff" : "#000",
        minHeight: "100vh",
        padding: "20px",
    }}>
        <Header updateInfo={updateInfo} darkMode={darkMode} setDarkMode={setDarkMode} />
        <Grid container spacing={2}>
            <Grid size={3}>
                <Time darkMode={darkMode} />

            </Grid>
            <Grid size={9}>
                <CurrentDetails info={weatherInfo} darkMode={darkMode} />

            </Grid>
            <Grid size={5}>

                <FiveDayForecast daily={weatherInfo.dailyForecast} darkMode={darkMode} />
            </Grid>
            <Grid size={7}>
                <HourlyForecast hourly={weatherInfo.hourlyForecast} darkMode={darkMode} />

            </Grid>

        </Grid>
        <Footer/>

    </div>)
}
