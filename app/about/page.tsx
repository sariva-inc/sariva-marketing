import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { Icon, type IconName } from "../_components/icons";
import { CONTACT_EMAIL, MAILTO } from "../_components/site-header";
import { COMPANY, PageHero, SitePage } from "../_components/site-shell";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About Sariva",
  "Sariva Inc. builds AI-powered SRE and GitOps for Kafka and streaming infrastructure, starting with Confluent Cloud. Based in Toronto, Canada.",
);

/**
 * Founder note. Left empty until the founder supplies an approved bio; when null, the section is not rendered.
 * Example: { name: "…", role: "Founder", bio: ["…", "…"], linkedin: "https://www.linkedin.com/in/…" }
 */
const FOUNDER: { name: string; role: string; bio: string[]; linkedin?: string } | null = null;

const principles: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "inspect",
    title: "Evidence before assumptions",
    body: "Every assessment shows the signals behind it. When evidence is missing, Sariva says so instead of guessing.",
  },
  {
    icon: "shield",
    title: "People approve, pipelines apply",
    body: "Sariva proposes changes as pull requests. Your team reviews and merges, and your existing CI applies with credentials you manage.",
  },
  {
    icon: "check",
    title: "Honest about status",
    body: "Each capability and integration is labelled with what has actually been exercised. The support matrix is public.",
  },
  {
    icon: "kafka",
    title: "Start narrow, go deep",
    body: "Kafka first and Confluent Cloud first, so the first supported path is one we can stand behind.",
  },
];

export default function AboutPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="About Sariva"
        title="Built for the engineers"
        accent="who get the 2 a.m. page."
        lede="Sariva builds AI-powered SRE and GitOps for Kafka and streaming infrastructure. We start where the pain is sharpest: teams who need to change Confluent Cloud safely and understand Kafka incidents quickly."
      />

      <section className="product-section about-section" aria-labelledby="principles-title">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">
                <i />
                How we work
              </div>
              <h2 id="principles-title">
                Calm, careful and <span>evidence-led.</span>
              </h2>
            </div>
            <p>
              Operating streaming infrastructure is high-stakes work. These principles shape what Sariva does and what
              it will not do.
            </p>
          </div>
          <div className="principle-grid">
            {principles.map((item) => (
              <article key={item.title}>
                <Icon name={item.icon} className="icon" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {FOUNDER ? (
        <section className="product-section founder-section" aria-labelledby="founder-title">
          <div className="wrap founder-card">
            <div className="eyebrow">
              <i />
              Founder
            </div>
            <h2 id="founder-title">
              {FOUNDER.name} <span>· {FOUNDER.role}</span>
            </h2>
            {FOUNDER.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {FOUNDER.linkedin ? (
              <a className="text-link-rich" href={FOUNDER.linkedin} rel="noopener">
                LinkedIn <Icon name="arrow" />
              </a>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="product-section company-section" aria-labelledby="company-title">
        <div className="wrap">
          <div className="company-band">
            <div>
              <div className="eyebrow">
                <i />
                Company
              </div>
              <h2 id="company-title">Where Sariva is today.</h2>
              <p>
                Sariva is in early access, starting with Confluent Cloud. Path 01 — Sariva in Docker on AWS EC2 with
                GitHub, Terraform, New Relic, xMatters and Microsoft Teams — is supported in early access. Other paths
                are on the roadmap.
              </p>
            </div>
            <dl className="company-facts">
              <div>
                <dt>Company</dt>
                <dd>{COMPANY.legalName}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{COMPANY.location}</dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a href={MAILTO}>{CONTACT_EMAIL}</a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </SitePage>
  );
}
