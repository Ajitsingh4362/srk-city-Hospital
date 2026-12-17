"use client";

import dynamic from "next/dynamic";

const PortalApp = dynamic(() => import("@/admin/portal/PortalApp"), {
  ssr: false,
  loading: () => <div style={{ padding: 48, textAlign: "center", color: "#4b5563" }}>Loading…</div>,
});

export function PortalClient() {
  return <PortalApp />;
}
