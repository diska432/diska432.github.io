import { Icon } from "./Icon";

const links = [
  { id: "02", href: "#experience", label: "Experience" },
  { id: "03", href: "#projects", label: "Projects" },
  { id: "05", href: "#connect", label: "Contact" },
];

export function TopNav() {
  return (
    <header className="topnav">
      <a className="brand" href="#intro">
        Iskander Dauletov
      </a>
      <nav aria-label="Sections">
        {links.map((link) => (
          <a key={link.id} href={link.href} data-sheet-link={link.id}>
            {link.label}
          </a>
        ))}
        <button
          className="theme-toggle"
          type="button"
          data-theme-toggle=""
          aria-pressed="false"
          aria-label="Switch to dark theme"
        >
          <span className="when-light">
            <Icon name="moon" />
          </span>
          <span className="when-dark">
            <Icon name="sun" />
          </span>
        </button>
      </nav>
    </header>
  );
}
