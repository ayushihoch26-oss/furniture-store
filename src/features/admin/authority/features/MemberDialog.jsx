import {
  Box,
  Typography,
  Button,
  MenuItem,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import { ROLES } from "../components/AuthorityTable";
import {
  BROWN,
  BROWN_DARK,
  EMAIL_PATTERN,
  getTheme,
} from "../constants/authority.constants";

// Add / View / Edit dialog. `action` is "add" | "view" | "edit" | "".
export default function MemberDialog({
  action,
  form,
  permissions,
  saving,
  emailTaken,
  formInvalid,
  onChange,
  onSave,
  onClose,
  darkMode,
}) {
  const theme = getTheme(darkMode);

  const paperSx = {
    bgcolor: theme.card,
    color: theme.text,
    backgroundImage: "none",
    border: `1px solid ${theme.border}`,
  };

  const fieldSx = {
    "& .MuiInputBase-root": { color: theme.text },
    "& .MuiInputLabel-root": { color: theme.muted },
    "& .MuiOutlinedInput-notchedOutline": { borderColor: theme.border },
    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: BROWN },
    "& .Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: BROWN },
    "& .MuiSvgIcon-root": { color: theme.muted },
  };

  const menuProps = { PaperProps: { sx: paperSx } };

  return (
    <Dialog
      open={Boolean(action)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{ sx: paperSx }}
    >
      <DialogTitle sx={{ color: theme.heading }}>
        {action === "add" && "Add New Member"}
        {action === "view" && "Member Details"}
        {action === "edit" && "Edit Member"}
      </DialogTitle>

      <DialogContent dividers sx={{ borderColor: theme.border }}>
        {form && action === "view" && (
          <Box sx={{ display: "grid", gap: 2 }}>
            {[
              ["Member ID", form.id],
              ["Name", form.name],
              ["Email", form.email],
              ["Role", form.role],
              ["Status", form.status],
              ["Last Active", form.lastActive],
              ["Access", permissions[form.role]?.join(", ") || "-"],
            ].map(([label, value]) => (
              <Box
                key={label}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 2,
                  borderBottom: `1px solid ${theme.border}`,
                  pb: 1.5,
                }}
              >
                <Typography sx={{ color: theme.muted }}>{label}</Typography>
                <Typography
                  fontWeight={600}
                  textAlign="right"
                  fontSize={14}
                  sx={{ color: theme.text }}
                >
                  {value}
                </Typography>
              </Box>
            ))}
          </Box>
        )}

        {form && (action === "add" || action === "edit") && (
          <>
            <TextField
              fullWidth
              label="Member ID"
              margin="normal"
              value={form.id}
              disabled
              sx={fieldSx}
            />

            <TextField
              fullWidth
              label="Full Name"
              margin="normal"
              required
              value={form.name}
              onChange={(event) => onChange("name", event.target.value)}
              sx={fieldSx}
            />

            <TextField
              fullWidth
              label="Email"
              type="email"
              margin="normal"
              required
              value={form.email}
              onChange={(event) => onChange("email", event.target.value)}
              error={
                Boolean(form.email) &&
                (!EMAIL_PATTERN.test(form.email) || emailTaken)
              }
              helperText={
                emailTaken
                  ? "This email is already used"
                  : form.email && !EMAIL_PATTERN.test(form.email)
                    ? "Enter a valid email"
                    : ""
              }
              sx={fieldSx}
            />

            <TextField
              fullWidth
              select
              label="Role"
              margin="normal"
              value={form.role}
              onChange={(event) => onChange("role", event.target.value)}
              sx={fieldSx}
              SelectProps={{ MenuProps: menuProps }}
            >
              {ROLES.map((role) => (
                <MenuItem key={role} value={role}>
                  {role}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              select
              label="Status"
              margin="normal"
              value={form.status}
              onChange={(event) => onChange("status", event.target.value)}
              sx={fieldSx}
              SelectProps={{ MenuProps: menuProps }}
            >
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Inactive">Inactive</MenuItem>
            </TextField>
          </>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} sx={{ color: theme.muted }}>
          {action === "view" ? "Close" : "Cancel"}
        </Button>

        {(action === "add" || action === "edit") && (
          <Button
            variant="contained"
            onClick={onSave}
            disabled={formInvalid || saving}
            sx={{ bgcolor: BROWN, "&:hover": { bgcolor: BROWN_DARK } }}
          >
            {action === "add" ? "Add Member" : "Save Changes"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
