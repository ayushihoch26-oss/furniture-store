import { useState } from "react";
import { Box, Typography, Button, Menu, MenuItem } from "@mui/material";
import {
  MoreVert,
  DownloadOutlined,
  DeleteOutlineOutlined,
} from "@mui/icons-material";
import AddCircleOutlinedIcon from "@mui/icons-material/AddCircleOutlined";

import {
  BROWN,
  BROWN_DARK,
  getTheme,
} from "../constants/authority.constants";

// Page title + "Add Member" and "More Action" buttons
export default function AuthorityHeader({
  darkMode,
  onAdd,
  onExport,
  onDeleteSelected,
  deleteSelectedDisabled,
}) {
  const theme = getTheme(darkMode);
  const [moreAnchor, setMoreAnchor] = useState(null);

  const closeMenu = () => setMoreAnchor(null);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.5,
      }}
    >
      <Typography sx={{ fontSize: 22, fontWeight: 700, color: theme.heading }}>
        Control Authority
      </Typography>

      <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
        <Button
          variant="contained"
          disableElevation
          startIcon={<AddCircleOutlinedIcon />}
          onClick={onAdd}
          sx={{
            height: 40,
            px: 2.5,
            bgcolor: BROWN,
            textTransform: "none",
            "&:hover": { bgcolor: BROWN_DARK },
          }}
        >
          Add Member
        </Button>

        <Button
          variant="outlined"
          endIcon={<MoreVert />}
          onClick={(event) => setMoreAnchor(event.currentTarget)}
          sx={{
            height: 40,
            px: 2.5,
            bgcolor: theme.card,
            color: theme.text,
            borderColor: theme.border,
            textTransform: "none",
            "&:hover": { borderColor: BROWN, bgcolor: theme.soft },
          }}
        >
          More Action
        </Button>

        <Menu
          anchorEl={moreAnchor}
          open={Boolean(moreAnchor)}
          onClose={closeMenu}
          PaperProps={{
            sx: {
              bgcolor: theme.card,
              color: theme.text,
              backgroundImage: "none",
              border: `1px solid ${theme.border}`,
              minWidth: 190,
            },
          }}
        >
          <MenuItem
            onClick={() => {
              closeMenu();
              onExport();
            }}
          >
            <DownloadOutlined sx={{ mr: 1.5, fontSize: 20 }} />
            Export Members
          </MenuItem>

          <MenuItem
            disabled={deleteSelectedDisabled}
            onClick={() => {
              closeMenu();
              onDeleteSelected();
            }}
          >
            <DeleteOutlineOutlined sx={{ mr: 1.5, fontSize: 20 }} />
            Delete Selected
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}
