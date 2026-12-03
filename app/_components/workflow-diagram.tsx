import { MotionButton } from "./demo-state";
import { Icon } from "./icons";

const MARK = "/sariva-mark.svg";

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
        aria-label="Conceptual workflow: deployment intent and live signals flow into Sariva, which plans changes or investigates evidence; changes pass team review before your GitOps pipeline applies them to the Kafka estate; live-state evidence returns independently"
        className="bp-art"
        role="img"
        viewBox="0 0 620 368"
      >
        <defs>
          <marker id="sv-blueArrow" markerHeight="5" markerWidth="5" orient="auto-start-reverse" refX="8" refY="5" viewBox="0 0 10 10">
            <path d="M0 0L10 5L0 10" fill="#2a48f0" />
          </marker>
          <marker id="sv-readArrow" markerHeight="5" markerWidth="5" orient="auto-start-reverse" refX="8" refY="5" viewBox="0 0 10 10">
            <path d="M0 0L10 5L0 10" fill="#1484ae" />
          </marker>
          <linearGradient id="sv-hubGrad" x2="1" y2="1">
            <stop stopColor="#153a70" />
            <stop offset="1" stopColor="#07111f" />
          </linearGradient>
        </defs>
        <g className="thin">
          <circle cx="252" cy="177" r="96" />
          <circle cx="252" cy="177" r="115" />
          <path d="M252 47V307M123 177H381" />
        </g>
        <path className="line" d="M166 93H176Q184 93 184 101V163Q184 171 192 171H202" markerEnd="url(#sv-blueArrow)" />
        <path className="line" d="M166 257H168Q176 257 176 249V191Q176 183 184 183H202" markerEnd="url(#sv-readArrow)" />
        <path className="flowline" d="M166 93H176Q184 93 184 101V163Q184 171 192 171H202" />
        <path className="feedback" d="M166 257H168Q176 257 176 249V191Q176 183 184 183H202" />
        <path className="line" d="M289 177H327Q347 177 347 149V103H384" markerEnd="url(#sv-blueArrow)" />
        <path className="flowline alt" d="M289 177H327Q347 177 347 149V103H384" />
        <path className="line route-next" d="M466 126V168" markerEnd="url(#sv-blueArrow)" />
        <path className="line route-next" d="M466 221V263" markerEnd="url(#sv-blueArrow)" />
        <path
          d="M384 295H337Q310 295 310 323H94Q66 323 66 299V283"
          fill="none"
          markerEnd="url(#sv-readArrow)"
          stroke="#1484ae"
          strokeWidth="1.5"
        />
        <path className="feedback" d="M384 295H337Q310 295 310 323H94Q66 323 66 299V283" />
        <g>
          <rect className="node-shape" height="56" rx="4" width="146" x="20" y="65" />
          <g className="symbol main-sym" transform="translate(31 78)">
            <path d="M4 1h13l4 4v19H4zM17 1v5h4M8 12h9M8 17h9" />
          </g>
          <text className="label" x="61" y="86">
            Deploy intent
          </text>
          <text className="sub" x="61" y="102">
            Git · config
          </text>
        </g>
        <g>
          <rect className="node-shape" height="56" rx="4" width="146" x="20" y="229" />
          <g className="symbol" transform="translate(31 245)">
            <path d="M0 12h4l4-8 5 16 5-8h6" />
          </g>
          <text className="label" x="61" y="250">
            Live signals
          </text>
          <text className="sub" x="61" y="266">
            Logs · metrics
          </text>
        </g>
        <g>
          <circle cx="252" cy="177" fill="url(#sv-hubGrad)" r="48" stroke="#527bcc" strokeWidth="1.5" />
          <image height="84" href={MARK} width="84" x="210" y="135" />
          <text className="label" textAnchor="middle" x="252" y="241">
            Sariva
          </text>
          <text className="sub" textAnchor="middle" x="252" y="257">
            Plan · investigate
          </text>
        </g>
        <g>
          <rect className="gate-shape" height="53" rx="4" width="164" x="384" y="73" />
          <g className="symbol main-sym" transform="translate(395 87)">
            <path d="M12 1 22 5v7c0 6-10 11-10 11S2 18 2 12V5zM7 12l4 4 6-8" />
          </g>
          <text className="label" x="428" y="94">
            Team review
          </text>
          <text className="sub" x="428" y="111">
            Approval gate
          </text>
        </g>
        <g className="future">
          <rect className="node-shape" height="53" rx="4" width="164" x="384" y="168" />
          <g className="symbol" transform="translate(396 181)">
            <circle cx="4" cy="4" r="3" />
            <circle cx="4" cy="23" r="3" />
            <circle cx="21" cy="4" r="3" />
            <path d="M4 7v13M21 7C21 15 4 13 4 20" />
          </g>
          <text className="label" x="428" y="189">
            GitOps pipeline
          </text>
          <text className="sub" x="428" y="206">
            Your CI applies
          </text>
        </g>
        <g className="future">
          <rect className="node-shape" height="53" rx="4" width="164" x="384" y="263" />
          <g className="symbol" transform="translate(398 278)">
            <circle cx="4" cy="3" r="2.7" />
            <circle cx="4" cy="12" r="2.7" />
            <circle cx="4" cy="21" r="2.7" />
            <circle cx="19" cy="7" r="2.7" />
            <circle cx="19" cy="17" r="2.7" />
            <path d="m7 4 9 2m-9 5 9-3m-9 5 9 3m-9 3 9-2" />
          </g>
          <text className="label" x="428" y="284">
            Kafka estate
          </text>
          <text className="sub" x="428" y="301">
            Live state
          </text>
        </g>
        <text className="tiny" textAnchor="middle" x="210" y="346">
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
            <li className="mnode">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img alt="" src={MARK} />
              <div>
                <strong>Sariva</strong>
                <small>Plan changes or investigate evidence</small>
              </div>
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
