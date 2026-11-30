import { Box } from "@mui/material";

import AuthorityStatCard from "./AuthorityStatCard";
import { ROLES } from "../components/AuthorityTable";

export default function AuthorityStats({ memberStats, darkMode }) {
  const stats = [
    { title: "Total Members", value: String(memberStats.total), change: "14.4%", up: true },
    { title: "Active Members", value: String(memberStats.active), change: "20%", up: true },
    { title: "Inactive Members", value: String(memberStats.inactive), change: "5%", up: false },
    { title: "Total Roles", value: String(ROLES.length), change: "0%" },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          lg: "repeat(4, minmax(0, 1fr))",
        },
      }}
    >
      {stats.map((stat) => (
        <AuthorityStatCard key={stat.title} {...stat} darkMode={darkMode} />
      ))}
    </Box>
  );
}
