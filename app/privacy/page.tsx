import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { LegalPage } from "../_components/legal-page";
import { CONTACT_EMAIL, DOCS_URL, MAILTO } from "../_components/site-header";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy policy",
  "How Sariva Inc. handles information on www.sariva.ai.",
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy" updated="December 10, 2026">
      <p>
        This policy explains how Sariva Inc. (“Sariva”, “we”) handles information when you visit www.sariva.ai or
        contact us. It covers this website only. It does not cover the Sariva product, which runs in a customer’s own
        environment under a separate agreement.
      </p>

      <h2>What we collect</h2>
      <h3>Website analytics</h3>
      <p>
        We use Vercel Web Analytics to understand how the site is used in aggregate. It does not use cookies. It records
        page views with details such as the page address, referring site, approximate location (country, region,
        city), browser, operating system and device type. Visitors are counted using a hash of the incoming request
        that is discarded after 24 hours, so we cannot identify you or follow you across other websites.
      </p>
      <h3>Hosting logs</h3>
      <p>
        Our hosting provider, Vercel, processes technical information such as IP addresses to deliver the site and
        protect it from abuse.
      </p>
      <h3>When you contact us</h3>
      <p>
        The walkthrough request form does not send anything to our servers. It opens a draft in your own email app,
        and nothing is shared until you choose to send it. When you email us, we receive your email address, name if
        included, and whatever you write.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To reply to your request and arrange a walkthrough or early-access conversation.</li>
        <li>To understand which pages are useful and improve the site.</li>
        <li>To keep the site secure and working.</li>
      </ul>
      <p>We do not sell personal information, and we do not use it for third-party advertising.</p>

      <h2>Who we share it with</h2>
      <p>
        We share information only with service providers that help us run the website and email, and only as needed
        for that purpose, or when required by law.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep correspondence for as long as needed to respond and to follow up on an early-access conversation, and
        delete it when it is no longer needed or when you ask us to.
      </p>

      <h2>Your choices and rights</h2>
      <p>
        You can ask to see, correct or delete the personal information we hold about you, or withdraw consent to our
        using it, by emailing <a href={MAILTO}>{CONTACT_EMAIL}</a>. We handle personal information in line with
        Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and other laws that apply.
      </p>

      <h2>Other sites</h2>
      <p>
        Our documentation at <a href={DOCS_URL}>sariva.mintlify.app</a> is hosted by Mintlify, and links to other
        websites are governed by those sites’ own policies.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We will update this page if our practices change and revise the date above. Questions:{" "}
        <a href={MAILTO}>{CONTACT_EMAIL}</a>, Sariva Inc., Toronto, Ontario, Canada.
      </p>
    </LegalPage>
  );
}
