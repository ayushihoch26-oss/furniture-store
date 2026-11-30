import { Box } from "@mui/material";
import { getTheme } from "../constants/authority.constants";

export default function Card({ children, sx, darkMode = false }) {
  const theme = getTheme(darkMode);

  return (
    <Box
      sx={{
        bgcolor: theme.card,
        color: theme.text,
        border: `1px solid ${theme.border}`,
        borderRadius: "10px",
        p: 2.5,
        minWidth: 0,
        boxShadow: darkMode
          ? "0 2px 8px rgba(0,0,0,.25)"
          : "0 1px 4px rgba(0,0,0,.06)",
        transition: "background-color .25s ease",
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
