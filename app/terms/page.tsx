import type { Metadata } from "next";
import { pageMetadata } from "../../lib/seo";
import "../home.css";
import "../site.css";
import { LegalPage } from "../_components/legal-page";
import { CONTACT_EMAIL, MAILTO } from "../_components/site-header";

export const metadata: Metadata = pageMetadata(
  "/terms",
  "Website terms of use",
  "Terms for using www.sariva.ai.",
);

export default function TermsPage() {
  return (
    <LegalPage title="Website terms of use" updated="December 10, 2026">
      <p>
        These terms apply to your use of www.sariva.ai, operated by Sariva Inc. (“Sariva”, “we”). By using the site you
        agree to them. Use of the Sariva product is governed by a separate written agreement, not by these terms.
      </p>

      <h2>Information on this site</h2>
      <p>
        The site describes Sariva, which is in early access. Product examples and demos on the site use synthetic data
        and are illustrative; they are not records of a live system. Capabilities, integrations and supported
        deployment paths may change. The support matrix in our documentation is the current reference. Nothing on this
        site is an offer, a commitment to deliver a feature or a guarantee of results.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The site’s content, design, the Sariva name and logo belong to Sariva Inc. You may view and share links to the
        site, but you may not copy or reuse its content or branding without permission. Apache Kafka is a trademark of
        the Apache Software Foundation. Other product names are trademarks of their owners and are mentioned for
        compatibility only; their mention does not imply partnership or endorsement.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Do not misuse the site, for example by trying to disrupt it, gain unauthorized access, or send unsolicited or
        harmful content through our contact address.
      </p>

      <h2>No warranty and limitation of liability</h2>
      <p>
        The site is provided “as is”, without warranties of any kind. To the extent the law allows, Sariva is not
        liable for any loss arising from use of the site or reliance on its content.
      </p>

      <h2>Links to other sites</h2>
      <p>We are not responsible for the content or practices of websites we link to.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there.</p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms and will revise the date above when we do. Questions:{" "}
        <a href={MAILTO}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
