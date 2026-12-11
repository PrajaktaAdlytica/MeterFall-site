import { StartupTeam } from "./StartupTeam";
import { useState, useRef, useLayoutEffect, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { modules, articles } from "./data";
import {
  A,
  CTA,
  Eyebrow,
  SectionTitle,
  ProductDemo,
  Story,
  Folio,
  FAQ,
  FinalCTA,
  Icon,
  PageHero,
  Disclosure,
} from "./ui";
import { CostBreakdown, ProcessVisual } from "./visuals";
import { PlatformHeroScene, SolutionsHeroScene, PricingHeroScene, ResourcesHeroScene } from "./HeroScenes";
export function Home({ motion }: { motion: boolean }) {
  const [persona, setPersona] = useState("platform");
  const evidenceRef = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!motion || !evidenceRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = evidenceRef.current.querySelectorAll<HTMLElement>(".evidence-motion");
    const context = gsap.context(() => {
      cards.forEach((card) => {
        gsap.fromTo(card, { y: 24, opacity: 0.5 }, {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: card, start: "top 90%", end: "top 58%", scrub: true },
        });
      });
    }, evidenceRef);
    return () => context.revert();
  }, [motion]);
  return (
    <>
      <section className="home-hero">
        <div className="hero-contours" aria-hidden="true" />
        <div className="wrap hero-layout">
          <div className="hero-copy">
            <p className="funding-announcement">MeterFall has secured venture capital funding. More details coming soon.</p>
            <Eyebrow>A clearer view of agent spend</Eyebrow>
            <h1>
              Every decision
              <br />
              leaves <em>evidence.</em>
            </h1>
            <p className="lead">
              Follow the cost of one agent task.
              <br />
              Then decide what should run next.
            </p>
            <p className="hero-description">
              An agent cost reconciliation and policy workbench, designed for
              engineering and finance to review together.
            </p>
            <div className="hero-actions">
              <CTA />
              <a className="text-link" href="#decision-story">
                Explore the story <span>↓</span>
              </a>
            </div>
            <span className="concept-note">
              <i />
              Research-stage concept · explore the interactive preview
            </span>
          </div>
          <Folio />
        </div>
        <div className="hero-base wrap">
          <span className="mono">
            COST IS A NUMBER. CONTEXT IS THE DIFFERENCE.
          </span>
          <a href="#problem-chapter" aria-label="Scroll to the problem chapter">
            <span>Scroll to unfold</span>↓
          </a>
        </div>
      </section>
      <section className="audience-strip">
        <div className="wrap">
          <span>Built around a shared question</span>
          <strong>What did this task cost?</strong>
          <Icon name="arrow" />
          <strong>Was the outcome worth it?</strong>
          <Icon name="arrow" />
          <strong>What can the invoice explain?</strong>
        </div>
      </section>
      <section id="problem-chapter" className="section problem-chapter">
        <div className="wrap problem-layout">
          <SectionTitle
            label="01 / The missing context"
            title={
              <>
                The bill tells one story.
                <br />
                <em>The task tells another.</em>
              </>
            }
            body="A cost total is a starting point. The harder question is which attempts produced a useful result—and how that evidence relates to the bill."
          />
          <div className="fragment-scene reveal">
            <div className="fragment trace-fragment">
              <span className="mono">EXECUTION TRACE</span>
              <strong>ticket-318</strong>
              <div className="trace-dashes">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <span>5 attempts / 2 retries</span>
            </div>
            <div className="missing-join">
              <span>?</span>
              <small>Context to reconcile</small>
            </div>
            <div className="fragment invoice-fragment">
              <span className="mono">INVOICE BATCH</span>
              <strong>$1.80</strong>
              <p>
                Billing period
                <br />
                Source line items
                <br />
                Unallocated amounts
              </p>
            </div>
          </div>
          <Link className="text-link" to="/problem">
            Explore the missing context <span>↗</span>
          </Link>
        </div>
      </section>
      <Story motion={motion} />
      <section className="section suite-section" id="action-suite">
        <div className="wrap">
          <div className="heading-row">
            <SectionTitle
              label="02 / The Action suite"
              title={
                <>
                  Five responsibilities.
                  <br />
                  <em>One coherent review.</em>
                </>
              }
              body="A proposed suite that gives each question its own workspace."
            />
            <Link className="text-link" to="/products">
              Explore all products <span>↗</span>
            </Link>
          </div>
          <div className="suite-bento">
            {modules.map((m, i) => (
              <Link
                className={"suite-card " + m.color + " suite-" + i + " reveal"}
                to={"/products/" + m.slug}
                key={m.slug}
              >
                <div className="suite-card-top">
                  <span className="mono">
                    0{i + 1} / {m.job}
                  </span>
                  <Icon name={m.icon} />
                </div>
                <div className="suite-art">
                  {i === 0 ? (
                    <div className="mini-ledger">
                      {["Task", "Model", "Tool", "Retry"].map((s, j) => (
                        <div key={s}>
                          <span>{s}</span>
                          <i style={{ width: 85 - j * 16 + "%" }} />
                          <b>{["$0.42", "$0.16", "$0.08", "$0.18"][j]}</b>
                        </div>
                      ))}
                    </div>
                  ) : i === 1 ? (
                    <div className="mini-cap">
                      <span>$0.42 / proposed cap</span>
                      <div>
                        <i />
                        <b>STOP</b>
                      </div>
                    </div>
                  ) : i === 2 ? (
                    <div className="mini-rubric">
                      <span>
                        Grounded facts <b>✓</b>
                      </span>
                      <span>
                        Complete context <b>×</b>
                      </span>
                    </div>
                  ) : i === 3 ? (
                    <div className="mini-comparison">
                      <div>
                        Baseline <i />
                      </div>
                      <div>
                        Candidate <i />
                      </div>
                    </div>
                  ) : (
                    <div className="mini-allocation">
                      <strong>$1.80</strong>
                      <div>
                        <i />
                        <span />
                      </div>
                      <span>$0.42 matched · $1.38 unallocated</span>
                    </div>
                  )}
                </div>
                <div className="suite-card-bottom">
                  <div>
                    <h3>{m.name}</h3>
                    <p>{m.tag}</p>
                  </div>
                  <span className="circle-arrow">↗</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="fineprint">
            Proposed modules · visuals use the same synthetic decision record.
          </p>
        </div>
      </section>
      <section className="section shared-review">
        <div className="wrap">
          <SectionTitle
            label="03 / A shared decision"
            title={
              <>
                Different questions.
                <br />
                <em>The same evidence.</em>
              </>
            }
          />
          <div className="perspective-layout">
            <div className="perspective-copy">
              <div
                className="segmented"
                role="group"
                aria-label="Review perspective"
              >
                <button
                  aria-pressed={persona === "platform"}
                  onClick={() => setPersona("platform")}
                >
                  Platform team
                </button>
                <button
                  aria-pressed={persona === "finance"}
                  onClick={() => setPersona("finance")}
                >
                  Finance team
                </button>
              </div>
              <h3>
                {persona === "platform"
                  ? "See what happened inside the task."
                  : "See what belongs to the bill."}
              </h3>
              <p>
                {persona === "platform"
                  ? "Read the execution tree, inspect retries and evaluate a policy against its outcome rubric."
                  : "Review allocated cost, inspect invoice evidence and keep unresolved amounts in a visible bucket."}
              </p>
              <Link className="text-link" to="/solutions">
                Find your workflow <span>↗</span>
              </Link>
            </div>
            <div className="perspective-visual reveal">
              <div className="role-label">
                <Icon name={persona === "platform" ? "layers" : "receipt"} />
                {persona === "platform"
                  ? "Execution → Outcome"
                  : "Invoice → Allocation"}
              </div>
              <ProductDemo
                key={persona}
                mode={persona === "platform" ? "desk" : "report"}
                compact
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section evidence-chapter" ref={evidenceRef}>
        <div className="wrap">
          <div className="evidence-heading reveal">
            <Eyebrow>04 / Evidence before claims</Eyebrow>
            <h2>
              The unknown belongs
              <br />
              <em>in the record.</em>
            </h2>
            <p className="lead">
              A good review makes its boundaries visible. It keeps unallocated
              cost, failed criteria and unobserved outcomes in the conversation.
            </p>
          </div>
          <div className="evidence-panels">
            <article className="evidence-panel evidence-motion">
              <span className="mono">01 / ALLOCATION</span>
              <strong>$1.38</strong>
              <span className="tag review">! Unallocated</span>
              <p>
                A balance to investigate.
                <br />
                Not a number to disappear.
              </p>
            </article>
            <article className="evidence-panel evidence-motion">
              <span className="mono">02 / QUALITY</span>
              <div className="evidence-checks">
                <span>
                  Grounded facts <b>✓</b>
                </span>
                <span>
                  Required fields <b>✓</b>
                </span>
                <span>
                  Complete context <b>×</b>
                </span>
              </div>
              <p>
                The cheaper candidate still
                <br />
                needs to pass the rubric.
              </p>
            </article>
            <article className="evidence-panel evidence-motion">
              <span className="mono">03 / DECISION</span>
              <Icon name="review" />
              <h3>Retain the baseline.</h3>
              <p>
                A sample decision supported
                <br />
                by its visible evidence.
              </p>
            </article>
          </div>
          <Link className="text-link" to="/results">
            Inspect the evaluation <span>↗</span>
          </Link>
          <span className="fineprint">
            Illustrative evaluation · n = 1 synthetic task
          </span>
        </div>
      </section>
      <section className="section approach-section">
        <div className="wrap approach-layout">
          <div className="editorial-image reveal">
            <img
              src={A + "editorial-folio.webp"}
              alt="An open paper folio with evidence sheets on a lilac desk"
              width="1400"
              height="933"
              loading="lazy"
            />
          </div>
          <div className="approach-copy reveal">
            <Eyebrow>05 / Start with a useful question</Eyebrow>
            <h2>
              A smaller scope.
              <br />
              <em>A clearer next move.</em>
            </h2>
            <p className="lead">
              Begin with two workflows, available exports and a question worth
              reconciling.
            </p>
            <ol className="approach-steps">
              <li>
                <span>01</span>
                <div>
                  <strong>Bring the evidence.</strong>
                  <p>Task traces and invoice context, shared with consent.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <strong>Agree what good means.</strong>
                  <p>Allocation criteria and the workflow’s quality floor.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Review one proposed change.</strong>
                  <p>
                    A decision engineering and finance can examine together.
                  </p>
                </div>
              </li>
            </ol>
            <CTA to="/pricing" secondary>
              Explore the engagement
            </CTA>
          </div>
        </div>
      </section>
      <section className="section faq-section">
        <div className="wrap faq-layout">
          <SectionTitle
            label="A few useful answers"
            title={
              <>
                Clarity starts
                <br />
                <em>with the questions.</em>
              </>
            }
          />
          <FAQ items={commonFAQ} />
        </div>
      </section>
      <StartupTeam />
      <FinalCTA />
    </>
  );
}
const commonFAQ: [string, string][] = [
  [
    "Is MeterFall available as a live product?",
    "MeterFall is currently a research-stage product concept. This website includes an interactive synthetic preview; it does not connect to live agent workflows.",
  ],
  [
    "How does it relate to a gateway or tracing tool?",
    "The proposed workflow begins with consented exports from your existing tooling. Compatibility and the value beyond existing reports need to be evaluated for each workflow.",
  ],
  [
    "What should we bring to a review?",
    "Two representative workflows, the cost question you want to answer, and an explanation of the trace and invoice exports available to you. Do not upload sensitive records into this preview.",
  ],
  [
    "Does the preview demonstrate real savings?",
    "No. The numbers belong to a fictional task and invoice batch. A lower sample cost is not a savings claim; the cheaper candidate in the sample fails a quality criterion.",
  ],
];
export function Products() {
  return (
    <>
      <PageHero
        label="The Action suite"
        title={
          <>
            Every question
            <br />
            <em>has its workspace.</em>
          </>
        }
        body="Five proposed products connect task cost, policy decisions and invoice context. Each owns a distinct part of the review."
        color="lilac"
      />
      <section className="section">
        <div className="wrap product-catalog">
          {modules.map((m, i) => (
            <article
              className={"catalog-row " + m.color + " reveal"}
              key={m.slug}
            >
              <div>
                <Eyebrow>
                  0{i + 1} / {m.job}
                </Eyebrow>
                <h2>{m.name}</h2>
                <p className="lead">{m.description}</p>
                <CTA to={"/products/" + m.slug} secondary>
                  Explore {m.name}
                </CTA>
              </div>
              <div className="catalog-art">
                <ProductDemo mode={m.slug.replace("action-", "")} compact />
              </div>
            </article>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Product() {
  const { slug } = useParams();
  const m = modules.find((m) => m.slug === slug);
  if (!m) return <NotFound />;
  const mode = m.slug.replace("action-", "");
  return (
    <>
      <PageHero
        label={"The Action suite / " + m.name}
        title={
          <>
            {m.headline.split("\n")[0]}
            <br />
            <em>{m.headline.split("\n")[1]}</em>
          </>
        }
        body={m.description}
        color={m.color}
        visual={<ProductDemo mode={mode} />}
      />
      <section className="section product-method">
        <div className="wrap">
          <SectionTitle
            label={"Inside " + m.name}
            title={
              <>
                A process you
                <br />
                <em>can inspect.</em>
              </>
            }
          />
          <div className="process-rail">
            {m.steps.map((s, i) => (
              <article key={s} className="process-step reveal">
                <span className="process-number">0{i + 1}</span>
                <h3>{s}</h3>
                <p>
                  {
                    [
                      m.inputs,
                      "Keep source relationships and exceptions visible in the decision record.",
                      m.boundary,
                    ][i]
                  }
                </p>
                <ProcessVisual mode={mode} stage={i} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        className={
          "section product-detail " + (m.color === "night" ? "lilac" : m.color)
        }
      >
        <div className="wrap split">
          <div className="reveal">
            <Eyebrow>From the record to the decision</Eyebrow>
            <h2>
              {m.tag}
              <br />
              <em>Keep the context.</em>
            </h2>
            <p className="lead">{m.boundary}</p>
            <Link className="text-link" to="/trust">
              Review the product boundaries <span>↗</span>
            </Link>
          </div>
          <img
            className="diagram-asset reveal"
            src={A + "diagrams/" + m.diagram}
            alt={m.job + " workflow diagram"}
            width="900"
            height="520"
            loading="lazy"
          />
        </div>
      </section>
      <section className="section">
        <div className="wrap faq-layout">
          <SectionTitle
            label="Before you begin"
            title={
              <>
                The inputs matter.
                <br />
                <em>So do the limits.</em>
              </>
            }
          />
          <FAQ
            items={[
              [`What does ${m.name} need?`, m.inputs],
              [
                "What is implemented in this preview?",
                "The controls update a synthetic record locally in your browser. No provider calls, uploads, live enforcement or authentication are connected.",
              ],
              [
                "How does this connect to the suite?",
                "The shared task record carries execution evidence, outcome criteria and invoice context across all five proposed modules.",
              ],
            ]}
          />
        </div>
      </section>
      <section className="related-products">
        <div className="wrap">
          <Eyebrow>Continue through the suite</Eyebrow>
          <div>
            {modules
              .filter((x) => x.slug !== m.slug)
              .map((x) => (
                <Link to={"/products/" + x.slug} key={x.slug}>
                  <Icon name={x.icon} />
                  <span>
                    {x.name}
                    <small>{x.job}</small>
                  </span>
                  <b>↗</b>
                </Link>
              ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Platform() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <PageHero
        label="The shared platform"
        className="platform-hero"
        ctaLabel="Explore the Action suite"
        ctaTo="#platform-responsibilities"
        title={
          <>
            One record.
            <br />
            <em>Five perspectives.</em>
          </>
        }
        body="Execution evidence, quality criteria and invoice context stay together. Each proposed module reads a different part of the same decision."
        visual={<PlatformHeroScene selected={selected} onSelect={setSelected} />}
      />
      <section className="section lilac" id="platform-responsibilities">
        <div className="wrap">
          <SectionTitle
            label="The evidence architecture"
            title={
              <>
                Follow a responsibility.
                <br />
                <em>Keep the record.</em>
              </>
            }
          />
          <div className="platform-map">
            <div className="platform-hub">
              <span className="platform-hub-label">SHARED RECORD</span>
              <div className="platform-hub-main">
                <img src={A + "logos/mark-plum.svg"} alt="" />
                <div>
                  <strong>Decision record</strong>
                  <span>ticket-318</span>
                </div>
              </div>
              <div className="platform-hub-flow" aria-label="Task to outcome to invoice">
                <span>Task</span><i>→</i><span>Outcome</span><i>→</i><span>Invoice</span>
              </div>
            </div>
            <div
              className="platform-nodes"
              role="group"
              aria-label="Platform responsibility"
            >
              {modules.map((m, i) => (
                <button
                  key={m.slug}
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                >
                  <span>0{i + 1}</span>
                  <Icon name={m.icon} />
                  <strong>{m.name}</strong>
                  <small>{m.job}</small>
                </button>
              ))}
            </div>
          </div>
          <div className="platform-detail">
            <div>
              <Eyebrow>{modules[selected].name}</Eyebrow>
              <h3>{modules[selected].tag}</h3>
              <p>{modules[selected].description}</p>
              <CTA to={"/products/" + modules[selected].slug} secondary>
                Inspect this responsibility
              </CTA>
            </div>
            <ProductDemo
              key={selected}
              mode={modules[selected].slug.replace("action-", "")}
              compact
            />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <SectionTitle
            label="Evidence in. Decision out."
            title={
              <>
                Designed to begin
                <br />
                <em>with your context.</em>
              </>
            }
            body="Start from consented exports rather than an assumed integration. Confirm source schemas and billing periods before joining records."
          />
          <div className="input-stack reveal">
            {[
              "Task traces & parent IDs",
              "Provider billing context",
              "Outcome rubric & acceptance criteria",
            ].map((s, i) => (
              <div key={s}>
                <span>0{i + 1}</span>
                <strong>{s}</strong>
                <Icon name="arrow" />
              </div>
            ))}
            <p>
              Compatibility, deployment and permissions are subjects of the
              proposed study.
            </p>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Problem() {
  return (
    <>
      <PageHero
        label="Why MeterFall"
        title={
          <>
            A cost total
            <br />
            <em>is not the whole story.</em>
          </>
        }
        body="To review an agent workflow, execution details, outcome quality and the bill need a common frame."
        color="peach"
        visual={
          <img
            src={A + "diagrams/17-problem-current-workflow.svg"}
            alt="Fragmented workflow evidence"
            width="900"
            height="520"
          />
        }
      />
      <section className="section">
        <div className="wrap">
          <SectionTitle
            label="Three unanswered questions"
            title={
              <>
                The gap is context.
                <br />
                <em>Not another number.</em>
              </>
            }
          />
          <div className="problem-questions">
            {[
              [
                "01",
                "What ran?",
                "The trace shows calls and retries. The task boundary and source IDs determine which costs belong together.",
                "layers",
              ],
              [
                "02",
                "What worked?",
                "A response can cost less while missing required context. A quality rubric makes that tradeoff inspectable.",
                "branch",
              ],
              [
                "03",
                "What was billed?",
                "Estimates and invoices can differ. Allocation needs billing context and a visible unresolved balance.",
                "receipt",
              ],
            ].map(([n, t, b, icon]) => (
              <article key={n} className="reveal">
                <span>{n}</span>
                <Icon name={icon} />
                <h3>{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section night">
        <div className="wrap split">
          <div>
            <Eyebrow>Build on what already exists</Eyebrow>
            <h2>
              Your current tools
              <br />
              <em>are part of the review.</em>
            </h2>
            <p className="lead">
              Gateways and tracing tools already support cost visibility, tags,
              budgets and evaluation. MeterFall’s proposed study asks whether a
              shared invoice-to-task review adds useful context.
            </p>
            <Link className="text-link" to="/resources/cost-is-not-an-invoice">
              Read the reconciliation guide <span>↗</span>
            </Link>
          </div>
          <img
            className="diagram-asset"
            src={A + "diagrams/02-home-problem.svg"}
            alt="The missing join between task evidence and invoice context"
            loading="lazy"
            width="900"
            height="520"
          />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Solutions() {
  const [role, setRole] = useState("platform");
  return (
    <>
      <PageHero
        label="Solutions / Shared review"
        className="solutions-hero"
        ctaLabel="Compare the perspectives"
        ctaTo="#solution-perspectives"
        title={
          <>
            Two perspectives.
            <br />
            <em>One better question.</em>
          </>
        }
        body="Engineering knows the execution. Finance knows the invoice. Bring both into the same decision record."
        color="sage"
        visual={<SolutionsHeroScene role={role} onRole={setRole} />}
      />
      <section className="section" id="solution-perspectives">
        <div className="wrap">
          <div
            className="solution-selector"
            role="group"
            aria-label="Choose a workflow"
          >
            <button
              aria-pressed={role === "platform"}
              onClick={() => setRole("platform")}
            >
              <Icon name="layers" />
              <span>
                For platform & agent teams
                <small>Execution, retries and quality</small>
              </span>
              <b>↗</b>
            </button>
            <button
              aria-pressed={role === "finance"}
              onClick={() => setRole("finance")}
            >
              <Icon name="receipt" />
              <span>
                For finance & budget owners
                <small>Billing context and allocation</small>
              </span>
              <b>↗</b>
            </button>
          </div>
          <div className="solution-content split">
            <div>
              <Eyebrow>
                {role === "platform" ? "Platform workflow" : "Finance workflow"}
              </Eyebrow>
              <h2>
                {role === "platform" ? (
                  <>
                    Follow a task.
                    <br />
                    <em>Test the next move.</em>
                  </>
                ) : (
                  <>
                    Review the bill.
                    <br />
                    <em>Keep unknowns visible.</em>
                  </>
                )}
              </h2>
              <p className="lead">
                {role === "platform"
                  ? "Inspect one execution tree, identify retries, and compare a proposed policy against a defined quality floor."
                  : "Join supported task evidence to an invoice batch, then review the remainder with its source and matching method."}
              </p>
              <div className="solution-products">
                {modules
                  .filter((m) =>
                    role === "platform"
                      ? m.slug !== "action-report"
                      : ["action-desk", "action-report"].includes(m.slug),
                  )
                  .map((m) => (
                    <Link key={m.slug} to={"/products/" + m.slug}>
                      {m.name}
                      <span>↗</span>
                    </Link>
                  ))}
              </div>
            </div>
            <ProductDemo
              key={role}
              mode={role === "platform" ? "proof" : "report"}
            />
          </div>
        </div>
      </section>
      <section className="section butter">
        <div className="wrap">
          <SectionTitle
            label="The handoff"
            title={
              <>
                Agree the criteria.
                <br />
                <em>Record the decision.</em>
              </>
            }
          />
          <img
            className="wide-diagram reveal"
            src={A + "diagrams/18-solutions-joint-review.svg"}
            alt="Platform and finance share evidence for a joint review"
            width="900"
            height="520"
            loading="lazy"
          />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Results() {
  return (
    <>
      <PageHero
        label="Evidence & evaluation"
        title={
          <>
            Show the method.
            <br />
            <em>Before the claim.</em>
          </>
        }
        body="Inspect a fictional decision record and the boundaries of its conclusions. Sample numbers are evidence of the interaction—not customer outcomes."
        color="night"
      />
      <section className="section">
        <div className="wrap">
          <div className="evaluation-banner">
            <Disclosure />
            <span className="mono">SAMPLE SIZE / N = 1</span>
            <span className="mono">CURRENCY / USD</span>
          </div>
          <SectionTitle
            label="One paired comparison"
            title={
              <>
                Lower cost.
                <br />
                <em>A missed quality floor.</em>
              </>
            }
          />
          <ProductDemo mode="signal" />
          <div className="result-conclusion">
            <span className="tag failed">× Candidate rejected</span>
            <h3>The economy path fails complete context.</h3>
            <p>
              In this synthetic fixture, retaining the baseline is the supported
              sample decision. No generalized savings, latency or production
              quality conclusion follows.
            </p>
          </div>
        </div>
      </section>
      <section className="section sage">
        <div className="wrap split">
          <SectionTitle
            label="A proposed study scorecard"
            title={
              <>
                Define what
                <br />
                <em>would count as useful.</em>
              </>
            }
          />
          <div className="scorecard">
            <div>
              <strong>Allocation coverage</strong>
              <span>Supported joins and visible remainder</span>
            </div>
            <div>
              <strong>Outcome acceptance</strong>
              <span>Criteria agreed before comparison</span>
            </div>
            <div>
              <strong>Decision usefulness</strong>
              <span>Joint engineering and finance review</span>
            </div>
            <div>
              <strong>Baseline comparison</strong>
              <span>Value beyond existing tooling</span>
            </div>
          </div>
        </div>
      </section>
      <CostBreakdown />
      <FinalCTA />
    </>
  );
}
export function Pricing() {
  return (
    <>
      <PageHero
        label="Research engagement"
        className="pricing-hero"
        ctaLabel="Discuss a study"
        title={
          <>
            Start with a question.
            <br />
            <em>Agree the scope.</em>
          </>
        }
        body="A focused reconciliation study comes before a broader workflow commitment. The amounts below are test price hypotheses, not available subscriptions."
        color="butter"
        visual={<PricingHeroScene />}
      />
      <section className="section pricing-section">
        <div className="wrap">
          <div className="pricing-grid">
            <article className="price-card reveal">
              <Eyebrow>01 / Start with evidence</Eyebrow>
              <h2>
                Reconciliation
                <br />
                study
              </h2>
              <div className="price">
                $3,500<span>proposed study</span>
              </div>
              <p>
                Two representative workflows. A shared review of task and
                invoice context.
              </p>
              <ul>
                <li>Available source and invoice schema review</li>
                <li>Baseline against your existing reports</li>
                <li>Allocation method and unresolved balance</li>
                <li>Joint decision record and next-step scope</li>
              </ul>
              <CTA>Discuss the study</CTA>
              <small>Test price hypothesis · scope subject to agreement</small>
            </article>
            <article className="price-card featured reveal">
              <Eyebrow>02 / Explore a continuing workflow</Eyebrow>
              <h2>
                Governed
                <br />
                workflows
              </h2>
              <div className="price">
                $1,800<span>per month · proposed</span>
              </div>
              <p>
                A continuing review direction to investigate after a useful
                first study.
              </p>
              <ul>
                <li>Recurring evidence review cadence</li>
                <li>Proposed policy comparisons</li>
                <li>Quality criteria and exception tracking</li>
                <li>Finance and platform review context</li>
              </ul>
              <CTA secondary>Discuss ongoing scope</CTA>
              <small>Test price hypothesis · not an active subscription</small>
            </article>
          </div>
          <p className="fineprint">
            No checkout, payment or subscription is connected. Product
            availability and commercial terms require confirmation.
          </p>
        </div>
      </section>
      <section className="section lilac">
        <div className="wrap faq-layout">
          <SectionTitle
            label="Scope before commitment"
            title={
              <>
                A considered
                <br />
                <em>starting point.</em>
              </>
            }
          />
          <FAQ
            items={[
              [
                "Why start with two workflows?",
                "A bounded study makes it possible to review source compatibility, allocation quality and buyer usefulness before expanding the proposed suite.",
              ],
              [
                "What is included in the displayed prices?",
                "These are hypotheses from the product brief, not approved commercial terms. The study scope, delivery responsibilities and ongoing workflow model remain to be agreed.",
              ],
              [
                "Can I sign up and begin using the product?",
                "There is no live self-service product or active subscription connected to this preview. You can prepare an inquiry or explore the synthetic workspace.",
              ],
            ]}
          />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Company() {
  return (
    <>
      <section className="company-hero">
        <div className="wrap">
          <Eyebrow>The MeterFall approach</Eyebrow>
          <h1>
            Understand the cost
            <br />
            <em>of a decision.</em>
          </h1>
          <p className="lead">
            A research-stage idea for making agent execution, quality and
            invoice context easier to review together.
          </p>
          <address className="company-address">
            29 Tran Quang Dieu Extended St., Ward 13, Dist. 10<br />
            Ho Chi Minh City<br />
            Vietnam
          </address>
        </div>
        <img
          src={A + "editorial-folio.webp"}
          alt="A paper folio representing a considered evidence record"
          width="1400"
          height="933"
        />
      </section>
      <section className="section">
        <div className="wrap">
          <SectionTitle
            label="What guides the work"
            title={
              <>
                Precise in the details.
                <br />
                <em>Accountable in the decision.</em>
              </>
            }
          />
          <div className="principle-grid">
            {[
              [
                "01",
                "Keep the source.",
                "A number should lead back to evidence that can be inspected.",
              ],
              [
                "02",
                "Respect the unknown.",
                "Unresolved allocation and unobserved outcomes belong in the record.",
              ],
              [
                "03",
                "Make the tradeoff clear.",
                "Cost and quality need to be considered in the same decision.",
              ],
            ].map(([n, t, b]) => (
              <article className="reveal" key={n}>
                <span className="mono">{n}</span>
                <h3>{t}</h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section peach">
        <div className="wrap split">
          <SectionTitle
            label="The current chapter"
            title={
              <>
                A concept to test.
                <br />
                <em>A purpose to refine.</em>
              </>
            }
            body="The first proposed research focus is task attribution with enough invoice evidence to reconcile two workflows. The wider five-product suite remains a product direction."
          />
          <div className="roadmap">
            <div>
              <span className="tag matched">Current</span>
              <h3>Interactive concept</h3>
              <p>Synthetic records and inspectable policy choices.</p>
            </div>
            <div>
              <span className="tag review">Proposed</span>
              <h3>Reconciliation study</h3>
              <p>Consented exports, agreed criteria and buyer review.</p>
            </div>
            <div>
              <span className="tag review">To validate</span>
              <h3>Governed workflows</h3>
              <p>
                A continuing workflow only if the first study proves useful.
              </p>
            </div>
          </div>
        </div>
      </section>
      <StartupTeam />
      <FinalCTA />
    </>
  );
}
export function Trust() {
  return (
    <>
      <PageHero
        label="Trust / Product boundaries"
        title={
          <>
            Know what is observed.
            <br />
            <em>Know what is not.</em>
          </>
        }
        body="Clear boundaries are part of the product direction. This preview demonstrates local interactions with fictional evidence."
        color="sage"
        visual={
          <img
            src={A + "diagrams/22-trust-boundary.svg"}
            alt="Observed and unobserved product boundaries"
            width="900"
            height="520"
          />
        }
      />
      <section className="section">
        <div className="wrap trust-grid">
          <article>
            <Eyebrow>The preview</Eyebrow>
            <h2>
              A local
              <br />
              <em>evidence exercise.</em>
            </h2>
            <p>
              No live provider calls, trace uploads or invoice imports run from
              this site. Forms validate locally and authentication is not
              connected.
            </p>
          </article>
          <div className="boundary-list">
            {[
              [
                "Data",
                "Synthetic task records and illustrative invoice amounts.",
              ],
              [
                "Integrations",
                "Specific gateways, providers and invoice formats require verification.",
              ],
              [
                "Controls",
                "Budget limits are simulated; no production enforcement is claimed.",
              ],
              [
                "Assurance",
                "No certifications, uptime guarantees or audit assurances are represented.",
              ],
            ].map(([t, b]) => (
              <div key={t}>
                <Icon name="lock" />
                <h3>{t}</h3>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section night">
        <div className="wrap split">
          <SectionTitle
            label="Before using real evidence"
            title={
              <>
                Agree the handling.
                <br />
                <em>Then review the record.</em>
              </>
            }
            body="A real study needs an agreed data scope, consent, transfer method, retention terms, access responsibilities and deletion process. Those details are not configured by this preview."
          />
          <div className="trust-checklist">
            <p>Source exports & consent</p>
            <p>Access & ownership</p>
            <p>Billing-period alignment</p>
            <p>Retention & deletion terms</p>
            <CTA to="/contact" secondary>
              Discuss the boundaries
            </CTA>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Resources() {
  return (
    <>
      <PageHero
        label="The decision library"
        className="resources-hero"
        ctaLabel="Browse field notes"
        ctaTo="#field-notes"
        title={
          <>
            A little more context.
            <br />
            <em>A clearer conversation.</em>
          </>
        }
        body="Practical explainers on attribution, reconciliation and policy review. Start with the question that matters to your workflow."
        visual={<ResourcesHeroScene />}
      />
      <section className="section resources-section" id="field-notes">
        <div className="wrap resource-grid">
          {articles.map((a, i) => (
            <Link
              className={
                "resource-card " + ["lilac", "peach", "sage"][i] + " reveal"
              }
              to={"/resources/" + a.slug}
              key={a.slug}
            >
              <span className="mono">FIELD NOTE / 0{i + 1}</span>
              <div className="resource-art">
                <Icon name={["receipt", "layers", "branch"][i]} />
              </div>
              <span className="resource-tag">{a.tag}</span>
              <h2>{a.title}</h2>
              <p>{a.summary}</p>
              <span className="text-link">
                Read the field note <b>↗</b>
              </span>
            </Link>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Article() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  if (!a) return <NotFound />;
  return (
    <>
      <section className="article-heading">
        <div className="wrap">
          <Link className="text-link" to="/resources">
            ← Back to the library
          </Link>
          <Eyebrow>Field note / {a.tag}</Eyebrow>
          <h1>{a.title}</h1>
          <p className="lead">{a.summary}</p>
        </div>
      </section>
      <section className="section article-section">
        <div className="wrap article-layout">
          <aside>
            <span className="mono">IN THIS NOTE</span>
            {a.sections.map(([t], i) => (
              <a href={"#note-" + i} key={t}>
                {t}
              </a>
            ))}
          </aside>
          <article>
            {a.sections.map(([t, b], i) => (
              <section id={"note-" + i} key={t}>
                <h2>{t}</h2>
                <p>{b}</p>
              </section>
            ))}
            <div className="article-note">
              MeterFall field note · This is a product-method explainer. Any
              sample records are synthetic.
            </div>
            <CTA />
          </article>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
export function Intake({ contact = false }: { contact?: boolean }) {
  const [done, setDone] = useState(false);
  const [summary, setSummary] = useState("");
  const fields = useRef<Record<string, string>>({});
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    fields.current = Object.fromEntries(
      [...d.entries()].map(([k, v]) => [k, String(v)]),
    );
    setSummary(
      `Inquiry prepared\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nOrganization: ${d.get("company")}\nRole: ${d.get("role") || "Not specified"}\nInterest: ${d.get("module")}\nQuestion: ${d.get("question")}\n\nThis inquiry was prepared locally and has not been sent.`,
    );
    setDone(true);
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([summary], { type: "text/plain" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "meterfall-inquiry.txt";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  return (
    <section className={"intake-page " + (contact ? "paper" : "peach")}>
      <div className="wrap intake-layout">
        <div className="intake-copy">
          <Eyebrow>
            {contact
              ? "Contact / Bring your context"
              : "Request a review / Two workflows"}
          </Eyebrow>
          <h1>
            {contact ? (
              <>
                A useful question
                <br />
                <em>is a good beginning.</em>
              </>
            ) : (
              <>
                Bring the evidence.
                <br />
                <em>Start a conversation.</em>
              </>
            )}
          </h1>
          <p className="lead">
            {contact
              ? "Tell us what you are trying to understand about an agent workflow."
              : "Prepare a review inquiry about task cost, quality and invoice context."}
          </p>
          <ol className="approach-steps">
            <li>
              <span>01</span>
              <div>
                <strong>Share the question.</strong>
                <p>
                  A summary is enough. Keep sensitive records out of this form.
                </p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Identify the available evidence.</strong>
                <p>
                  Trace exports, invoices and the people who can review them.
                </p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Agree a useful scope.</strong>
                <p>
                  Confirm compatibility, responsibilities and acceptance
                  criteria.
                </p>
              </div>
            </li>
          </ol>
          <img className="intake-mark" src={A + "logos/mark-plum.svg"} alt="" />
        </div>
        <div className="form-panel">
          {done ? (
            <div className="form-success" role="status">
              <span className="success-glyph">✓</span>
              <Eyebrow>Inquiry prepared</Eyebrow>
              <h2>
                Your question
                <br />
                <em>has a starting point.</em>
              </h2>
              <p>
                The details are ready to download. They have not been sent; this
                preview has no connected delivery service.
              </p>
              <button className="button" onClick={download}>
                Download inquiry <span>↓</span>
              </button>
              <button className="text-link" onClick={() => setDone(false)}>
                Edit the details <span>↗</span>
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h2>{contact ? "Your question" : "Prepare the review"}</h2>
              <div className="form-two">
                <label>
                  Your name
                  <input
                    name="name"
                    defaultValue={fields.current.name ?? ""}
                    autoComplete="name"
                    required
                    placeholder="Alex Morgan"
                  />
                </label>
                <label>
                  Work email
                  <input
                    name="email"
                    defaultValue={fields.current.email ?? ""}
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="alex@company.com"
                  />
                </label>
              </div>
              <label>
                Company or organization
                <input
                  name="company"
                  defaultValue={fields.current.company ?? ""}
                  autoComplete="organization"
                  required
                  placeholder="Organization name"
                />
              </label>
              <div className="form-two">
                <label>
                  Your role
                  <select name="role" defaultValue={fields.current.role ?? ""}>
                    <option value="" disabled>
                      Select your role
                    </option>
                    <option>Platform / engineering</option>
                    <option>Finance / operations</option>
                    <option>Product / leadership</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Area of interest
                  <select
                    name="module"
                    defaultValue={fields.current.module ?? "Full suite"}
                  >
                    <option>Full suite</option>
                    {modules.map((m) => (
                      <option key={m.slug}>{m.name}</option>
                    ))}
                  </select>
                </label>
              </div>
              <label>
                Your reconciliation question
                <textarea
                  name="question"
                  defaultValue={fields.current.question ?? ""}
                  required
                  rows={4}
                  placeholder="Which workflow costs are hard to explain? What would a useful review tell you?"
                />
              </label>
              <label className="checkbox-label">
                <input type="checkbox" required />
                <span>
                  I understand this prepares a local inquiry and does not send a
                  demo request.
                </span>
              </label>
              <button className="button" type="submit">
                Prepare inquiry <span>↗</span>
              </button>
              <p className="form-note">
                No upload or delivery service is connected. Details remain in
                this page until you download them.{" "}
                <Link to="/legal/privacy">Privacy notice</Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
export function SignIn() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  return (
    <section className="signin-page">
      <div className="signin-art">
        <Eyebrow>Your decision workspace</Eyebrow>
        <h1>
          Welcome to
          <br />
          <em>the record.</em>
        </h1>
        <Folio />
        <p>Execution. Outcome. Invoice context.</p>
      </div>
      <div className="signin-form">
        <img
          className="signin-logo"
          src={A + "logos/mark-primary.svg"}
          alt="MeterFall"
          width="58"
          height="58"
        />
        <h2>A clearer next move.</h2>
        <p>Enter your workspace details.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage(
              "Fields checked. Authentication is not connected to this concept preview.",
            );
          }}
        >
          <label>
            Work email
            <input
              type="email"
              autoComplete="username"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            Password
            <div className="password-input">
              <input
                type={show ? "text" : "password"}
                autoComplete="current-password"
                required
                minLength={8}
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-pressed={show}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
          </label>
          <div className="signin-options">
            <span>Concept workspace</span>
            <Link to="/contact">Need access help?</Link>
          </div>
          <button className="button" type="submit">
            Check access details <span>→</span>
          </button>
          <p className="form-status" role="status">
            {message}
          </p>
        </form>
        <p className="form-note">
          Complete access presentation. Authentication is not connected;
          passwords are not stored or sent.
        </p>
        <div className="signin-divider" />
        <span>New to the workflow?</span>
        <Link className="text-link" to="/request-demo">
          Prepare a review inquiry <span>↗</span>
        </Link>
      </div>
    </section>
  );
}
export function Legal() {
  const { kind } = useParams();
  const privacy = kind === "privacy";
  if (kind !== "privacy" && kind !== "terms") return <NotFound />;
  return (
    <>
      <PageHero
        label="Preview notice / Draft"
        title={
          privacy ? (
            <>
              Privacy
              <br />
              <em>in this preview.</em>
            </>
          ) : (
            <>
              Terms
              <br />
              <em>for this preview.</em>
            </>
          )
        }
        body="These notices describe the local website concept. Final legal documents require approved operating details and review before launch."
      />
      <section className="section">
        <article className="wrap legal-copy">
          {privacy ? (
            <>
              <h2>Local form handling</h2>
              <p>
                The inquiry form validates fields in this browser. It does not
                submit the entered details to a server. You can download a text
                summary yourself; no automatic delivery is configured.
              </p>
              <h2>Authentication presentation</h2>
              <p>
                The access form has no identity service connected. The preview
                does not authenticate users or store submitted passwords.
              </p>
              <h2>Assets and hosting</h2>
              <p>
                Fonts and visual assets are bundled locally. No analytics or
                advertising scripts are configured in the source. A future
                hosting service may maintain request logs under its own terms;
                those operating details must be confirmed before public launch.
              </p>
              <h2>Before sharing real records</h2>
              <p>
                Do not enter confidential trace, invoice or personal records in
                the preview. A real study needs agreed handling, access,
                retention and deletion responsibilities.
              </p>
            </>
          ) : (
            <>
              <h2>Concept status</h2>
              <p>
                MeterFall is a research-stage product concept. Interactive
                records and figures are synthetic and should not be relied on as
                production financial or operational evidence.
              </p>
              <h2>No live product commitment</h2>
              <p>
                The website does not offer an active subscription, accept
                payment or create a contract. Displayed prices are clearly
                identified test hypotheses.
              </p>
              <h2>Preview interactions</h2>
              <p>
                Budget caps, candidate evaluations and invoice allocations
                operate on a fictional fixture in the browser. They do not
                enforce controls, route calls or reconcile actual invoices.
              </p>
              <h2>Future operating terms</h2>
              <p>
                Commercial scope, data responsibilities, availability and legal
                terms must be agreed before any live engagement. This draft does
                not establish those obligations.
              </p>
            </>
          )}
          <Link className="text-link" to="/contact">
            Prepare a question <span>↗</span>
          </Link>
        </article>
      </section>
    </>
  );
}
export function NotFound() {
  return (
    <section className="notfound">
      <div className="wrap">
        <Eyebrow>404 / A page outside the record</Eyebrow>
        <h1>
          Let’s find
          <br />
          <em>the right context.</em>
        </h1>
        <p>The page you requested is not part of this atlas.</p>
        <div className="hero-actions">
          <CTA to="/">Return home</CTA>
          <CTA to="/products" secondary>
            Explore the suite
          </CTA>
        </div>
      </div>
    </section>
  );
}
