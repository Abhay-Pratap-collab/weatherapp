
"use client"
import Header from "../component/header"
import Time from "../component/Time"
import CurrentDetails from "../component/CurrentDetails"
import { Grid } from "@mui/material"
import FiveDayForecast from "../component/FiveDayForecast"
import { useState } from "react"
import HourlyForecast from "../component/HourlyForecast";
export default function Mainpage() {
    const [weatherInfo, setWeatherInfo] = useState({})


    let updateInfo = (newinfo) => {
        // console.log("Parent received:", newinfo);
        setWeatherInfo(newinfo)
    }

    return (<div style={{ background: '#F5F5F5', padding: '20px' }}>
        <Header updateInfo={updateInfo} />
        <Grid container spacing={2}>
            <Grid size={3}>
                <Time />

            </Grid>
            <Grid size={9}>
                <CurrentDetails info={weatherInfo} />

            </Grid>
            <Grid size={5}>

                <FiveDayForecast daily={weatherInfo.dailyForecast} />
            </Grid>
            <Grid size={7}>
                <HourlyForecast hourly={weatherInfo.hourlyForecast} />

            </Grid>

        </Grid>

    </div>)
}
