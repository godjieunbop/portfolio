import { TypewriterWordmark } from "@/components/typewriter-wordmark";

const navigation = [
  { href: "#about", label: "ABOUT", koreanLabel: "소개" },
  { href: "#skills", label: "SKILLS", koreanLabel: "기술" },
  { href: "#projects", label: "PROJECTS", koreanLabel: "프로젝트" },
  { href: "#career", label: "CAREER", koreanLabel: "경력" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner page-width">
        <a className="wordmark" href="#top" aria-label="Jieun's Portfolio.">
          <TypewriterWordmark />
        </a>

        <nav className="site-nav" aria-label="주요 메뉴">
          {navigation.map((item) => (
            <a className="site-nav__link" href={item.href} key={item.href}>
              <span>{item.label}</span>
              <span className="site-nav__korean">{item.koreanLabel}</span>
            </a>
          ))}
        </nav>

        {/* <a className="header-project-link" href="#projects">
          <span>WORK</span>
          <span aria-hidden="true">↘</span>
        </a> */}
      </div>
    </header>
  );
}
