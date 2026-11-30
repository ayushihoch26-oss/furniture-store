import { Snackbar, Alert } from "@mui/material";

export default function AuthorityToast({ toast, onClose }) {
  return (
    <Snackbar
      open={Boolean(toast.message)}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
    >
      <Alert severity={toast.severity} variant="filled" onClose={onClose}>
        {toast.message}
      </Alert>
    </Snackbar>
  );
}
