import { profile } from "@/data/profile";

const navItems = [
  { href: "#system", label: "能力系统" },
  { href: "#impact", label: "代表影响" },
  { href: "#perspective", label: "AI 观点" },
  { href: "#contact", label: "联系" }
];

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="返回首页">
        <span className="brand-mark">AI</span>
        <span>
          <strong>{profile.name}</strong>
          <small>{profile.roleEn}</small>
        </span>
      </a>
      <nav className="nav" aria-label="页面导航">
        {navItems.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
