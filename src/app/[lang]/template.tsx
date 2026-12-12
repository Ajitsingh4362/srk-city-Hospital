/** Re-mounts on every navigation, so each page fades softly into view. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
