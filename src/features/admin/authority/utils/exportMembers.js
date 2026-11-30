// Builds a CSV from the given members and downloads it in the browser.
const HEADERS = ["Member ID", "Name", "Email", "Role", "Status", "Last Active"];

export function downloadMembersCsv(members, fileName) {
  const rows = members.map((item) => [
    item.id,
    item.name,
    item.email,
    item.role,
    item.status,
    item.lastActive,
  ]);

  const csv = [HEADERS, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
