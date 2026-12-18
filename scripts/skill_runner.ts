import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "273",
  "slug": "pmg-bug-severity-sla-triage",
  "title": "Consistent Bug Severity Classification and Triage SLAs",
  "description": "Establishes objective Severity (Sev 1-4) and Priority definitions, fast triage SLAs, escalation paths, and bug-budget rules to eliminate 'everything is urgent' chaos between Support, PM, and Engineering.",
  "category": "Product Management & Agile",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Product & SLA Context",
      "detail": "B2B/B2C model, contractual enterprise SLAs, and current on-call/triage team structure."
    },
    {
      "field": "Current Bug Volume & Backlog",
      "detail": "Weekly incoming bug count, current open bug age, and pain points between Support and Engineering."
    },
    {
      "field": "Issue Tracker & Escalation Tools",
      "detail": "Tools used (Jira, Linear, Zendesk, PagerDuty, Slack) for intake and tracking."
    },
    {
      "field": "Intake Bug Template",
      "detail": "Minimum reproduction details required before engineering accepts a bug."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Objective Severity Tiers (Sev 1 - Sev 4)",
      "actions": [
        "Lock clear criteria: Sev 1 (Critical outage, data loss, security breach, billing down, no workaround), Sev 2 (Major workflow broken for many users or key customer, painful workaround), Sev 3 (Minor/localized bug, easy workaround exists), Sev 4 (Cosmetic/typo, negligible impact).",
        "Publish concrete examples from your actual product for each tier so classification is unambiguous."
      ]
    },
    {
      "stepTitle": "Set Triage, Response, and Fix SLAs",
      "actions": [
        "Assign SLAs per tier: e.g., Sev 1 (Acknowledge < 15m, Hotfix/Mitigate < 4h), Sev 2 (Triage < 24h, Fix within current sprint / 5 business days), Sev 3 (Triage < 5d, Fix within 30-60d or backlog), Sev 4 (Triage < 10d, Fix opportunistically or close).",
        "Define who has authority to declare Sev 1 (any on-call or Support Lead) vs. downgrade a misclassified ticket."
      ]
    },
    {
      "stepTitle": "Standardize Minimum Repro Intake",
      "actions": [
        "Require a clean bug template: Environment/Account ID, Steps to Reproduce, Expected vs. Actual Behavior, Frequency, and Logs/Screenshot.",
        "Return incomplete tickets to Support with a 'Needs Info' tag rather than letting engineers spend hours guessing."
      ]
    },
    {
      "stepTitle": "Run a Lightweight Triage Cadence",
      "actions": [
        "Hold a 20-minute twice-weekly (or async daily) triage with PM + Eng Lead + Support Rep to classify new bugs and assign owners.",
        "Use a dedicated 15% to 20% sprint bug budget to absorb Sev 2/Sev 3 fixes without blowing up feature commitments."
      ]
    },
    {
      "stepTitle": "Track Bug Health and Chronic Areas",
      "actions": [
        "Monitor SLA compliance %, bug reopen rate, and bug count by product module to spot fragile code needing refactoring.",
        "Auto-close or review Sev 3/4 bugs older than 90 days instead of hoarding an infinite zombie backlog."
      ]
    }
  ],
  "rules": [
    "Severity Matrix: `High Blast Radius + No Workaround = Sev 1`; `Major Workflow + Workaround = Sev 2`; `Localized + Workaround = Sev 3`; `Cosmetic = Sev 4`.",
    "Zero Silent Downgrades: When PM/Eng lowers a ticket's severity from Support's initial tag, they must leave a 1-sentence reason for the customer-facing rep.",
    "Sev-1 Blocker Rule: Active Sev 1 incidents pause non-essential feature work until mitigated.",
    "90-Day Zombie Rule: Sev 4 bugs untouched for 90 days are closed as 'Won't Fix' to keep backlog signal high."
  ],
  "pitfalls": [
    "Letting enterprise sales reps label every cosmetic request as 'Sev 1' to jump the queue.",
    "Conflating missing features with bugs, polluting defect metrics and SLA tracking.",
    "Never allocating sprint capacity for Sev 2/3 bugs, causing chronic tech rot and customer frustration.",
    "Accepting vague bug reports ('Dashboard is broken') with no account ID, browser, or repro steps."
  ],
  "checklist": [
    "Sev 1-4 classification rubric with concrete product-specific examples.",
    "SLA table covering Triage Time, Update Cadence, and Target Resolution per tier.",
    "Standardized Bug Intake Template (Repro steps, Expected vs. Actual, Account/Env, Workaround).",
    "Triage rotation schedule, sprint bug-budget policy, and SLA health dashboard metrics."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
