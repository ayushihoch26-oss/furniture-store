import { Box, Typography, Button, Dialog } from "@mui/material";
import { DeleteOutlined } from "@mui/icons-material";

import { RED, getTheme } from "../constants/authority.constants";

export default function DeleteMemberDialog({
  open,
  target,
  onCancel,
  onConfirm,
  darkMode,
}) {
  const theme = getTheme(darkMode);
  const many = target.ids.length > 1;

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          bgcolor: theme.card,
          color: theme.text,
          backgroundImage: "none",
          border: `1px solid ${theme.border}`,
          borderRadius: 3,
          p: 3,
          textAlign: "center",
        },
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          mx: "auto",
          mb: 2,
          borderRadius: "50%",
          bgcolor: darkMode ? "#482B29" : "#FDECEC",
          color: RED,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <DeleteOutlined sx={{ fontSize: 28 }} />
      </Box>

      <Typography sx={{ fontSize: 18, fontWeight: 700, color: theme.heading }}>
        {many ? "Delete members?" : "Delete member?"}
      </Typography>

      <Typography sx={{ fontSize: 14, color: theme.muted, mt: 1 }}>
        {many ? (
          <>
            Are you sure you want to delete <b>{target.ids.length} selected members</b>?
            This action cannot be undone.
          </>
        ) : (
          <>
            Are you sure you want to delete <b>{target.name}</b> ({target.ids[0]})?
            This action cannot be undone.
          </>
        )}
      </Typography>

      <Box sx={{ display: "flex", gap: 1.5, mt: 3 }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={onCancel}
          sx={{
            height: 42,
            color: theme.text,
            borderColor: theme.border,
            textTransform: "none",
          }}
        >
          Cancel
        </Button>

        <Button
          fullWidth
          variant="contained"
          disableElevation
          onClick={onConfirm}
          sx={{
            height: 42,
            bgcolor: RED,
            textTransform: "none",
            "&:hover": { bgcolor: "#C93C41" },
          }}
        >
          Delete
        </Button>
      </Box>
    </Dialog>
  );
}
