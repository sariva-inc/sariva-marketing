"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./walkthrough-request.module.css";

export function WalkthroughRequest() {
  const [complete, setComplete] = useState(false);
  const confirmation = useRef<HTMLHeadingElement>(null);
  const email = useRef<HTMLInputElement>(null);
  const tried = useRef(false);

  useEffect(() => {
    if (complete) confirmation.current?.focus();
    else if (tried.current) email.current?.focus();
  }, [complete]);

  if (complete) {
    return (
      <div className={styles.panel}>
        <h3 ref={confirmation} tabIndex={-1}>Preview complete</h3>
        <p className={styles.note}>In the live flow, Sariva would email you to arrange a walkthrough. This preview sent no request.</p>
        <button type="button" className={styles.retry} onClick={() => setComplete(false)}>Try the form again</button>
      </div>
    );
  }

  return (
    <form className={styles.panel} aria-label="Private walkthrough request" onSubmit={(event) => {
      event.preventDefault();
      tried.current = true;
      setComplete(true);
    }}>
      <div className={styles.field}>
        <label htmlFor="walkthrough-email">Work email</label>
        <input ref={email} id="walkthrough-email" type="email" required autoComplete="off" placeholder="you@company.com" />
      </div>
      <div className={styles.field}>
        <label htmlFor="walkthrough-topic">What would you like to see? <span>(optional)</span></label>
        <textarea id="walkthrough-topic" rows={3} maxLength={1000} placeholder="For example, investigating a Kafka incident after a deployment." />
      </div>
      <button type="submit" className={styles.submit}>Request a private walkthrough</button>
      <p className={styles.note}>Preview only. Use a sample email to try the form. Your entries stay in this browser tab.</p>
    </form>
  );
}
