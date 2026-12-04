import { Reveal } from "./anim";
import { Education } from "./Education";
import {
  ABOUT,
  EXPLORE,
  PROFILE,
  Section,
  LabelLink,
  ScrapCard,
} from "./content";
import { ArrowDoodle, BurstDoodle, CropMarks, SquiggleDoodle } from "./Doodles";
import { TravelMap } from "./TravelMap";

export default function Home() {
  return (
    <>
      {/* 1 - Hero (cream + graph grid): intro + profile photo, then full-width map */}
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <div className="hero">
            <div className="hero-text">
              <p className="eyebrow">Anthropology → Medicine</p>
              <h1 className="hero-title">
                Caring for people, informed by culture.
              </h1>
              <p className="hero-lead">
                Future physician assistant and anthropology student. I believe
                place shapes who we are. These are some of the places that have
                shaped me.
              </p>
              <LabelLink href="#about">More about me</LabelLink>
            </div>

            <div className="collage">
              <div className="collage-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/portrait.jpg" alt={PROFILE.name} />
              </div>
              <CropMarks className="collage-crop collage-crop--tr" />
              <CropMarks className="collage-crop collage-crop--bl" />
              <SquiggleDoodle className="collage-squiggle" />
            </div>
          </div>

          <Reveal>
            <div className="hero-map">
              <TravelMap />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2 - About + Education (plain cream) */}
      <section className="band band--paper" id="about">
        <div className="band-inner">
          <Reveal>
            <Section title="About">
              <div className="lead-grid">
                <p className="lead">{ABOUT[0]}</p>
                <div className="lead-rest">
                  {ABOUT.slice(1).map((p, i) => (
                    <p key={i} className="prose">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Section>
          </Reveal>

          <Reveal>
            <Section title="Education">
              <Education />
            </Section>
          </Reveal>
        </div>
      </section>

      {/* 3 - Explore (sage band + arrow + scrapbook cards) */}
      <section className="band band--sage">
        <div className="band-inner">
          <Reveal>
            <div className="feature">
              <div className="feature-lead">
                <h2 className="band-title">
                  Where I&rsquo;ve been,
                  <br />
                  what I&rsquo;ve done.
                </h2>
                <ArrowDoodle className="feature-arrow" />
              </div>
              <div className="card-collage">
                {EXPLORE.map((c, i) => (
                  <ScrapCard
                    key={c.href}
                    href={c.href}
                    index={i + 1}
                    title={c.title}
                    blurb={c.blurb}
                  />
                ))}
                <BurstDoodle className="collage-burst" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4 - Work with me (orange band) */}
      <section className="band band--clay band--center">
        <div className="band-inner">
          <Reveal>
            <h2 className="band-title">Work with me</h2>
            <p className="band-sub">
              Open to clinical, front-office, and patient-care roles in Orange
              County and beyond.
            </p>
            <div className="label-row">
              <LabelLink href={PROFILE.resume} external>
                View résumé
              </LabelLink>
              <LabelLink href="/contact">Get in touch</LabelLink>
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
