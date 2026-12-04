import type { Metadata } from "next";
import { Reveal } from "../anim";
import {
  EXPERIENCE,
  SERVICE,
  INVOLVEMENT,
  PageHero,
  Section,
  ExperienceCard,
} from "../content";

export const metadata: Metadata = {
  title: "Experience · Acacia Faucett",
};

export default function ExperiencePage() {
  return (
    <>
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <PageHero
            eyebrow="Work history"
            title="Experience"
            sub="Front-office, customer service, and administrative roles, and the skills I bring to patient care."
          />
        </div>
      </section>

      <section className="band band--paper">
        <div className="band-inner">
          <Reveal>
            <Section title="Work">
              <div className="exp-list">
                {EXPERIENCE.map((item) => (
                  <ExperienceCard key={item.role + item.period} item={item} />
                ))}
              </div>
            </Section>
          </Reveal>
        </div>
      </section>

      <section className="band band--paper" id="service">
        <div className="band-inner">
          <Reveal>
            <Section title="Community service">
              <p className="prose section-intro">
                Humanitarian and science volunteering, from mapping high-risk
                areas for Doctors Without Borders to biodiversity fieldwork and
                citizen science.
              </p>

              <div className="service-grid">
                {SERVICE.map((item) => (
                  <article key={item.role + item.period} className="service-card">
                    <p className="service-period">{item.period}</p>
                    <h3 className="service-role">{item.role}</h3>
                    <p className="service-org">{item.org}</p>
                    <p className="service-summary">{item.summary}</p>
                    <div className="tags">
                      {item.tags.map((t) => (
                        <span key={t} className="tag">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </Section>
          </Reveal>
        </div>
      </section>

      <section className="band band--sage">
        <div className="band-inner">
          <Reveal>
            <Section title="Skills">
              <div className="skill-grid">
                {INVOLVEMENT.map((g) => (
                  <article key={g.group} className="skill-card">
                    <h3 className="skill-card-title">{g.group}</h3>
                    <ul className="skill-list">
                      {g.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>
          </Reveal>
        </div>
      </section>
    </>
  );
}
