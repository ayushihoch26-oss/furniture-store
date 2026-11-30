import { Box, Typography, Button, Checkbox } from "@mui/material";
import { LockOutlined } from "@mui/icons-material";

import Card from "./Card";
import { ROLES } from "../components/AuthorityTable";
import {
  BROWN,
  BROWN_DARK,
  MODULES,
  getTheme,
} from "../constants/authority.constants";

export default function RolePermissionsCard({
  permissions,
  changed,
  onToggle,
  onSave,
  onReset,
  darkMode,
}) {
  const theme = getTheme(darkMode);
  const columns = `minmax(180px, 2fr) repeat(${ROLES.length}, 1fr)`;

  return (
    <Card darkMode={darkMode}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1.5,
          mb: 2.5,
        }}
      >
        <Box>
          <Typography sx={{ fontSize: 18, fontWeight: 700, color: theme.heading }}>
            Role Permissions
          </Typography>
          <Typography sx={{ fontSize: 13, color: theme.muted }}>
            Choose which pages each role can open.
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="outlined"
            disabled={!changed}
            onClick={onReset}
            sx={{
              height: 36,
              color: theme.text,
              borderColor: theme.border,
              textTransform: "none",
            }}
          >
            Reset
          </Button>

          <Button
            variant="contained"
            disableElevation
            disabled={!changed}
            onClick={onSave}
            sx={{
              height: 36,
              bgcolor: BROWN,
              textTransform: "none",
              "&:hover": { bgcolor: BROWN_DARK },
            }}
          >
            Save Permissions
          </Button>
        </Box>
      </Box>

      <Box sx={{ overflowX: "auto" }}>
        <Box sx={{ minWidth: 620 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: columns,
              gap: 1,
              alignItems: "center",
              p: 1.5,
              bgcolor: theme.header,
              borderRadius: 2,
              fontSize: 13,
              fontWeight: 600,
              color: theme.heading,
            }}
          >
            <span>Page</span>
            {ROLES.map((role) => (
              <Box key={role} sx={{ textAlign: "center" }}>
                {role}
              </Box>
            ))}
          </Box>

          {MODULES.map((module) => (
            <Box
              key={module}
              sx={{
                display: "grid",
                gridTemplateColumns: columns,
                gap: 1,
                alignItems: "center",
                px: 1.5,
                py: 0.5,
                fontSize: 13,
                color: theme.text,
                borderBottom: `1px solid ${theme.border}`,
              }}
            >
              <span>{module}</span>

              {ROLES.map((role) => (
                <Box key={role} sx={{ textAlign: "center" }}>
                  <Checkbox
                    size="small"
                    checked={(permissions[role] || []).includes(module)}
                    disabled={role === "Super Admin"}
                    onChange={() => onToggle(role, module)}
                    sx={{ color: theme.muted, "&.Mui-checked": { color: BROWN } }}
                  />
                </Box>
              ))}
            </Box>
          ))}
        </Box>
      </Box>

      <Typography
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0.75,
          fontSize: 12,
          color: theme.muted,
          mt: 2,
        }}
      >
        <LockOutlined sx={{ fontSize: 16 }} />
        Super Admin always has access to every page and cannot be changed.
      </Typography>
    </Card>
  );
}
