import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 {profile.name}</span>
      <span>Built with Next.js · Designed for GitHub Pages</span>
    </footer>
  );
}
