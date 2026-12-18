#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
