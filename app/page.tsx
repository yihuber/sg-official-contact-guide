import { ExternalLink, Radar, ShieldCheck, Terminal } from "lucide-react";
import { StatusPill } from "@/components/ui";
import { contactLinks, pageMetadata, site } from "@/lib/site-data";

export const metadata = pageMetadata({
  title: site.name,
  description: site.description,
  path: "/"
});

export default function HomePage() {
  return (
    <>
      <section className="security-hero">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow">{site.heroEyebrow}</p>
            <h1 className="display-title">{site.heroTitle}</h1>
            <p className="hero-copy">{site.heroDescription}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="btn-primary" href={site.telegramGroup} target="_blank" rel="nofollow noopener noreferrer">
                <ShieldCheck size={18} />
                Join Official Group
              </a>
              <a className="btn-secondary" href={site.officialWebsite} target="_blank" rel="nofollow noopener noreferrer">
                <ExternalLink size={18} />
                Visit Official Website
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <StatusPill>Public source first</StatusPill>
              <StatusPill>No hidden redirect</StatusPill>
              <StatusPill>Handle match required</StatusPill>
            </div>
          </div>
          <div className="security-console">
            <div className="console-header">
              <span>CONTACT AUDIT</span>
              <Radar size={18} />
            </div>
            <div className="console-screen">
              <Terminal size={20} />
              <span>source.match</span>
              <strong>Verify every handle before contact</strong>
            </div>
            <div className="grid gap-3">
              {contactLinks.map((link, index) => (
                <a key={link.href} className="console-row" href={link.href} target="_blank" rel="nofollow noopener noreferrer">
                  <span>0{index + 1}</span>
                  <div>
                    <strong>{link.label}</strong>
                    <small>{link.description}</small>
                  </div>
                  <ExternalLink size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="security-section">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">{site.sections.highlightsEyebrow}</p>
          <h2 className="section-title">{site.sections.highlightsTitle}</h2>
          <div className="audit-grid">
            {site.highlights.map((item) => (
              <article key={item.title}>
                <span />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="security-section">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow">{site.sections.stepsEyebrow}</p>
            <h2 className="section-title">{site.sections.stepsTitle}</h2>
          </div>
          <div className="protocol-list">
            {site.steps.map((step, index) => (
              <div key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
