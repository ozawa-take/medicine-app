import Link from "next/link";

const navItems = [
  { href: "/dashboard", label: "ダッシュボード" },
  { href: "/medicines", label: "薬一覧" },
  { href: "/medicines/new", label: "薬登録" },
  { href: "/appointments", label: "通院予定一覧" },
  { href: "/appointments/new", label: "通院予定登録" },
];

export default function Nav() {
  return (
    <nav className="nav">
      <div className="container navInner">
        {navItems.map((item) => (
          <Link key={item.href} href={item.href} className="navLink">
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}