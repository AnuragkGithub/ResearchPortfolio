import Link from "next/link";
import { useRouter } from "next/router";

const links = [
  { id: "home", label: "Overview", href: "/#home", icon: "⌂" },
  { id: "projects", label: "Research", href: "/#projects", icon: "◈" },
  { id: "experience", label: "Experience", href: "/#experience", icon: "▤" },
  { id: "tech", label: "Methods", href: "/#tech", icon: "⌘" },
  { id: "cv", label: "CV / Resume", href: "/cv", icon: "▥" },
  { id: "subjects-taught", label: "Teaching", href: "/subjects-taught", icon: "⌑" },
  { id: "notes", label: "Notes", href: "/notes", icon: "▧" },
  { id: "exploration", label: "Exploration", href: "/exploration", icon: "↗" },
  { id: "contact", label: "Contact", href: "/#contact", icon: "✉" },
];

export default function AcademicRail() {
  const { asPath, pathname } = useRouter();
  const hash = asPath.split("#")[1];
  const activeId = pathname === "/" ? hash || "home" : pathname.slice(1);
  const mobileLinks = [links[0], links[1], links[4], links[5]];
  const moreLinks = links.filter((link) => !mobileLinks.includes(link));

  const renderLink = (link, compact = false) => (
    <Link
      key={link.id}
      className={`academicRailLink ${activeId === link.id ? "active" : ""} ${compact ? "compact" : ""}`}
      href={link.href}
      aria-current={activeId === link.id ? "page" : undefined}
      title={compact ? link.label : undefined}
    >
      <span className="academicRailIcon" aria-hidden="true">{link.icon}</span>
      <span className="academicRailLabel">{link.label}</span>
    </Link>
  );

  return (
    <>
      <aside className="academicRail" aria-label="Portfolio sections">
        <Link className="academicRailBrand" href="/#home" aria-label="Anurag Karmakar, overview">
          <img className="brandPortrait" src="/Formal%20Indian%20Business%20Portrait%20copy.png" alt="" />
        </Link>
        <nav>{links.map((link) => renderLink(link))}</nav>
        <a className="academicRailProfile" href="https://scholar.google.com/citations?user=XKO3qUEAAAAJ&hl=en" target="_blank" rel="noreferrer" aria-label="Google Scholar profile" title="Google Scholar profile">
          <span aria-hidden="true">◎</span>
        </a>
      </aside>

      <nav className="mobileAcademicNav" aria-label="Portfolio navigation">
        {mobileLinks.map((link) => renderLink(link, true))}
        <details className="mobileAcademicMore">
          <summary aria-label="More portfolio sections">
            <span className="academicRailIcon" aria-hidden="true">•••</span>
            <span className="academicRailLabel">More</span>
          </summary>
          <div className="mobileAcademicMenu">
            {moreLinks.map((link) => renderLink(link, true))}
          </div>
        </details>
      </nav>
    </>
  );
}
