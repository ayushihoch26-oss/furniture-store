import { Box } from "@mui/material";

import Navbar from "../../layout/AdminNavbar";
import Sidebar from "../../layout/AdminSidebar";
import AuthorityTable from "../components/AuthorityTable";
import {
  AuthorityHeader,
  AuthorityStats,
  RolePermissionsCard,
  MemberDialog,
  DeleteMemberDialog,
  AuthorityToast,
} from "../features";
import useAuthority from "../hooks/useAuthority";
import useDarkMode from "../hooks/useDarkMode";
import { PAGE_SIZE, getTheme } from "../constants/authority.constants";
import { useState } from "react";

// Page = layout only. State lives in useAuthority, UI pieces in /features.
export default function AdminAuthority() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const { darkMode, toggleDarkMode } = useDarkMode();
  const theme = getTheme(darkMode);

  const a = useAuthority();

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        bgcolor: theme.page,
        color: theme.text,
        transition: "background-color .25s ease, color .25s ease",
      }}
    >
      <Sidebar
        mobileOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        collapsed={collapsed}
        onToggle={() => setCollapsed((previous) => !previous)}
        darkMode={darkMode}
      />

      <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
        <Navbar
          title="Control Authority"
          onMenuClick={() => setSidebarOpen(true)}
          darkMode={darkMode}
          onThemeToggle={toggleDarkMode}
        />

        <Box
          sx={{
            p: { xs: 2, sm: 3, md: 2 },
            display: "grid",
            gap: 2.5,
          }}
        >
          <AuthorityHeader
            darkMode={darkMode}
            onAdd={a.openAdd}
            onExport={a.exportMembers}
            onDeleteSelected={() => a.openDelete(a.selected)}
            deleteSelectedDisabled={a.deleteSelectedDisabled}
          />

          <AuthorityStats memberStats={a.memberStats} darkMode={darkMode} />

          <AuthorityTable
            members={a.members}
            selected={a.selected}
            setSelected={a.setSelected}
            page={a.page}
            setPage={a.setPage}
            pageSize={PAGE_SIZE}
            total={a.totalMembers}
            totalPages={a.totalPages}
            memberTotal={a.memberStats.total}
            loading={a.loading}
            onQueryChange={a.handleQueryChange}
            onView={a.openView}
            onEdit={a.openEdit}
            onDelete={(item) => a.openDelete([item.id], item.name)}
            darkMode={darkMode}
          />

          <RolePermissionsCard
            permissions={a.permissions}
            changed={a.permissionsChanged}
            onToggle={a.togglePermission}
            onSave={a.savePermissions}
            onReset={a.resetPermissions}
            darkMode={darkMode}
          />
        </Box>
      </Box>

      <MemberDialog
        action={a.action}
        form={a.form}
        permissions={a.permissions}
        saving={a.saving}
        emailTaken={a.emailTaken}
        formInvalid={a.formInvalid}
        onChange={a.updateField}
        onSave={a.saveMember}
        onClose={a.closeAction}
        darkMode={darkMode}
      />

      <DeleteMemberDialog
        open={a.deleteOpen}
        target={a.deleteTarget}
        onCancel={a.closeDelete}
        onConfirm={a.confirmDelete}
        darkMode={darkMode}
      />

      <AuthorityToast toast={a.toast} onClose={a.closeToast} />
    </Box>
  );
}
