import { useState } from "react";
import { attempts } from "./data";
import { Eyebrow, Icon, SectionTitle, Disclosure } from "./ui";

const processLabels: Record<string, string[][]> = {
  desk: [
    ["MF-A1 · $0.10", "MF-A2 · $0.08", "MF-A3 · $0.06"],
    ["A1 · A2 · A3", "R1 · R2", "ticket-318"],
    ["Source MF-R1", "Retry · $0.10", "Included in $0.42"],
  ],
  review: [
    ["Task cap", "$0.42", "Proposed boundary"],
    ["5 observed attempts", "$0.42 used", "Replay the record"],
    ["Next attempt · $0.08", "Cap would be exceeded", "Stop for review"],
  ],
  proof: [
    ["Grounded facts", "Required fields", "Complete context"],
    ["Economy candidate", "$0.26 sample cost", "2 of 3 criteria pass"],
    ["Context criterion failed", "Candidate rejected", "Retain baseline"],
  ],
  signal: [
    ["Preserve baseline", "$0.42 · 3/3 pass", "Live path unchanged"],
    ["Candidate · $0.26", "Compare on same task", "Context criterion failed"],
    ["Paired sample · n=1", "Record the decision", "Reject candidate"],
  ],
  report: [
    ["Invoice batch", "$1.80 USD", "Billing context"],
    ["Matched · $0.42", "Unallocated · $1.38", "Batch balances"],
    ["Open allocation", "$1.38 to investigate", "Keep the remainder"],
  ],
};

export function ProcessVisual({
  mode,
  stage,
}: {
  mode: string;
  stage: number;
}) {
  const labels = processLabels[mode]?.[stage] ?? processLabels.desk[stage];
  return (
    <div
      className={"process-visual visual-" + stage}
      aria-label={labels.join(". ")}
    >
      <svg viewBox="0 0 260 100" aria-hidden="true">
        {stage === 0 ? (
          <>
            <path d="M40 18V82M40 50H84M40 18H84M40 82H84" />
            <circle cx="40" cy="18" r="4" />
            <circle cx="40" cy="50" r="4" />
            <circle cx="40" cy="82" r="4" />
            {[6, 38, 70].map((y) => (
              <rect key={y} x="84" y={y} width="149" height="24" rx="5" />
            ))}
          </>
        ) : stage === 1 ? (
          <>
            <path d="M44 23H87L120 50H198M44 77H87L120 50" />
            <rect x="12" y="8" width="60" height="30" rx="5" />
            <rect x="12" y="62" width="60" height="30" rx="5" />
            <rect x="168" y="29" width="80" height="42" rx="7" />
            <circle cx="120" cy="50" r="5" />
          </>
        ) : (
          <>
            <rect x="31" y="11" width="198" height="78" rx="9" />
            <path d="M59 43L66 50L79 35M100 40H205M59 66H144" />
            <circle cx="198" cy="66" r="5" />
          </>
        )}
      </svg>
      <div>
        {labels.map((label, i) => (
          <span key={label} className={i === 1 ? "emphasized" : ""}>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function CostBreakdown() {
  const [filter, setFilter] = useState("All");
  const displayed = attempts.filter(
    (a) => filter === "All" || a.kind === filter,
  );
  const total = displayed.reduce((n, a) => n + a.cost, 0);
  return (
    <section className="section cost-chart-section">
      <div className="wrap">
        <SectionTitle
          label="Read the cost structure"
          title={
            <>
              A total made
              <br />
              <em>of individual attempts.</em>
            </>
          }
          body="Filter the fictional task by source type. Retries are part of the five attempts, so each amount is counted once."
        />
        <div className="cost-chart-layout">
          <div className="cost-chart-card reveal">
            <Disclosure />
            <div className="chart-heading">
              <Eyebrow>Cost by attempt / USD</Eyebrow>
              <strong aria-live="polite">
                ${total.toFixed(2)}
                <small>
                  {filter === "All" ? "Task total" : filter + " subtotal"}
                </small>
              </strong>
            </div>
            <div
              className="segmented"
              role="group"
              aria-label="Filter cost by source"
            >
              {["All", "Model", "Tool", "Retry"].map((t) => (
                <button
                  key={t}
                  aria-pressed={filter === t}
                  onClick={() => setFilter(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div
              className="bar-chart"
              role="img"
              aria-label={displayed
                .map((a) => a.id + ": " + a.cost.toFixed(2) + " US dollars")
                .join("; ")}
            >
              <div className="chart-axis">
                <span>$0.10</span>
                <span>$0.05</span>
                <span>$0.00</span>
              </div>
              <div className="chart-columns">
                {displayed.map((a) => (
                  <div
                    className={
                      "chart-column " +
                      (a.kind === "Retry" ? "chart-retry" : "")
                    }
                    key={a.id}
                  >
                    <span>${a.cost.toFixed(2)}</span>
                    <i style={{ height: (a.cost / 0.1) * 140 + "px" }} />
                    <strong>{a.id}</strong>
                  </div>
                ))}
              </div>
            </div>
            <p className="chart-key">
              <span />
              Model / tool <b />
              Retry · included in total
            </p>
          </div>
          <div className="cost-table-card reveal">
            <Eyebrow>The underlying record</Eyebrow>
            <h3>
              Same evidence.
              <br />A second way to read it.
            </h3>
            <table className="cost-table">
              <caption className="sr-only">
                Five synthetic attempts in ticket-318
              </caption>
              <thead>
                <tr>
                  <th scope="col">Attempt</th>
                  <th scope="col">Type</th>
                  <th scope="col">USD</th>
                </tr>
              </thead>
              <tbody>
                {attempts.map((a) => (
                  <tr key={a.id}>
                    <th scope="row">{a.id}</th>
                    <td>{a.kind}</td>
                    <td>${a.cost.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" colSpan={2}>
                    Task total
                  </th>
                  <td>$0.42</td>
                </tr>
              </tfoot>
            </table>
            <p className="source-context">
              <Icon name="info" />
              Latency is not captured in this fixture. These figures do not
              establish production savings.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
