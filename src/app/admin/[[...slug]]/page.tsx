import { AdminClient } from "./client";

export function generateStaticParams() {
  return [{ slug: [] }];
}

/** Every /admin/... address serves the same browser-side admin app. */
export default function AdminPage() {
  return <AdminClient />;
}
