import { profile } from '@/content/profile';

const links = [
  ['#experience', 'Experience'],
  ['#qualifications', 'Qualifications'],
  ['#teaching', 'Teaching'],
  ['#education', 'Education'],
  ['#contact', 'Contact'],
] as const;

export function SiteHeader() {
  return (
    <header className="cornice">
      <div className="page cornice-row">
        <a className="cornice-name" href="#main">
          {profile.name}
        </a>
        <button className="menu-button" type="button" popoverTarget="menu">
          Menu
        </button>
        <nav id="menu" popover="auto" aria-label="Main">
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
