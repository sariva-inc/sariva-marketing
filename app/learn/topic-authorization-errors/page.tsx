import type { Metadata } from "next";
import { learnArticle } from "../../../lib/learn";
import { articleMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { ArticlePage } from "../_components/article";

const article = learnArticle("topic-authorization-errors");

export const metadata: Metadata = articleMetadata(
  `/learn/${article.slug}`,
  article.title,
  article.description,
  article.published,
);

export default function TopicAuthorizationArticle() {
  return (
    <ArticlePage
      article={article}
      sariva={
        <p>
          Sariva helps tell a wrong destination apart from a missing permission by comparing the intended destination
          with the access that was granted. When access really is missing, it can propose the change as a Terraform
          pull request. Your team reviews it and your CI applies it.
        </p>
      }
    >
      <p className="article-lead">
        A producer starts failing with an error like{" "}
        <code>Not authorized to access topics: [orders.event.v1]</code>. The quick fix is to grant the application
        access to that topic. Sometimes that is right. Sometimes the application is writing to the wrong place, and
        granting access makes the mistake permanent.
      </p>

      <h2>What the error is saying</h2>
      <p>Kafka checks three things on every request:</p>
      <ul>
        <li>
          <strong>Who</strong> is asking: the identity behind the credentials the client connected with, such as a
          service account.
        </li>
        <li>
          <strong>What</strong> it wants to do: write for a producer, read for a consumer, describe to fetch metadata.
        </li>
        <li>
          <strong>Which</strong> resource: a topic, a consumer group, a transactional ID or the cluster.
        </li>
      </ul>
      <p>
        An authorization error means that combination was not allowed. It does not tell you which of the three is
        wrong.
      </p>

      <h2>Why a typo can look like a missing permission</h2>
      <p>
        When a client is not allowed to describe a topic, Kafka reports an authorization error rather than “unknown
        topic”, so it does not reveal which topics exist. A producer writing to <code>orders.event.v1</code> when the
        real topic is <code>orders.events.v1</code> can see the same error as a producer that genuinely lacks access.
      </p>

      <h2>Check these before you grant anything</h2>
      <ol className="article-steps">
        <li>
          <strong>Read the topic name in the error, character by character.</strong> Compare it with the name the team
          intended. Look for singular versus plural, a version suffix, or an environment prefix.
        </li>
        <li>
          <strong>Confirm the topic exists on this cluster.</strong> The right name on the wrong cluster fails in the
          same way.
        </li>
        <li>
          <strong>Identify the identity.</strong> Find out which credentials the application is really using. A key
          copied from another environment or service can connect without trouble and still map to an identity with
          different access.
        </li>
        <li>
          <strong>Check the operation and resource.</strong> A producer needs write access to the topic, plus access
          to its transactional ID if it uses transactions. A consumer needs read access to the topic and to its
          consumer group. A missing group permission shows up as a group authorization error, not a topic one.
        </li>
        <li>
          <strong>Then decide.</strong> If the destination is right and access really is missing, grant the narrowest
          permission that works: one identity, one operation, and one topic or a clearly named prefix. Avoid wildcard
          grants that make the error go away.
        </li>
      </ol>

      <h2>Why it matters</h2>
      <p>
        If you grant access to the wrong destination, the application starts writing data where nobody expects it. The
        real consumers never see it, and a broader permission stays behind long after the incident. Access changes
        deserve the same review as code: who needs it, for which resource, and why.
      </p>

      <h2>The short version</h2>
      <p>
        Treat an authorization error as a question, not an instruction. Confirm the destination, the identity and the
        operation, then grant the least access that works.
      </p>
    </ArticlePage>
  );
}
