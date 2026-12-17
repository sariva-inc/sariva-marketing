import type { Metadata } from "next";
import { learnArticle } from "../../../lib/learn";
import { articleMetadata } from "../../../lib/seo";
import "../../home.css";
import "../../site.css";
import { ArticlePage } from "../_components/article";

const article = learnArticle("rising-consumer-lag");

export const metadata: Metadata = articleMetadata(
  `/learn/${article.slug}`,
  article.title,
  article.description,
  article.published,
);

export default function RisingConsumerLagArticle() {
  return (
    <ArticlePage
      article={article}
      sariva={
        <p>
          Ask Sariva why a consumer is falling behind and it compares incoming and processed rates with the
          application’s logs. The answer shows the evidence, what is still unknown and the next check. It reads offsets,
          lag and metrics you authorize, never message contents.
        </p>
      }
    >
      <p className="article-lead">
        The lag alert fires and the backlog for your consumer group keeps climbing. The usual reflex is to add more
        consumer instances. That only fixes one of the two reasons lag grows, so find out which one you have first.
      </p>

      <h2>What lag measures</h2>
      <p>
        For each partition, lag is the gap between the newest offset written to the partition and the last offset your
        consumer group committed. Group lag is that gap added up across partitions.
      </p>
      <p>
        So lag is a count of waiting records, not a speed. During an incident, what matters is how fast it is changing,
        and that change is simply the difference between two rates:
      </p>
      <div className="article-note">
        <strong>Backlog growth = arrival rate − processing rate.</strong>
        <span>
          For example, if 1,200 records arrive per minute and the group processes 800, the backlog grows by 400 every
          minute.
        </span>
      </div>

      <h2>The two reasons lag grows</h2>
      <ol className="article-steps">
        <li>
          <strong>More is arriving.</strong> A batch job, a replay, a seasonal peak or a producer stuck in a retry loop
          writes more than usual. The consumer is working at its normal pace and simply has more to do.
        </li>
        <li>
          <strong>Less is being processed.</strong> The consumer slowed down or stopped. Common causes are a slow
          database or API it depends on, errors and retries, fewer running instances, or a group that keeps
          rebalancing.
        </li>
      </ol>
      <p>
        On a lag chart the two look identical. The fixes are different, and the wrong fix can make things worse.
      </p>

      <h2>Five checks, in order</h2>
      <ol className="article-steps">
        <li>
          <strong>Compare incoming and processed rates.</strong> Incoming is how many records are written to the topic
          per minute. Processed is how fast the group’s committed offsets advance. If incoming jumped while processed
          held steady, it is traffic. If incoming is normal and processed dropped, it is the consumer.
        </li>
        <li>
          <strong>Look at lag per partition.</strong> If every partition grows evenly, look at capacity or a shared
          dependency. If one or two partitions carry most of the lag, look for a hot key sending most records to one
          partition, or a single stuck consumer.
        </li>
        <li>
          <strong>Check the group’s members.</strong> Fewer members than usual means instances crashed or were scaled
          down. Frequent rebalances often mean an instance took longer than <code>max.poll.interval.ms</code> to process
          a batch and was removed from the group. Consumption pauses during a rebalance, so repeated rebalances can
          stall progress completely.
        </li>
        <li>
          <strong>Read the consumer’s logs.</strong> Metrics tell you that processing slowed. Timeouts, retries and
          exceptions in the application’s logs usually tell you why.
        </li>
        <li>
          <strong>Ask what changed.</strong> A deploy, a configuration change, a new producer or a partition change
          shortly before the lag started is the most likely cause.
        </li>
      </ol>

      <h2>What to do with the answer</h2>
      <ul>
        <li>
          <strong>Traffic spike, healthy consumer.</strong> If the group is processing at its normal rate and the spike
          is temporary, the backlog will drain once traffic falls. Estimate the drain time as backlog ÷ (processing rate
          − arrival rate), and scale out only if that is too slow for the business.
        </li>
        <li>
          <strong>Consumer slowdown.</strong> Fix the cause first. Adding instances in front of a struggling database
          adds load to the thing that is already slow.
        </li>
        <li>
          <strong>Scaling out.</strong> Within a group, each partition is read by at most one consumer, so instances
          beyond the partition count sit idle. Adding partitions changes which partition each key maps to, which can
          affect ordering for keyed data. Treat it as a planned change, not an incident fix.
        </li>
      </ul>

      <h2>The short version</h2>
      <p>
        Lag is the symptom and the rates explain it. Compare incoming with processed, then check partitions, members
        and logs before you scale anything.
      </p>
    </ArticlePage>
  );
}
