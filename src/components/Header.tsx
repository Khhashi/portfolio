import "./Header.css";

const links = [
  { href: "#prosjekter", label: "Prosjekter" },
  { href: "#om", label: "Om meg" },
  { href: "#kontakt", label: "Kontakt" },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Til toppen">
          kh<b>.</b>
        </a>
        <nav aria-label="Hovedmeny">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
