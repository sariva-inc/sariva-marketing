"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WALKTHROUGH_CTA } from "../../lib/walkthrough";
import { CONTACT_EMAIL } from "./site-header";
import styles from "./walkthrough-request.module.css";

export function WalkthroughRequest() {
  const [draft, setDraft] = useState("");
  const confirmation = useRef<HTMLHeadingElement>(null);
  const email = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (draft) confirmation.current?.focus({ preventScroll: true });
  }, [draft]);

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const workEmail = String(fields.get("email") ?? "").trim();
    const topic = String(fields.get("topic") ?? "").trim().replace(/\r?\n/g, "\r\n");
    const body = topic
      ? `Work email: ${workEmail}\r\n\r\nWhat I’d like to see:\r\n${topic}`
      : `Work email: ${workEmail}`;
    const subject = encodeURIComponent("Private walkthrough request");
    const href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setDraft(href);
  }

  return (
    <div className={styles.panel}>
      <form
        className={styles.fields}
        aria-label="Private walkthrough request"
        action={`mailto:${CONTACT_EMAIL}?subject=Private%20walkthrough%20request`}
        method="post"
        encType="text/plain"
        inert={Boolean(draft)}
        onSubmit={openDraft}
      >
        <div className={styles.field}>
          <label htmlFor="walkthrough-email">Work email</label>
          <input ref={email} id="walkthrough-email" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
        </div>
        <div className={styles.field}>
          <label htmlFor="walkthrough-topic">What would you like to see? <span>(optional)</span></label>
          <textarea id="walkthrough-topic" name="topic" rows={3} maxLength={1000} placeholder="For example, investigating a Kafka incident after a deployment." />
        </div>
        <button type="submit" className={styles.submit}>{WALKTHROUGH_CTA}</button>
        <p className={styles.note}>Opens a draft in your email app for you to review and send.</p>
      </form>
      {draft && (
        <div className={styles.confirmation}>
          <h3 ref={confirmation} tabIndex={-1}>Send your request from your email app</h3>
          <p className={styles.note}>
            Your email app should open with your details filled in. If it doesn’t, email{" "}
            <a href={draft}>{CONTACT_EMAIL}</a>.
          </p>
          <button type="button" className={styles.retry} onClick={() => {
            setDraft("");
            requestAnimationFrame(() => email.current?.focus());
          }}>Edit request</button>
        </div>
      )}
    </div>
  );
}
