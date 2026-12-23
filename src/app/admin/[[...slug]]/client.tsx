"use client";

import dynamic from "next/dynamic";

// Start downloading the panel as soon as this file runs, not after React has started
if (typeof window !== "undefined") import("@/admin/AdminApp").catch(() => {});

// The admin panel is a browser-only app (Supabase login in localStorage,
// react-router inside), so it is not prerendered.
const AdminApp = dynamic(() => import("@/admin/AdminApp"), {
  ssr: false,
  loading: () => <div style={{ padding: 48, textAlign: "center", color: "#4b5563" }}>Loading…</div>,
});

export function AdminClient() {
  return <AdminApp />;
}
