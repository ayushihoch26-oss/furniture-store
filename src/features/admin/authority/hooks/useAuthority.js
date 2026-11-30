import { useState, useEffect, useCallback, useRef } from "react";

import authorityService, {
  getErrorMessage,
} from "../services/authority.service";
import {
  PAGE_SIZE,
  EMPTY_FORM,
  EMAIL_PATTERN,
  INITIAL_PERMISSIONS,
  clonePermissions,
} from "../constants/authority.constants";
import { downloadMembersCsv } from "../utils/exportMembers";

// All state and actions of the Control Authority page.
// The page / feature components only render what this hook returns.
export default function useAuthority() {
  const [members, setMembers] = useState([]);
  const [selected, setSelected] = useState([]);
  const [page, setPage] = useState(1);
  const [saving, setSaving] = useState(false);

  // Server-side list state
  const [query, setQuery] = useState({
    search: "",
    status: "",
    role: "",
    sortOrder: "desc",
  });
  const [totalPages, setTotalPages] = useState(0);
  const [totalMembers, setTotalMembers] = useState(0);
  const [memberStats, setMemberStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
  });
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);

  // Permissions
  const [permissions, setPermissions] = useState(
    clonePermissions(INITIAL_PERMISSIONS),
  );
  // Last permissions saved in the database (used by "Reset")
  const [savedPermissions, setSavedPermissions] = useState(
    clonePermissions(INITIAL_PERMISSIONS),
  );
  const [permissionsChanged, setPermissionsChanged] = useState(false);

  // Add / view / edit dialog
  const [action, setAction] = useState("");
  const [form, setForm] = useState(null);

  // Delete dialog
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState({ ids: [], name: "" });

  // Toast
  const [toast, setToast] = useState({ message: "", severity: "success" });

  const showToast = useCallback((message, severity = "success") => {
    setToast({ message, severity });
  }, []);

  const closeToast = () => setToast((previous) => ({ ...previous, message: "" }));

  // ---------- Load data from the backend ----------
  const loadMembers = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);

    try {
      const result = await authorityService.getMembers({
        ...query,
        page,
        limit: PAGE_SIZE,
      });

      // ignore answers of older requests
      if (id !== requestId.current) return;

      setMembers(result.members);
      setTotalMembers(result.total);
      setTotalPages(result.totalPages);
      setMemberStats(result.stats);

      // e.g. the last row of the last page was deleted
      if (result.totalPages > 0 && page > result.totalPages) {
        setPage(result.totalPages);
      }
    } catch (err) {
      if (id !== requestId.current) return;
      showToast(getErrorMessage(err, "Could not load members"), "error");
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [query, page, showToast]);

  // Called by the table when search / tab / role filter / sort change
  const handleQueryChange = useCallback((next) => {
    setQuery((previous) =>
      JSON.stringify(previous) === JSON.stringify(next) ? previous : next,
    );
    setPage(1);
  }, []);

  const loadPermissions = useCallback(async () => {
    try {
      const data = await authorityService.getPermissions();
      setPermissions(clonePermissions(data));
      setSavedPermissions(clonePermissions(data));
      setPermissionsChanged(false);
    } catch (err) {
      showToast(getErrorMessage(err, "Could not load permissions"), "error");
    }
  }, [showToast]);

  // Reload the list whenever the page or the filters change
  useEffect(() => {
    loadMembers();
  }, [loadMembers]);

  useEffect(() => {
    loadPermissions();
  }, [loadPermissions]);

  // ---------- Add / View / Edit ----------
  const openAdd = () => {
    setForm({
      ...EMPTY_FORM,
      id: "Auto generated",
      lastActive: new Date().toLocaleDateString("en-GB").replaceAll("/", "-"),
    });
    setAction("add");
  };

  const openView = (item) => {
    setForm({ ...item });
    setAction("view");
  };

  const openEdit = (item) => {
    setForm({ ...item });
    setAction("edit");
  };

  const closeAction = () => setAction("");

  const updateField = (field, value) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const emailTaken = members.some(
    (item) =>
      item.email.toLowerCase() === (form?.email || "").trim().toLowerCase() &&
      item.id !== form?.id,
  );

  const formInvalid =
    !form?.name?.trim() || !EMAIL_PATTERN.test(form?.email || "") || emailTaken;

  const saveMember = async () => {
    if (formInvalid || saving) return;

    const member = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    };

    setSaving(true);

    try {
      if (action === "add") {
        await authorityService.createMember(member);
        setPage(1);
        showToast("Member added");
      } else {
        await authorityService.updateMember(member.id, member);
        showToast("Member updated");
      }

      await loadMembers();
      await loadPermissions(); // a role change can change the member's access
      closeAction();
    } catch (err) {
      showToast(getErrorMessage(err, "Could not save member"), "error");
    } finally {
      setSaving(false);
    }
  };

  // ---------- Delete ----------
  const openDelete = (ids, name = "") => {
    if (!ids.length) return;

    const includesSuperAdmin = members.some(
      (item) => ids.includes(item.id) && item.role === "Super Admin",
    );

    if (includesSuperAdmin) {
      showToast("Super Admin cannot be deleted", "warning");
      return;
    }

    setDeleteTarget({ ids, name });
    setDeleteOpen(true);
  };

  const closeDelete = () => setDeleteOpen(false);

  const confirmDelete = async () => {
    const { ids } = deleteTarget;

    try {
      await authorityService.removeMembers(ids);

      setSelected((previous) => previous.filter((id) => !ids.includes(id)));
      setPage(1);
      setDeleteOpen(false);
      showToast(ids.length > 1 ? "Members deleted" : "Member deleted");

      await loadMembers();
    } catch (err) {
      setDeleteOpen(false);
      showToast(getErrorMessage(err, "Could not delete"), "error");
    }
  };

  // True when "Delete Selected" must stay disabled
  const deleteSelectedDisabled =
    selected.length === 0 ||
    selected.some((id) =>
      members.some((item) => item.id === id && item.role === "Super Admin"),
    );

  // ---------- Permissions ----------
  const togglePermission = (role, module) => {
    if (role === "Super Admin") return;

    setPermissions((previous) => ({
      ...previous,
      [role]: previous[role].includes(module)
        ? previous[role].filter((item) => item !== module)
        : [...previous[role], module],
    }));

    setPermissionsChanged(true);
  };

  const savePermissions = async () => {
    try {
      const data = await authorityService.savePermissions(permissions);

      setPermissions(clonePermissions(data));
      setSavedPermissions(clonePermissions(data));
      setPermissionsChanged(false);
      showToast("Permissions saved");
    } catch (err) {
      showToast(getErrorMessage(err, "Could not save permissions"), "error");
    }
  };

  const resetPermissions = () => {
    setPermissions(clonePermissions(savedPermissions));
    setPermissionsChanged(false);
  };

  // ---------- Export CSV ----------
  const exportMembers = async () => {
    let data;

    try {
      // Selected members can be on other pages, so load from the server
      const all = await authorityService.getAllMembers(
        selected.length ? {} : query,
      );
      data = selected.length
        ? all.filter((item) => selected.includes(item.id))
        : all;
    } catch (err) {
      showToast(getErrorMessage(err, "Could not export members"), "error");
      return;
    }

    if (!data.length) {
      showToast("No members to export", "warning");
      return;
    }

    downloadMembersCsv(
      data,
      selected.length ? "selected-members.csv" : "all-members.csv",
    );
  };

  return {
    // list
    members,
    selected,
    setSelected,
    page,
    setPage,
    loading,
    totalMembers,
    totalPages,
    memberStats,
    handleQueryChange,
    // permissions
    permissions,
    permissionsChanged,
    togglePermission,
    savePermissions,
    resetPermissions,
    // add / view / edit
    action,
    form,
    saving,
    emailTaken,
    formInvalid,
    openAdd,
    openView,
    openEdit,
    closeAction,
    updateField,
    saveMember,
    // delete
    deleteOpen,
    deleteTarget,
    deleteSelectedDisabled,
    openDelete,
    closeDelete,
    confirmDelete,
    // export
    exportMembers,
    // toast
    toast,
    closeToast,
  };
}
