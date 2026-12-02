import Image from "next/image";
import { CareerSection } from "@/components/career-section";
import { HeroTypewriterTitle } from "@/components/hero-typewriter-title";
import { BackToTop } from "@/components/back-to-top";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionNavigation } from "@/components/section-navigation";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { SkillStack } from "@/components/skill-stack";
import { projects, skillGroups } from "@/data/portfolio";
import { aboutIntroduction, profileItems, workingPrinciples } from "@/data/profile";
import flower from "@/image/flower.png";

export default function Home() {
  return (
    <>
     
      <SiteHeader />

      <main id="main-content">
        <section className="hero page-width" id="top" aria-labelledby="hero-title">
          <Reveal className="hero__eyebrow-row">
            <p aria-label="Web developer, portfolio" className="eyebrow hero__eyebrow">
              <span className="eyebrow__dot" aria-hidden="true" />
              WEB DEVELOPER<span aria-hidden="true" className="eyebrow__slash">__</span>PORTFOLIO
            </p>
          </Reveal>

          <div className="hero__visual">
            <Reveal className="hero-aside" delay={0.14}>
              <Image
                className="hero-aside__image"
                src={flower}
                alt="미모지"
                priority
              />
            </Reveal>

            <Reveal className="hero__headline" delay={0.06}>
              <HeroTypewriterTitle />
            </Reveal>
          </div>

          <Reveal className="hero__copy" delay={0.1}>
            <p className="hero__statement">
              안녕하세요<span>.</span>
              <br />
              레거시와 신규 개발을 잇는 개발자
              <br />
              장지은입니다<span>.</span>
            </p>
            <p className="hero__description">
              ASP/ASP.NET 기반 서비스 운영·개선부터 React·TypeScript·Node.js 기반 신규 구축까지 경험했습니다.<br />
              DB 설계, 프론트엔드·백엔드 구현, 외부 API 연동을 거쳐 데이터 흐름을 살피고 운영 환경에 맞는 해결책을 구현합니다.
            </p>
            <a className="header-project-link hero__link" href="#projects">
              <span>프로젝트 바로가기</span>
              <span aria-hidden="true">↘</span>
            </a>
          </Reveal>
        </section>

        <section className="about-section section-shell" id="about" aria-labelledby="about-title">
          <div className="page-width">
            <Reveal>
              <SectionHeading
                id="about-title"
                number="01"
                eyebrow="PROFILE"
                title="ABOUT ME"
              />
            </Reveal>

            <div className="about-profile">
              <Reveal className="about-profile__identity">
                <dl>
                  {profileItems.filter((item) => item.emphasis).map((item) => (
                    <div className="about-profile__identity-item" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>

              <dl className="about-profile__details" aria-label="개인 정보">
                {profileItems.filter((item) => !item.emphasis).map((item, index) => (
                  <Reveal className={`about-profile__detail about-profile__detail--${item.label.toLowerCase()}`} delay={index * 0.08} key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </Reveal>
                ))}
              </dl>
            </div>

            <div className="about-method">
              <Reveal className="about-method__intro">
                <p className="about-method__eyebrow">HOW WORK ?</p>
                <h3>{aboutIntroduction.lead}</h3>
                <p>{aboutIntroduction.body}</p>
              </Reveal>

              <div className="about-method__principles">
                {workingPrinciples.map((principle, index) => (
                  <Reveal className="about-principle" delay={index * 0.1} key={principle.number}>
                    <p className="about-principle__label">
                      <span>{principle.number}</span> {principle.label}
                    </p>
                    <h4>{principle.title}</h4>
                    <p>{principle.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section section-shell" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <Reveal>
              <SectionHeading
                id="skills-title"
                number="02"
                eyebrow="SKILLS"
                title="SKILL STACK"
                description=""
              />
            </Reveal>

            <SkillStack groups={skillGroups} />
          </div>
        </section>

        <section className="projects-section section-shell" id="projects" aria-labelledby="projects-title">
          <div className="page-width">
            <Reveal>
              <SectionHeading
                id="projects-title"
                number="03"
                eyebrow="PROJECTS"
                title="실무로 쌓은
                프로젝트 경험"
                description="서비스 리뉴얼, 메시징 플랫폼 확장, API 통합, 업무 프로세스 개선과 레거시 운영까지."
              />
            </Reveal>

            <div className="project-grid">
              {projects.map((project, index) => (
                <Reveal className="project-grid__item" delay={index * 0.1} key={project.number}>
                  <ProjectCard project={project} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <CareerSection />
      </main>

      <footer className="site-footer">
        <div className="page-width site-footer__inner">
          <span>Jieun&apos;s PORTFOLIO to be updated..</span>
        </div>
      </footer>
      <SectionNavigation />
      <BackToTop />
    </>
  );
}
