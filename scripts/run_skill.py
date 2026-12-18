#!/usr/bin/env python3
"""Python runner and input validator for pmg-bug-severity-sla-triage."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
