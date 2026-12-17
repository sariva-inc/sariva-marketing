import type { ReactNode } from "react";
import { LEARN_ARTICLES, type LearnArticle } from "../../../lib/learn";
import { Icon } from "../../_components/icons";
import { SitePage } from "../../_components/site-shell";

const SITE_URL = "https://www.sariva.ai";

export function formatArticleDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}

/** Card used on /learn and in "More from Learn". */
export function ArticleCard({ article, headingLevel = 2 }: { article: LearnArticle; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="learn-card">
      <span className="learn-topic">{article.topic}</span>
      <Heading>
        <a href={`/learn/${article.slug}`}>{article.title}</a>
      </Heading>
      <p>{article.description}</p>
      <span className="learn-card-meta">
        {article.readMinutes} min read <Icon name="arrow" />
      </span>
    </article>
  );
}

/**
 * Layout for a Learn article: title block, the article body, a "Where Sariva fits" note, related articles and the
 * closing walkthrough section. The body stays vendor-neutral; Sariva is described only in the note.
 */
export function ArticlePage({
  article,
  sariva,
  children,
}: {
  article: LearnArticle;
  /** One or two sentences on how Sariva helps with this problem. Only claims already made elsewhere on the site. */
  sariva: ReactNode;
  children: ReactNode;
}) {
  const url = `${SITE_URL}/learn/${article.slug}`;
  const related = LEARN_ARTICLES.filter((item) => item.slug !== article.slug);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.published,
    url,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Sariva", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <SitePage>
      <section className="article-hero" aria-labelledby="page-title">
        <div className="wrap">
          <nav className="article-crumbs" aria-label="Breadcrumb">
            <a href="/learn">Learn</a>
            <span aria-hidden="true">/</span>
            <span>{article.topic}</span>
          </nav>
          <h1 id="page-title">{article.title}</h1>
          <p className="article-dek">{article.description}</p>
          <p className="article-meta">
            Sariva team <span aria-hidden="true">·</span>{" "}
            <time dateTime={article.published}>{formatArticleDate(article.published)}</time>{" "}
            <span aria-hidden="true">·</span> {article.readMinutes} min read
          </p>
        </div>
      </section>

      <section className="article-section">
        <div className="wrap article-layout">
          <div className="article-body">{children}</div>
          <aside className="article-aside" aria-label="Where Sariva fits">
            <div className="article-fit">
              <div className="eyebrow">
                <i />
                Where Sariva fits
              </div>
              {sariva}
              <a className="overview-text-link" href="/platform/ai-sre">
                See AI SRE for Kafka <span aria-hidden="true">→</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section className="article-related" aria-labelledby="related-title">
        <div className="wrap">
          <h2 id="related-title">More from Learn</h2>
          <div className="learn-grid">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} headingLevel={3} />
            ))}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </SitePage>
  );
}
