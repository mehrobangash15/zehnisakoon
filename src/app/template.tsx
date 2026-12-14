// Re-mounts on every navigation, so each page arrives with a short, gentle fade.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
