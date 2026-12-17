import { MotionButton } from "./demo-state";
import { Icon } from "./icons";

const MARK = "/sariva-mark.svg";

/** Compact version of the access diagram's runtime, with clear side-wire ports.
 * Shared between both lifecycle layouts; the access diagram's existing visual styles
 * supply the brand colours, dot grid, rings, environment label and chips.
 */
function RuntimeCore({ id }: { id: string }) {
  return (
    <g className="runtime-art">
      <defs>
        <radialGradient id={`${id}-disc`} cx="50%" cy="42%" r="62%">
          <stop offset="0" stopColor="#1b4677" />
          <stop offset=".63" stopColor="#101e37" />
          <stop offset="1" stopColor="#102b48" />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#367fdd" stopOpacity=".28" />
          <stop offset="1" stopColor="#367fdd" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-dots`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1" fill="#7aa7e0" fillOpacity=".09" />
        </pattern>
      </defs>
      <rect x="1" y="12" width="258" height="300" rx="18" fill="#0d1f36" />
      <rect x="2" y="13" width="256" height="298" rx="17" fill={`url(#${id}-dots)`} />
      {/* Deliberate openings at the left/right connector centreline (y=113). */}
      <path className="runtime-boundary" d="M1 106V30Q1 12 19 12H241Q259 12 259 30V106 M259 120V294Q259 312 241 312H19Q1 312 1 294V120" />
      <circle cx="130" cy="113" r="100" fill={`url(#${id}-glow)`} />
      <g className="am-pill">
        <rect x="38" y="1" width="184" height="22" rx="11" />
        <text x="130" y="16" textAnchor="middle">YOUR ENVIRONMENT</text>
      </g>
      <circle className="am-ring-dash" cx="130" cy="113" r="77" />
      <circle className="am-ring" cx="130" cy="113" r="64" />
      <circle className="am-ring-arc" cx="130" cy="113" r="64" pathLength="100" strokeDasharray="16 84" />
      <circle className="am-disc" cx="130" cy="113" r="52" fill={`url(#${id}-disc)`} />
      <image href={MARK} x="83" y="66" width="94" height="94" />
      <text className="am-name" x="130" y="210" textAnchor="middle">Sariva</text>
      <text className="am-sub" x="130" y="228" textAnchor="middle">Self-hosted runtime</text>
      <g className="am-chip" transform="translate(41 241)">
        <rect width="178" height="28" rx="14" />
        <use className="am-ico" href="#sv-container" x="12" y="7" width="14" height="14" />
        <text x="32" y="18">Container you operate</text>
      </g>
      <g className="am-chip" transform="translate(55 275)">
        <rect width="150" height="26" rx="13" />
        <use className="am-ico" href="#sv-key" x="10" y="6" width="14" height="14" />
        <text x="29" y="17">Your secret store</text>
      </g>
      <path className="am-link" d="M130 312V338" />
      <circle className="am-port" cx="130" cy="312" r="3" />
      <g className="am-model" transform="translate(6 338)">
        <rect width="248" height="36" rx="9" />
        <use className="am-ico" href="#sv-spark" x="15" y="9" width="18" height="18" />
        <text x="41" y="22">Model provider you configure</text>
      </g>
    </g>
  );
}

/**
 * A+C lifecycle blueprint. Change path (blue) runs Sariva → Team review → GitOps pipeline →
 * Kafka estate; the evidence path (teal) returns independently from the live estate.
 * Only the inbound/proposal paths animate; downstream apply paths stay dashed and muted,
 * so the diagram never implies that an unapproved change has been applied.
 */
export function LifecycleDiagram() {
  return (
    <div className="blueprint" id="route">
      <div className="bp-head">
        <span className="micro">Conceptual diagram · roles and data paths</span>
        <MotionButton className="motion bp-motion" label="diagram" />
      </div>
      <svg
        aria-label="Conceptual workflow: deployment intent and live signals flow into Sariva, a self-hosted runtime within your environment using your container and secret store, with a model provider you configure; it plans changes or investigates evidence; changes pass team review before your GitOps pipeline applies them to the Kafka estate; live-state evidence returns independently"
        className="bp-art"
        role="img"
        viewBox="0 0 700 435"
      >
        <defs>
          <marker id="sv-blueArrow" markerHeight="5" markerWidth="5" orient="auto-start-reverse" refX="8" refY="5" viewBox="0 0 10 10">
            <path d="M0 0L10 5L0 10" fill="#2a48f0" />
          </marker>
          <marker id="sv-readArrow" markerHeight="5" markerWidth="5" orient="auto-start-reverse" refX="8" refY="5" viewBox="0 0 10 10">
            <path d="M0 0L10 5L0 10" fill="#1484ae" />
          </marker>
        </defs>
        <g transform="translate(220 14)">
          <RuntimeCore id="lifecycle-desktop" />
        </g>
        {/* Curves join and split outside the runtime. Only the straight trunk passes through its ports. */}
        <path className="line" d="M164 86C183 86 183 127 202 127H272" markerEnd="url(#sv-blueArrow)" />
        <path className="line" d="M164 240C184 240 181 127 202 127H272" markerEnd="url(#sv-readArrow)" />
        <path className="flowline" d="M164 86C183 86 183 127 202 127H272" />
        <path className="feedback" d="M164 240C184 240 181 127 202 127H272" />
        <path className="line" d="M428 127H498C508 127 506 86 520 86" markerEnd="url(#sv-blueArrow)" />
        <path className="flowline alt" d="M428 127H498C508 127 506 86 520 86" />
        <path className="line route-next" d="M602 113V153" markerEnd="url(#sv-blueArrow)" />
        <path className="line route-next" d="M602 206V246" markerEnd="url(#sv-blueArrow)" />
        <path
          d="M520 273H510Q498 273 498 285V388Q498 403 483 403H101Q88 403 88 390V268"
          fill="none"
          markerEnd="url(#sv-readArrow)"
          stroke="#1484ae"
          strokeWidth="1.5"
        />
        <path className="feedback" d="M520 273H510Q498 273 498 285V388Q498 403 483 403H101Q88 403 88 390V268" />
        <g>
          <rect className="node-shape" height="56" rx="7" width="150" x="14" y="58" />
          <g className="symbol main-sym" transform="translate(25 71)">
            <path d="M4 1h13l4 4v19H4zM17 1v5h4M8 12h9M8 17h9" />
          </g>
          <text className="label" x="55" y="79">
            Deploy intent
          </text>
          <text className="sub" x="55" y="95">
            Git · config
          </text>
        </g>
        <g>
          <rect className="node-shape" height="56" rx="7" width="150" x="14" y="212" />
          <g className="symbol" transform="translate(25 228)">
            <path d="M0 12h4l4-8 5 16 5-8h6" />
          </g>
          <text className="label" x="55" y="233">
            Live signals
          </text>
          <text className="sub" x="55" y="249">
            Logs · metrics
          </text>
        </g>
        <g>
          <rect className="gate-shape" height="53" rx="7" width="164" x="520" y="60" />
          <g className="symbol main-sym" transform="translate(531 74)">
            <path d="M12 1 22 5v7c0 6-10 11-10 11S2 18 2 12V5zM7 12l4 4 6-8" />
          </g>
          <text className="label" x="564" y="81">
            Team review
          </text>
          <text className="sub" x="564" y="98">
            Approval gate
          </text>
        </g>
        <g className="future">
          <rect className="node-shape" height="53" rx="7" width="164" x="520" y="153" />
          <g className="symbol" transform="translate(532 166)">
            <circle cx="4" cy="4" r="3" />
            <circle cx="4" cy="23" r="3" />
            <circle cx="21" cy="4" r="3" />
            <path d="M4 7v13M21 7C21 15 4 13 4 20" />
          </g>
          <text className="label" x="564" y="174">
            GitOps pipeline
          </text>
          <text className="sub" x="564" y="191">
            Your CI applies
          </text>
        </g>
        <g className="future">
          <rect className="node-shape" height="53" rx="7" width="164" x="520" y="246" />
          <g className="symbol" transform="translate(534 261)">
            <circle cx="4" cy="3" r="2.7" />
            <circle cx="4" cy="12" r="2.7" />
            <circle cx="4" cy="21" r="2.7" />
            <circle cx="19" cy="7" r="2.7" />
            <circle cx="19" cy="17" r="2.7" />
            <path d="m7 4 9 2m-9 5 9-3m-9 5 9 3m-9 3 9-2" />
          </g>
          <text className="label" x="564" y="267">
            Kafka estate
          </text>
          <text className="sub" x="564" y="284">
            Live state
          </text>
        </g>
        <text className="tiny" textAnchor="middle" x="350" y="421">
          INDEPENDENT LIVE-STATE EVIDENCE
        </text>
      </svg>
      <div className="bp-mobile" role="group" aria-label="Example workflow">
        <div className="inputs">
          <div>
            <Icon name="code" className="icon" />
            Deploy intent
          </div>
          <div className="read-input">
            <Icon name="pulse" className="icon" />
            Live signals
          </div>
        </div>
        <div className="join" aria-hidden="true" />
        <div className="chain-wrap">
          <ol className="chain">
            <li className="mnode runtime-node">
              <svg className="runtime-mobile-art" viewBox="-12 0 284 392" role="img" aria-label="Sariva self-hosted runtime in your environment, container you operate, your secret store, model provider you configure">
                <RuntimeCore id="lifecycle-mobile" />
                <path d="M53 113H-4Q-9 113 -9 118V377Q-9 384 -2 384H19Q24 384 24 389V392" fill="none" stroke="#7894b9" strokeWidth="1.4" />
                <path d="M272 113H208" fill="none" stroke="#1484ae" strokeWidth="1.5" />
              </svg>
            </li>
            <li className="mnode gate">
              <Icon name="shield" className="icon" />
              <div>
                <strong>Team review</strong>
                <small>Human approval required</small>
              </div>
            </li>
            <li className="mnode future">
              <Icon name="git" className="icon" />
              <div>
                <strong>GitOps pipeline</strong>
                <small>Your CI applies approved changes</small>
              </div>
            </li>
            <li className="mnode future">
              <Icon name="kafka" className="icon" />
              <div>
                <strong>Kafka estate</strong>
                <small>Verify actual live state</small>
              </div>
            </li>
          </ol>
          {/* Return route: drawn from Kafka estate back up to Sariva, in the read-only evidence colour. */}
          <span className="return-rail" aria-hidden="true" />
        </div>
        <div className="return-route">
          <span className="return-route-kicker">
            <span aria-hidden="true">↺</span> Return route · read-only evidence
          </span>
          <strong>Kafka live state → Sariva verification</strong>
          <small>Live state is read independently of the pipeline’s apply record.</small>
        </div>
      </div>
      <div className="bp-foot">
        <div className="key">
          <span>
            <i />
            Change path
          </span>
          <span>
            <i className="read" />
            Evidence path
          </span>
        </div>
        <span className="caption">Human approval precedes apply</span>
      </div>
    </div>
  );
}
