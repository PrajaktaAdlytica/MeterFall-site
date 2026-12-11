import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useId,
  type ReactNode,
} from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { modules, attempts } from "./data";
gsap.registerPlugin(ScrollTrigger);
export const A = "/assets/";
export function Icon({
  name = "arrow",
  className = "",
}: {
  name?: string;
  className?: string;
}) {
  return (
    <img
      className={"icon " + className}
      src={A + "icons/" + name + ".svg"}
      alt=""
      aria-hidden="true"
    />
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="eyebrow-line" />
      {children}
    </p>
  );
}
export function CTA({
  to = "/request-demo",
  children = "Reconcile two workflows",
  secondary = false,
}: {
  to?: string;
  children?: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link className={"button " + (secondary ? "secondary" : "")} to={to}>
      {children}
      <span className="button-arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
export function SectionTitle({
  label,
  title,
  body,
}: {
  label: string;
  title: ReactNode;
  body?: string;
}) {
  return (
    <div className="section-heading reveal">
      <Eyebrow>{label}</Eyebrow>
      <h2>{title}</h2>
      {body && <p className="lead">{body}</p>}
    </div>
  );
}
export function Motion({ enabled }: { enabled: boolean }) {
  const location = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  useEffect(() => {
    const mm = gsap.matchMedia();
    let lenis: Lenis | undefined;
    let ticker: ((time: number) => void) | undefined;
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (!enabled) return;
      lenis = new Lenis({
        duration: 1.1,
        smoothWheel: true,
        syncTouch: false,
        prevent: () => Boolean(document.querySelector("dialog[open]")),
        anchors: { offset: -95 },
      });
      lenis.on("scroll", ScrollTrigger.update);
      ticker = (time) => lenis?.raf(time * 1000);
      gsap.ticker.add(ticker);
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll(".reveal").forEach((el) =>
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 93%", once: true },
        }),
      );
      const sheets = document.querySelectorAll(".hero-sheet");
      if (sheets.length)
        gsap.from(sheets, {
          y: 45,
          rotation: 2,
          opacity: 0,
          duration: 1,
          stagger: 0.13,
          ease: "power3.out",
        });
      return () => {
        if (ticker) gsap.ticker.remove(ticker);
        lenis?.destroy();
      };
    });
    const refresh = () => ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    const hidden = () => (document.hidden ? lenis?.stop() : lenis?.start());
    document.addEventListener("visibilitychange", hidden);
    return () => {
      mm.revert();
      document.removeEventListener("visibilitychange", hidden);
    };
  }, [location.pathname, enabled]);
  return null;
}
export function Header({
  motion,
  onMotion,
}: {
  motion: boolean;
  onMotion: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const location = useLocation();
  useEffect(() => {
    setMenu(false);
    setMobile(false);
  }, [location.pathname]);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setMenu(false);
        setMobile(false);
      }
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (menu || mobile)) {
        setMenu(false);
        setMobile(false);
        ref.current
          ?.querySelector<HTMLButtonElement>(
            mobile
              ? ".mobile-toggle"
              : '.nav-link[aria-controls="product-menu"]',
          )
          ?.focus();
      }
    };
    document.addEventListener("click", close);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", key);
    };
  }, [menu, mobile]);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header" ref={ref}>
        <div className="nav-wrap">
          <Link to="/" className="brand" aria-label="MeterFall home">
            <img
              src={A + "logos/wordmark-primary.svg"}
              alt="MeterFall"
              width="156"
              height="45"
            />
          </Link>
          <button
            className="mobile-toggle"
            aria-label={mobile ? "Close navigation" : "Open navigation"}
            aria-expanded={mobile}
            aria-controls="main-navigation"
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? "Close ×" : "Menu +"}
          </button>
          <nav
            id="main-navigation"
            className={mobile ? "nav mobile-open" : "nav"}
            aria-label="Main navigation"
          >
            <button
              className={"nav-link " + (menu ? "active" : "")}
              aria-expanded={menu}
              aria-controls="product-menu"
              onClick={() => setMenu(!menu)}
            >
              Products <span aria-hidden="true">{menu ? "−" : "+"}</span>
            </button>
            <Link className="nav-link" to="/platform">
              Platform
            </Link>
            <Link className="nav-link" to="/solutions">
              Solutions
            </Link>
            <Link className="nav-link" to="/resources">
              Resources
            </Link>
            <Link className="nav-link" to="/pricing">
              Pricing
            </Link>
            <div className="nav-actions">
              <button
                className="motion-toggle"
                onClick={onMotion}
                aria-label={motion ? "Turn motion off" : "Turn motion on"}
                aria-pressed={motion}
                title="Motion preference"
              >
                {motion ? "Ⅱ" : "▷"}
              </button>
              <Link className="sign-link" to="/sign-in">
                Sign in
              </Link>
              <CTA>Request a review</CTA>
            </div>
          </nav>
        </div>
        {menu && (
          <div id="product-menu" className="mega-menu">
            <div className="mega-intro">
              <Eyebrow>The Action suite</Eyebrow>
              <h3>
                Five jobs.
                <br />
                One decision record.
              </h3>
              <Link to="/products" className="text-link">
                Explore the suite <span>→</span>
              </Link>
              <small>Proposed product modules</small>
            </div>
            <div className="mega-products">
              {modules.map((m) => (
                <Link key={m.slug} to={"/products/" + m.slug}>
                  <span className={"mini-icon " + m.color}>
                    <Icon name={m.icon} />
                  </span>
                  <div>
                    <strong>{m.name}</strong>
                    <small>{m.job}</small>
                  </div>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div>
            <Eyebrow>From evidence to a decision</Eyebrow>
            <h2>
              Make the next move
              <br />
              <em>with context.</em>
            </h2>
          </div>
          <CTA>Reconcile two workflows</CTA>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src={A + "logos/mark-reverse.svg"}
              alt="MeterFall monogram"
              width="72"
              height="70"
            />
            <p>Cost. Quality. Context.</p>
            <small>
              An agent cost reconciliation
              <br />
              and policy workbench concept.
            </small>
          </div>
          <div>
            <span className="footer-label">Products</span>
            {modules.map((m) => (
              <Link to={"/products/" + m.slug} key={m.slug}>
                {m.name}
              </Link>
            ))}
          </div>
          <div>
            <span className="footer-label">Explore</span>
            <Link to="/platform">Platform</Link>
            <Link to="/problem">Why MeterFall</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/results">Evidence & evaluation</Link>
            <Link to="/pricing">Pricing</Link>
          </div>
          <div>
            <span className="footer-label">Company</span>
            <Link to="/company">Our approach</Link>
            <Link to="/team">Team</Link>
            <Link to="/resources">Resources</Link>
            <Link to="/trust">Trust & boundaries</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/request-demo">Request a review</Link>
            <address className="company-address">
              29 Tran Quang Dieu Extended St., Ward 13, Dist. 10<br />
              Ho Chi Minh City<br />
              Vietnam
            </address>
          </div>
          <div>
            <span className="footer-label">Find MeterFall</span>
            <div
              className="social-inactive"
              aria-label="LinkedIn profile not yet configured"
            >
              <Icon name="social-linkedin" />
              LinkedIn <small>Coming soon</small>
            </div>
            <div
              className="social-inactive"
              aria-label="Crunchbase profile not yet configured"
            >
              <Icon name="social-crunchbase" />
              Crunchbase <small>Coming soon</small>
            </div>
            <Link to="/sign-in">Workspace access ↗</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} MeterFall · Concept preview</span>
          <div>
            <Link to="/legal/privacy">Privacy</Link>
            <Link to="/legal/terms">Terms</Link>
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export function FinalCTA({
  title = (
    <>
      Bring the evidence.
      <br />
      <em>Find your next move.</em>
    </>
  ),
}: {
  title?: ReactNode;
}) {
  return (
    <section className="final-cta">
      <div className="wrap reveal">
        <div>
          <Eyebrow>Your next decision</Eyebrow>
          <h2>{title}</h2>
          <p>
            Start with two agent workflows and the cost question behind them.
          </p>
          <CTA />
        </div>
        <div className="cta-evidence-art">
          <div className="cta-art-caption"><span>FROM WORKFLOW TO REVIEW</span><span>01 → 02</span></div>
          <svg viewBox="0 0 480 330" role="img" aria-labelledby="cta-evidence-title">
            <title id="cta-evidence-title">Two workflows connect execution, outcome and invoice evidence to one shared review.</title>
            <g className="cta-art-lines" fill="none">
              <path d="M126 96H156Q168 96 168 108V153H210" />
              <path d="M126 242H156Q168 242 168 230V177H210" />
            </g>
            <g className="cta-art-source">
              <rect x="14" y="43" width="112" height="106" rx="13" />
              <text x="30" y="69" className="cta-svg-label">WORKFLOW A</text>
              <path d="M32 92H106M32 108H85M32 124H96" />
              <circle cx="105" cy="69" r="3" />
            </g>
            <g className="cta-art-source cta-art-source-b">
              <rect x="14" y="189" width="112" height="106" rx="13" />
              <text x="30" y="215" className="cta-svg-label">WORKFLOW B</text>
              <path d="M32 238H96M32 254H106M32 270H77" />
              <circle cx="105" cy="215" r="3" />
            </g>
            <g className="cta-art-record">
              <rect x="210" y="25" width="252" height="284" rx="16" />
              <image href={A + "logos/mark-plum.svg"} x="232" y="47" width="34" height="34" />
              <text x="280" y="60" className="cta-svg-label">SHARED REVIEW</text>
              <text x="280" y="78" className="cta-svg-small">The context, together.</text>
              <path d="M232 99H440" className="cta-art-rule" />
              {["Execution", "Outcome", "Invoice"].map((label, i) => (
                <g key={label} transform={`translate(232 ${119 + i * 45})`}>
                  <circle cx="9" cy="9" r="9" className="cta-art-dot" />
                  <path d="M5 9L8 12L13 6" className="cta-art-check" />
                  <text x="30" y="14" className="cta-svg-row">{label}</text>
                  <path d="M158 9H206" className="cta-art-rule" />
                </g>
              ))}
              <rect x="232" y="258" width="208" height="29" rx="6" className="cta-art-summary" />
              <text x="248" y="277" className="cta-svg-small">One question worth answering.</text>
            </g>
          </svg>
          <div className="cta-art-footnote">Connect the evidence. Make the question clear.</div>
        </div>
      </div>
    </section>
  );
}
export function Disclosure() {
  return (
    <span className="sample-label">
      <span />
      Interactive concept · synthetic data
    </span>
  );
}
export function Folio() {
  return (
    <div
      className="hero-folio"
      role="img"
      aria-label="Interactive cost record showing $0.42 across five attempts, an outcome review and invoice allocation"
    >
      <svg
        className="folio-connectors"
        viewBox="0 0 600 550"
        aria-hidden="true"
      >
        <path
          className="draw-path"
          d="M150 95H505V390H405M100 260H465V485H260"
        />
        <circle cx="505" cy="95" r="5" />
        <circle cx="260" cy="485" r="5" />
      </svg>
      <div className="hero-sheet back-sheet">
        <span className="sheet-tab">Invoice</span>
        <div className="sheet-caption">Current batch</div>
        <strong>$1.80</strong>
        <div className="mini-bars">
          <i />
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="hero-sheet middle-sheet">
        <span className="sheet-tab">Outcome review</span>
        <div className="sheet-caption">Candidate policy</div>
        <div className="outcome-row">
          <span>Grounded answer</span>
          <span className="tag matched">✓ Pass</span>
        </div>
        <div className="outcome-row">
          <span>Complete context</span>
          <span className="tag review">! Review</span>
        </div>
      </div>
      <div className="hero-sheet front-sheet">
        <div className="sheet-top">
          <img src={A + "logos/mark-primary.svg"} alt="" />
          <span>
            DECISION RECORD
            <br />
            MF / 318
          </span>
          <span className="sheet-dot" />
        </div>
        <h3>
          A task with
          <br />
          <em>its evidence.</em>
        </h3>
        <div className="task-row">
          <span>ticket-318</span>
          <span className="tag matched">Observed</span>
        </div>
        <div className="hero-cost">
          <strong>$0.42</strong>
          <span>
            5 attempts
            <br />
            including 2 retries
          </span>
        </div>
        <div className="cost-line">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="sheet-bottom">
          <span>TRACE → REVIEW → RECONCILE</span>
          <Icon name="arrow" />
        </div>
      </div>
      <div className="floating-annotation">
        <span className="annotation-dot" />
        Unallocated amounts stay visible.
      </div>
    </div>
  );
}
function money(n: number) {
  return "$" + n.toFixed(2);
}
export function ProductDemo({
  mode = "desk",
  compact = false,
}: {
  mode?: string;
  compact?: boolean;
}) {
  const controlId = useId();
  const [cap, setCap] = useState(0.42);
  const [candidate, setCandidate] = useState("baseline");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState("A1");
  const [compare, setCompare] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const allowed = attempts.filter(
    (_, i) =>
      attempts.slice(0, i + 1).reduce((sum, a) => sum + a.cost, 0) <=
      cap + 0.00001,
  ).length;
  return (
    <div className={"demo-window " + (compact ? "compact" : "")}>
      <div className="demo-toolbar">
        <div>
          <span className="demo-dot" />
          <strong>Decision workspace</strong>
        </div>
        <span className="mono">ticket-318</span>
      </div>
      <div className="demo-body">
        <Disclosure />
        {mode === "desk" && (
          <>
            <div className="demo-heading">
              <h3>Task ledger</h3>
              <span className="metric">
                $0.42<small>attributed · USD</small>
              </span>
            </div>
            <div className="ledger-list">
              {attempts.map((a) => (
                <button
                  key={a.id}
                  className={
                    "ledger-item " + (selected === a.id ? "selected" : "")
                  }
                  aria-pressed={selected === a.id}
                  onClick={() => setSelected(a.id)}
                >
                  <span
                    className={
                      "attempt-dot " + (a.kind === "Retry" ? "retry" : "")
                    }
                  >
                    {a.id}
                  </span>
                  <span>
                    {a.label}
                    <small>
                      {a.kind} · source MF-{a.id}
                    </small>
                  </span>
                  <b>{money(a.cost)}</b>
                </button>
              ))}
            </div>
            <div className="source-strip" role="status" aria-live="polite">
              <Icon name="info" />
              <span>
                Source MF-{selected}:{" "}
                {attempts.find((a) => a.id === selected)?.label} ·{" "}
                {money(attempts.find((a) => a.id === selected)?.cost ?? 0)}.
                Included in the task total.
              </span>
            </div>
          </>
        )}
        {mode === "review" && (
          <>
            <div className="demo-heading">
              <h3>Task budget</h3>
              <span className="metric">
                {money(cap)}
                <small>proposed cap · USD</small>
              </span>
            </div>
            <label className="range-label" htmlFor={"budget-" + controlId}>
              Simulate a cap
              <input
                id={"budget-" + controlId}
                type="range"
                min="0.20"
                max="0.60"
                step="0.02"
                value={cap}
                onChange={(e) => setCap(Number(e.target.value))}
              />
              <span>
                $0.20 <b>$0.60</b>
              </span>
            </label>
            <div className="attempt-track">
              {attempts.map((a, i) => (
                <div key={a.id} className={i < allowed ? "allowed" : "blocked"}>
                  <span>{a.id}</span>
                  <i />
                  {money(a.cost)}
                </div>
              ))}
              <div className={cap >= 0.5 ? "allowed" : "blocked"}>
                <span>A6</span>
                <i />
                $0.08
              </div>
            </div>
            <div
              className={"budget-result " + (cap >= 0.5 ? "matched" : "review")}
            >
              <Icon name={cap >= 0.5 ? "check" : "lock"} />
              <div>
                <strong>
                  {cap >= 0.5
                    ? "Sixth attempt fits the simulated cap."
                    : `Attempt ${allowed < 5 ? allowed + 1 : 6} stops at the proposed boundary.`}
                </strong>
                <p>
                  Simulation only. The outcome of a blocked call is unknown.
                </p>
              </div>
            </div>
          </>
        )}
        {mode === "proof" && (
          <>
            <div className="demo-heading">
              <h3>Quality comes first.</h3>
              <span className="mono">3 criteria</span>
            </div>
            <div
              className="segmented"
              role="group"
              aria-label="Candidate policy"
            >
              <button
                onClick={() => setCandidate("baseline")}
                aria-pressed={candidate === "baseline"}
              >
                Baseline · $0.42
              </button>
              <button
                onClick={() => setCandidate("economy")}
                aria-pressed={candidate === "economy"}
              >
                Economy · $0.26
              </button>
            </div>
            <div className="rubric-list">
              {["Grounded facts", "Required fields", "Complete context"].map(
                (t, i) => (
                  <div key={t}>
                    <span>{t}</span>
                    <span
                      className={
                        "tag " +
                        (candidate === "economy" && i === 2
                          ? "failed"
                          : "matched")
                      }
                    >
                      {candidate === "economy" && i === 2
                        ? "× Failed"
                        : "✓ Passed"}
                    </span>
                  </div>
                ),
              )}
            </div>
            <div className="quality-decision">
              <Icon name={candidate === "economy" ? "warning" : "check"} />
              <strong>
                {candidate === "economy"
                  ? "Lower sample cost. Quality floor missed."
                  : "Baseline meets this sample rubric."}
              </strong>
            </div>
            <p className="fineprint">
              One fictional task. No production savings or quality claim.
            </p>
          </>
        )}
        {mode === "signal" && (
          <>
            <div className="demo-heading">
              <h3>Two paths. Shared criteria.</h3>
              <button
                className="small-control"
                aria-pressed={compare}
                onClick={() => setCompare(!compare)}
              >
                {compare ? "Hide" : "Show"} candidate
              </button>
            </div>
            <div className="comparison-lanes">
              <div>
                <span className="mono">BASELINE</span>
                <div className="comparison-line" />
                <strong>$0.42</strong>
                <p>3 / 3 criteria pass</p>
                <span className="tag matched">✓ Retain baseline</span>
              </div>
              {compare && (
                <div className="candidate-lane">
                  <span className="mono">CANDIDATE</span>
                  <div className="comparison-line" />
                  <strong>$0.26</strong>
                  <p>2 / 3 criteria pass</p>
                  <span className="tag failed">× Reject candidate</span>
                </div>
              )}
            </div>
            <p className="fineprint">
              Paired synthetic comparison · n = 1 · live workflow unchanged
            </p>
          </>
        )}
        {mode === "report" && (
          <>
            <div className="demo-heading">
              <h3>Invoice allocation</h3>
              <span className="metric">
                $1.80<small>batch total · USD</small>
              </span>
            </div>
            <div
              className="allocation-bar"
              role="img"
              aria-label="Batch allocation: 0.42 dollars matched and 1.38 dollars unallocated"
            >
              <span />
              <i />
            </div>
            <div
              className="segmented"
              role="group"
              aria-label="Allocation filter"
            >
              {["all", "matched", "unallocated"].map((t) => (
                <button
                  key={t}
                  aria-pressed={filter === t}
                  onClick={() => setFilter(t)}
                >
                  {t[0].toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
            <table className="invoice-table">
              <caption className="sr-only">
                Synthetic invoice batch allocations in US dollars
              </caption>
              <thead>
                <tr>
                  <th scope="col">Allocation</th>
                  <th scope="col">USD</th>
                  <th scope="col">State</th>
                </tr>
              </thead>
              <tbody>
                {filter !== "unallocated" && (
                  <tr>
                    <th scope="row">ticket-318</th>
                    <td>$0.42</td>
                    <td>
                      <span className="tag matched">✓ Matched</span>
                    </td>
                  </tr>
                )}
                {filter !== "matched" && (
                  <tr>
                    <th scope="row">Remainder</th>
                    <td>$1.38</td>
                    <td>
                      <span className="tag review">! Unallocated</span>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
            <p className="fineprint">
              Matched + unallocated = batch total. Unknowns are not assigned
              silently.
            </p>
          </>
        )}
        {!compact && (
          <div className="demo-actions">
            <button
              className="text-link"
              onClick={() => dialog.current?.showModal()}
            >
              Inspect evidence <span>↗</span>
            </button>
            <a
              className="small-control"
              href="/assets/meterfall-synthetic-task.csv"
              download="meterfall-synthetic-task.csv"
            >
              <Icon name="download" />
              Export sample CSV
            </a>
          </div>
        )}
      </div>
      <div className="demo-bottom">
        <span className="mono">MF / EVIDENCE RECORD</span>
        <span>Concept preview</span>
      </div>
      <dialog
        ref={dialog}
        className="evidence-dialog"
        aria-labelledby={controlId + "-evidence-title"}
        data-lenis-prevent
      >
        <button
          className="close-dialog"
          onClick={() => dialog.current?.close()}
          aria-label="Close evidence"
        >
          ×
        </button>
        <Eyebrow>Synthetic evidence / MF-318</Eyebrow>
        <h3 id={controlId + "-evidence-title"}>The source stays attached.</h3>
        <p>
          Five attempts include two retries. Attributed task cost is $0.42; the
          invoice batch is $1.80, with $1.38 unallocated.
        </p>
        <p>
          The economy candidate fails complete context. The sample supports a
          review decision, not a production outcome claim.
        </p>
        <button className="button" onClick={() => dialog.current?.close()}>
          Return to the record <span>→</span>
        </button>
      </dialog>
    </div>
  );
}
export function Story({ motion }: { motion: boolean }) {
  const [stage, setStage] = useState(0);
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!motion || !ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const desktopPin = window.matchMedia("(min-width: 1000px) and (min-height: 820px)").matches;
    const updateStage = (self: ScrollTrigger) => {
      const next = Math.min(2, Math.floor(self.progress * 3));
      setStage((current) => current === next ? current : next);
    };
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: desktopPin ? "top 86px" : "top 60%",
      end: desktopPin ? "+=1150" : "bottom 40%",
      pin: desktopPin,
      pinSpacing: desktopPin,
      onUpdate: updateStage,
      onRefresh: updateStage,
      invalidateOnRefresh: true,
    });
    const fill = gsap.fromTo(
      ".story-track-fill",
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: desktopPin ? "top 86px" : "top 60%",
          end: desktopPin ? "+=1150" : "bottom 40%",
          scrub: true,
        },
      },
    );
    return () => {
      trigger.kill();
      fill.scrollTrigger?.kill();
      fill.kill();
    };
  }, [motion]);
  const labels = [
    "Follow the task.",
    "Review the outcome.",
    "Reconcile the invoice.",
  ];
  const descriptions = [
    "Five attempts, including two retries. Read the source behind each amount.",
    "The economy candidate costs less in this sample. It still fails the required context criterion.",
    "Match $0.42 of task evidence to a $1.80 invoice batch. Keep the $1.38 remainder visible.",
  ];
  return (
    <section className="decision-story" ref={ref} id="decision-story">
      <div className="wrap story-layout">
        <div className="story-copy">
          <Eyebrow>The decision, unfolded</Eyebrow>
          <h2>
            One record.
            <br />
            <em>More context.</em>
          </h2>
          <div
            className="story-tabs"
            role="group"
            aria-label="Decision story stage"
          >
            <div className="story-track">
              <i className="story-track-fill" />
            </div>
            {labels.map((t, i) => (
              <button
                key={t}
                aria-pressed={stage === i}
                onClick={() => setStage(i)}
              >
                <span>0{i + 1}</span>
                <div>
                  <strong>{t}</strong>
                  <p>{descriptions[i]}</p>
                </div>
              </button>
            ))}
          </div>
          <a className="text-link" href="#action-suite">
            Skip to the suite <span>↓</span>
          </a>
        </div>
        <div className="story-visual" aria-live="polite">
          <span className="story-caption">
            FIG. 02 /{" "}
            {["ATTRIBUTION", "QUALITY REVIEW", "INVOICE CONTEXT"][stage]}
          </span>
          <ProductDemo key={stage} mode={["desk", "proof", "report"][stage]} />
          <p className="story-note">
            Select a stage or scroll to follow the evidence.
          </p>
        </div>
      </div>
    </section>
  );
}
export function FAQ({ items }: { items: [string, string][] }) {
  return (
    <div className="faq-list">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
export function PageHero({
  label,
  className = "",
  ctaLabel = "Reconcile two workflows",
  ctaTo = "/request-demo",
  title,
  body,
  color = "paper",
  visual,
}: {
  label: string;
  className?: string;
  ctaLabel?: string;
  ctaTo?: string;
  title: ReactNode;
  body: string;
  color?: string;
  visual?: ReactNode;
}) {
  return (
    <section className={"page-hero " + color + " " + className}>
      <div className={"wrap " + (visual ? "split-hero" : "")}>
        <div className="reveal">
          <Eyebrow>{label}</Eyebrow>
          <h1>{title}</h1>
          <p className="lead">{body}</p>
          <CTA to={ctaTo}>{ctaLabel}</CTA>
        </div>
        {visual && <div className="page-hero-visual reveal">{visual}</div>}
      </div>
    </section>
  );
}
