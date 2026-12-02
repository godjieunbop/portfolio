import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { career } from "@/data/career";

export function CareerSection() {
  return (
    <section className="career-section section-shell" id="career" aria-labelledby="career-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            id="career-title"
            number="04"
            eyebrow="CAREER"
            title="안정적인 운영과
            신규 서비스 구축"
            description=""
          />
        </Reveal>

        <div className="career-entry">
          <Reveal className="career-entry__period">
            <span>{career.period}</span>
            <strong>{career.duration}</strong>
            <div className="career-entry__labels">
                <span>{career.team}</span>
                <span>{career.position}</span>
              </div>
          </Reveal>

          <Reveal className="career-entry__content" delay={0.08}>
            <div className="career-entry__heading">
              <div>
                <h3>{career.company}</h3>
              </div>
              
            </div>

            <p className="career-entry__overview">{career.overview}</p>
            <ul className="career-entry__responsibilities">
              {career.responsibilities.map((responsibility) => (
                <li key={responsibility}>{responsibility}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
