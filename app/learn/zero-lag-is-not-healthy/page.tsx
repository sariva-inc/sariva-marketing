import type { Metadata } from "next";
import { learnArticle } from "../../../lib/learn";
import { articleMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { ArticlePage } from "../_components/article";

const article = learnArticle("zero-lag-is-not-healthy");

export const metadata: Metadata = articleMetadata(
  `/learn/${article.slug}`,
  article.title,
  article.description,
  article.published,
);

export default function ZeroLagArticle() {
  return (
    <ArticlePage
      article={article}
      sariva={
        <p>
          Sariva does not treat zero lag as proof of health. When you ask about an application, it checks whether
          producers are still writing and what the application’s logs show, then says what is confirmed and what still
          needs a check.
        </p>
      }
    >
      <p className="article-lead">
        Customers are paying for orders, but nobody is getting a confirmation email. The consumer that sends them shows
        zero lag. The dashboard is green and the business is not.
      </p>

      <h2>What zero lag tells you</h2>
      <p>
        Zero lag means that on every partition, the consumer group has committed an offset that matches the newest
        record written. In other words, the group has caught up with whatever was written.
      </p>
      <p>
        It does not tell you whether anything is being written, or whether the records that were read were actually
        processed successfully.
      </p>

      <h2>Five ways zero lag can hide a problem</h2>
      <ol className="article-steps">
        <li>
          <strong>Producers stopped writing.</strong> If nothing arrives, there is nothing to fall behind on. An
          upstream outage, a producer failing to authenticate, or a deploy that points the producer at another topic
          all leave lag at zero while the pipeline does nothing.
        </li>
        <li>
          <strong>The consumer commits records it failed to process.</strong> Many consumers catch an error, log it and
          move on, or send the record to a dead-letter topic. Offsets still advance, so lag stays at zero while the
          work is lost or parked.
        </li>
        <li>
          <strong>The consumer is reading the wrong place.</strong> A configuration points it at a test topic or
          another environment. Its lag is zero, and the topic it should be reading fills up under a group name nobody
          is watching.
        </li>
        <li>
          <strong>There is no lag to report.</strong> A group with no committed offsets often shows up as blank or
          zero. In current Kafka versions, a group that stays empty longer than the offset retention period (seven
          days by default) loses its committed offsets. When it restarts, <code>auto.offset.reset</code> decides where
          it begins. With <code>latest</code>, it skips everything written while it was away and reports zero lag
          straight away.
        </li>
        <li>
          <strong>Retention deleted the backlog.</strong> If a consumer falls so far behind that the records it needs
          have been deleted by topic retention, its position is no longer valid and <code>auto.offset.reset</code>{" "}
          moves it. Lag drops suddenly, but those records were never processed.
        </li>
      </ol>

      <h2>What to check alongside lag</h2>
      <ul>
        <li>
          <strong>Is data arriving?</strong> Look at the write rate on the topic over the same time window.
        </li>
        <li>
          <strong>Is the group alive?</strong> Check that it has active members and that its committed offsets keep
          moving.
        </li>
        <li>
          <strong>Are records failing?</strong> Look for errors and warnings in the consumer’s logs, and for growth in
          any dead-letter topic.
        </li>
        <li>
          <strong>Did offsets jump?</strong> A sudden fall in lag without a matching rise in processing is a warning,
          not a recovery.
        </li>
        <li>
          <strong>Is the outcome happening?</strong> Orders in should mean emails out. The most honest health signal
          is the one your customers would notice.
        </li>
      </ul>

      <h2>The short version</h2>
      <p>
        Zero lag means caught up, not healthy. Read it together with the write rate, the consumer’s errors and one
        business signal before you call an application healthy.
      </p>
    </ArticlePage>
  );
}
