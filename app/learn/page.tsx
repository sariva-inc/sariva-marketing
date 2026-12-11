import type { Metadata } from "next";
import { LEARN_ARTICLES } from "../../lib/learn";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { PageHero, SitePage } from "../_components/site-shell";
import { ArticleCard } from "./_components/article";

export const metadata: Metadata = pageMetadata(
  "/learn",
  "Learn",
  "Plain-English Kafka troubleshooting guides: rising consumer lag, why zero lag can hide a problem, and what a topic authorization error really means.",
);

export default function LearnPage() {
  return (
    <SitePage>
      <PageHero
        eyebrow="Learn"
        title="Kafka troubleshooting,"
        accent="explained plainly."
        lede="Practical guides to the questions on-call engineers ask most often: why lag is growing, whether zero lag is good news, and what an authorization error is really telling you."
      />

      <section className="product-section learn-section" aria-label="Articles">
        <div className="wrap">
          <div className="learn-grid">
            {LEARN_ARTICLES.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>
    </SitePage>
  );
}
