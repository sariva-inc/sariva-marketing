/** Learn articles: plain-English Kafka troubleshooting guides. Each slug has a page at app/learn/<slug>/page.tsx. */
export type LearnArticle = {
  slug: string;
  title: string;
  /** Meta and share description; also the card summary on /learn. */
  description: string;
  topic: string;
  readMinutes: number;
  /** ISO date the article went live. */
  published: string;
};

export const LEARN_ARTICLES: LearnArticle[] = [
  {
    slug: "rising-consumer-lag",
    title: "Rising consumer lag: more traffic or a slower consumer?",
    description:
      "Consumer lag grows when records arrive faster than they are processed. Here is how to tell a traffic spike from a consumer slowdown before you change anything.",
    topic: "Consumer lag",
    readMinutes: 3,
    published: "2026-12-11",
  },
  {
    slug: "zero-lag-is-not-healthy",
    title: "Why zero consumer lag doesn’t prove your app is healthy",
    description:
      "Zero lag only means the consumer has caught up with what was written. Five ways a Kafka pipeline can show zero lag while work is not getting done, and what to check.",
    topic: "Consumer lag",
    readMinutes: 2,
    published: "2026-12-11",
  },
  {
    slug: "topic-authorization-errors",
    title: "Topic authorization failed: missing permission or wrong topic?",
    description:
      "A Kafka authorization error does not always mean an ACL is missing. Check the topic name, the identity and the operation before you widen access.",
    topic: "Access",
    readMinutes: 2,
    published: "2026-12-11",
  },
];

export function learnArticle(slug: string): LearnArticle {
  const article = LEARN_ARTICLES.find((item) => item.slug === slug);
  if (!article) throw new Error(`Unknown Learn article: ${slug}`);
  return article;
}
