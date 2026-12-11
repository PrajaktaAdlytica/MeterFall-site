export const modules = [
  {
    slug: "action-desk",
    name: "Action Desk",
    tag: "Know what ran.",
    job: "Task cost attribution",
    color: "lilac",
    icon: "layers",
    headline: "One task.\nEvery attempt in view.",
    description:
      "Bring model calls, tools and retries into a task ledger. Inspect the source behind every attributed amount.",
    steps: [
      "Read the execution record",
      "Group attempts and retries",
      "Inspect the source of cost",
    ],
    inputs: "Consented trace exports, task IDs and pricing context.",
    boundary:
      "Attribution follows available IDs. Missing evidence remains visible.",
    diagram: "07-action-desk-attribution.svg",
  },
  {
    slug: "action-review",
    name: "Action Review",
    tag: "Set a considered limit.",
    job: "Budgets & retry controls",
    color: "peach",
    icon: "budget",
    headline: "Give every workflow\na visible boundary.",
    description:
      "Explore task budgets and retry limits before changing a workflow. See where a proposed cap would interrupt an attempt.",
    steps: [
      "Set a proposed task cap",
      "Replay the sample attempts",
      "Review the blocked next attempt",
    ],
    inputs: "An observed workflow and a proposed task cap.",
    boundary:
      "The preview simulates a stop. Live enforcement requires implementation and testing.",
    diagram: "09-action-review-cap.svg",
  },
  {
    slug: "action-proof",
    name: "Action Proof",
    tag: "Keep the quality floor.",
    job: "Quality-aware policy choices",
    color: "sage",
    icon: "branch",
    headline: "A lower cost is only\nhalf the decision.",
    description:
      "Compare candidate policies against an explicit outcome rubric. Keep failed criteria in the review, even when the price is attractive.",
    steps: [
      "Define the acceptance rubric",
      "Evaluate a candidate",
      "Keep or reject the proposed policy",
    ],
    inputs: "Baseline results, candidate outputs and agreed quality criteria.",
    boundary:
      "A sample rubric is not proof of production quality or generalized savings.",
    diagram: "11-action-proof-rubric.svg",
  },
  {
    slug: "action-signal",
    name: "Action Signal",
    tag: "Compare before changing.",
    job: "Shadow comparisons",
    color: "night",
    icon: "compare",
    headline: "Keep the baseline.\nQuestion the candidate.",
    description:
      "Review two paths side by side. Compare cost, quality and latency in the same evidence record before considering a rollout.",
    steps: [
      "Preserve the baseline",
      "Evaluate the paired candidate",
      "Record the reviewer decision",
    ],
    inputs: "Paired runs, shared evaluation criteria and sample size.",
    boundary:
      "A shadow comparison does not change the live workflow. Real evaluation may incur usage charges.",
    diagram: "13-action-signal-shadow.svg",
  },
  {
    slug: "action-report",
    name: "Action Report",
    tag: "Close the evidence loop.",
    job: "Invoice reconciliation",
    color: "butter",
    icon: "receipt",
    headline: "Know what the\ninvoice can explain.",
    description:
      "Join task evidence to billing context. Separate matched allocations from unresolved amounts and give finance a reviewable record.",
    steps: [
      "Read the invoice batch",
      "Match supported task evidence",
      "Review the unallocated balance",
    ],
    inputs: "Invoice exports, billing period and corresponding task evidence.",
    boundary:
      "A balanced batch is not a fully allocated batch. Taxes, credits and negotiated prices need explicit treatment.",
    diagram: "15-action-report-allocation.svg",
  },
] as const;
export const attempts = [
  { id: "A1", label: "Plan the response", kind: "Model", cost: 0.1 },
  { id: "A2", label: "Retrieve evidence", kind: "Tool", cost: 0.08 },
  { id: "A3", label: "Draft the answer", kind: "Model", cost: 0.06 },
  { id: "R1", label: "Retry · incomplete context", kind: "Retry", cost: 0.1 },
  { id: "R2", label: "Retry · final response", kind: "Retry", cost: 0.08 },
];
export const articles = [
  {
    slug: "cost-is-not-an-invoice",
    tag: "Reconciliation",
    title: "A trace cost is not an invoice.",
    summary:
      "Estimated, billed and allocated amounts answer different questions.",
    sections: [
      [
        "Three amounts. Three questions.",
        "An execution trace may estimate the price of a model call. An invoice records the amount billed in a period. Allocation assigns part of that bill to a task or workflow. These amounts can differ because of discounts, credits, billing periods or missing identifiers.",
      ],
      [
        "Keep the remainder visible.",
        "Start from an invoice total and attach only evidence-supported allocations. When a join is ambiguous or a record is absent, retain an unallocated bucket. A total that balances is useful; it does not mean every relationship is known.",
      ],
      [
        "Review together.",
        "Engineering confirms the task evidence and finance confirms the billing context. A shared record should include source identifiers, the matching method, unresolved amounts and the person responsible for the next review.",
      ],
    ],
  },
  {
    slug: "a-retry-is-part-of-the-task",
    tag: "Attribution",
    title: "A retry is part of the task.",
    summary: "Count the execution tree without counting it twice.",
    sections: [
      [
        "Start with the task boundary.",
        "An agent task can contain model calls, tool invocations and retries. A retry may be nested inside a parent attempt. Decide what an attempt means in the schema before adding totals.",
      ],
      [
        "Make the nesting explicit.",
        "Our fictional ticket-318 contains five attempts in total, including two retries. The retries are not two additional attempts beyond that five. Source IDs and parent relationships make this interpretation inspectable.",
      ],
      [
        "Ask what a cap would change.",
        "A retrospective cap can show where an observed attempt would have been interrupted. It cannot prove the output of a call that never ran. Keep simulated exposure separate from measured outcomes.",
      ],
    ],
  },
  {
    slug: "cost-and-quality",
    tag: "Policy review",
    title: "The cheaper answer still needs to pass.",
    summary: "Define the quality floor before comparing a routing policy.",
    sections: [
      [
        "Write the rubric first.",
        "Choose acceptance criteria that reflect the task: grounded facts, complete required fields and the absence of unsupported statements. The relevant rubric depends on the workflow.",
      ],
      [
        "Compare on the same sample.",
        "Preserve a baseline and evaluate candidates against the same tasks and criteria. Show sample size, latency and cost beside the quality result. One passing sample is not a production guarantee.",
      ],
      [
        "Record the decision.",
        "A candidate with lower sample cost can still fail a required criterion. Keep the failed criterion visible and document why a reviewer rejected or retained the proposed change.",
      ],
    ],
  },
] as const;
export const meta: Record<string, [string, string]> = {
  "/": [
    "Every decision leaves evidence.",
    "Follow the cost of an agent task, from execution to invoice.",
  ],
  "/products": [
    "The Action suite",
    "Five proposed products for agent cost, quality and invoice review.",
  ],
  "/platform": [
    "One decision record",
    "A shared evidence record across five responsibilities.",
  ],
  "/problem": [
    "The missing context",
    "Why execution evidence and invoice evidence need a shared review.",
  ],
  "/solutions": [
    "Two perspectives. One record.",
    "Workflows for platform owners and finance reviewers.",
  ],
  "/results": [
    "Evidence before claims",
    "Inspect the sample evaluation and its limitations.",
  ],
  "/pricing": [
    "Start with a reconciliation question",
    "Explore research engagement and test price hypotheses.",
  ],
  "/request-demo": [
    "Reconcile two agent workflows",
    "Prepare a useful conversation about your workflow.",
  ],
  "/team": ["Team", "Meet the illustrative MeterFall team."],
  "/company": [
    "A more accountable decision",
    "MeterFall’s principles and product direction.",
  ],
  "/trust": [
    "Know the boundaries",
    "Data, evidence and responsibility in a research-stage concept.",
  ],
  "/resources": [
    "The decision library",
    "Read practical explainers on task costs and policy review.",
  ],
  "/contact": [
    "Bring your question",
    "Contact intake and inquiry preparation.",
  ],
  "/sign-in": [
    "Your decision workspace",
    "Complete access presentation; authentication is not connected.",
  ],
};
