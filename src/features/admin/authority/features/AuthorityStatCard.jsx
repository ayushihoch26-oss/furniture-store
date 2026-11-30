import { Box, Typography } from "@mui/material";
import { ArrowUpward, ArrowDownward } from "@mui/icons-material";

import Card from "./Card";
import {
  BROWN,
  GREEN,
  RED,
  getTheme,
} from "../constants/authority.constants";

export default function AuthorityStatCard({
  title,
  value,
  change,
  up,
  darkMode = false,
}) {
  const theme = getTheme(darkMode);
  const changeColor = up === false ? RED : GREEN;

  return (
    <Card
      darkMode={darkMode}
      sx={{
        borderRadius: "12px",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: darkMode
            ? "0 10px 25px rgba(0,0,0,.3)"
            : "0 10px 25px rgba(15,23,42,.15)",
        },
      }}
    >
      <Typography sx={{ fontSize: 16, fontWeight: 700, color: theme.heading }}>
        {title}
      </Typography>

      <Box sx={{ mt: 1.5 }}>
        <Typography
          sx={{
            fontSize: 28,
            fontWeight: 800,
            lineHeight: 1.2,
            color: darkMode ? "#D8B89A" : BROWN,
          }}
        >
          {value}
        </Typography>

        <Typography
          sx={{
            display: "inline-flex",
            alignItems: "center",
            fontSize: 12,
            color: changeColor,
          }}
        >
          {up === true && <ArrowUpward sx={{ fontSize: 14 }} />}
          {up === false && <ArrowDownward sx={{ fontSize: 14 }} />}
          {change}
        </Typography>
      </Box>

      <Typography sx={{ fontSize: 12, color: theme.muted, mt: 1 }}>
        Last 7 days
      </Typography>
    </Card>
  );
}
