"use client";

import { Box, Typography } from "@mui/material";
import CloudOutlinedIcon from "@mui/icons-material/CloudOutlined";

export default function Footer({ darkMode }) {
  return (
    <Box
      sx={{
        mt: 5,
        py: 3,
        textAlign: "center",
        borderTop: darkMode
          ? "1px solid rgba(255,255,255,0.12)"
          : "1px solid #e5e5e5",
        backgroundColor: darkMode ? "#1b1b1b" : "#f4f4f4",
      }}
    >
      <CloudOutlinedIcon
        sx={{
          fontSize: 36,
          color: "#4FC3F7",
          mb: 1,
        }}
      />

      <Typography
        variant="h6"
        fontWeight={600}
      >
        Weather App
      </Typography>

      <Typography
        variant="body2"
        sx={{ mt: 1 }}
        color="text.secondary"
      >
        Made with ❤️ by <strong>Abhay Pratap Singh</strong>
      </Typography>

      <Typography
        variant="caption"
        display="block"
        sx={{ mt: 1 }}
        color="text.secondary"
      >
        Powered by OpenWeather API • © 2026
      </Typography>
    </Box>
  );
}