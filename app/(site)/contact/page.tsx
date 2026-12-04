import type { Metadata } from "next";
import { Reveal } from "../anim";
import { PageHero, Section } from "../content";
import { ContactForm } from "../ContactForm";

export const metadata: Metadata = {
  title: "Contact · Acacia Faucett",
};

export default function ContactPage() {
  return (
    <>
      <section className="band band--paper band--grid">
        <div className="band-inner">
          <PageHero
            eyebrow="Say hello"
            title="Contact"
            sub="About a role, a collaboration, or just to say hello. I'd love to hear from you."
          />
        </div>
      </section>

      <section className="band band--paper">
        <div className="band-inner">
          <Reveal>
            <Section title="Get in touch">
              <p className="prose">
                Send a message with the form below and it will reach me by
                email. I read everything and will get back to you.
              </p>
              <ContactForm />
            </Section>
          </Reveal>
        </div>
      </section>
    </>
  );
}
