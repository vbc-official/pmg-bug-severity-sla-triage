#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="273"
SKILL_SLUG="pmg-bug-severity-sla-triage"
REPO_URL="https://github.com/vbc-official/pmg-bug-severity-sla-triage.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Product & SLA Context" "B2B/B2C model, contractual enterprise SLAs, and current on-call/triage team structure."
  printf '  - %s: %s\n' "Current Bug Volume & Backlog" "Weekly incoming bug count, current open bug age, and pain points between Support and Engineering."
  printf '  - %s: %s\n' "Issue Tracker & Escalation Tools" "Tools used (Jira, Linear, Zendesk, PagerDuty, Slack) for intake and tracking."
  printf '  - %s: %s\n' "Intake Bug Template" "Minimum reproduction details required before engineering accepts a bug."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Sev 1-4 classification rubric with concrete product-specific examples."
  printf '%s\n' "2. [ ] SLA table covering Triage Time, Update Cadence, and Target Resolution per tier."
  printf '%s\n' "3. [ ] Standardized Bug Intake Template (Repro steps, Expected vs. Actual, Account/Env, Workaround)."
  printf '%s\n' "4. [ ] Triage rotation schedule, sprint bug-budget policy, and SLA health dashboard metrics."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
