# Consistent Bug Severity Classification and Triage SLAs (Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý)

> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-bug-severity-sla-triage` | **License:** MIT

- **EN:** Establishes objective Severity (Sev 1-4) and Priority definitions, fast triage SLAs, escalation paths, and bug-budget rules to eliminate 'everything is urgent' chaos between Support, PM, and Engineering.
- **VI:** **Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý** - Thiết lập định nghĩa khách quan cho mức độ nghiêm trọng (Sev 1-4), độ ưu tiên, SLA phân loại nhanh, luồng leo thang và ngân sách sửa lỗi để chấm dứt tình trạng việc gì cũng khẩn cấp giữa Support, PM và Engineering.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Consistent Bug Severity Classification and Triage SLAs** (**Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Support and Sales escalate every customer-reported bug as 'Urgent/P0', derailing sprint commitments.
- Bugs sit in an unreviewed backlog for months with no clear ownership or SLA.
- Setting up a formal bug triage rotation across Product, Engineering, and Customer Support.
- Separating technical Severity (blast radius/workaround) from business Priority (when to fix).

**Sample Prompts (EN / VI):**
- *"Use `pmg-bug-severity-sla-triage` to execute Consistent Bug Severity Classification and Triage SLAs for my current project."*
- *"Áp dụng skill `pmg-bug-severity-sla-triage` (Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Consistent Bug Severity Classification and Triage SLAs."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Separate Severity (objective technical/user impact) from Priority (business scheduling decision).
- Base Severity on two axes: Blast Radius (% of users or tier affected) and Workaround Availability.
- Enforce strict response and resolution SLAs per severity tier so expectations are predictable.
- Protect sprint flow by routing Sev 1/Sev 2 through an explicit interrupt budget while batching Sev 3/Sev 4 into planned capacity.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Product & SLA Context** | B2B/B2C model, contractual enterprise SLAs, and current on-call/triage team structure. |
| **Current Bug Volume & Backlog** | Weekly incoming bug count, current open bug age, and pain points between Support and Engineering. |
| **Issue Tracker & Escalation Tools** | Tools used (Jira, Linear, Zendesk, PagerDuty, Slack) for intake and tracking. |
| **Intake Bug Template** | Minimum reproduction details required before engineering accepts a bug. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Product & SLA Context": "<B2B/B2C model, contractual enterprise SLAs, and >",
  "Current Bug Volume & Backlog": "<Weekly incoming bug count, current open bug age,>",
  "Issue Tracker & Escalation Tools": "<Tools used (Jira, Linear, Zendesk, PagerDuty, Sl>",
  "Intake Bug Template": "<Minimum reproduction details required before eng>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Objective Severity Tiers (Sev 1 - Sev 4)
  - Lock clear criteria: Sev 1 (Critical outage, data loss, security breach, billing down, no workaround), Sev 2 (Major workflow broken for many users or key customer, painful workaround), Sev 3 (Minor/localized bug, easy workaround exists), Sev 4 (Cosmetic/typo, negligible impact).
  - Publish concrete examples from your actual product for each tier so classification is unambiguous.

### Step 2: Set Triage, Response, and Fix SLAs
  - Assign SLAs per tier: e.g., Sev 1 (Acknowledge < 15m, Hotfix/Mitigate < 4h), Sev 2 (Triage < 24h, Fix within current sprint / 5 business days), Sev 3 (Triage < 5d, Fix within 30-60d or backlog), Sev 4 (Triage < 10d, Fix opportunistically or close).
  - Define who has authority to declare Sev 1 (any on-call or Support Lead) vs. downgrade a misclassified ticket.

### Step 3: Standardize Minimum Repro Intake
  - Require a clean bug template: Environment/Account ID, Steps to Reproduce, Expected vs. Actual Behavior, Frequency, and Logs/Screenshot.
  - Return incomplete tickets to Support with a 'Needs Info' tag rather than letting engineers spend hours guessing.

### Step 4: Run a Lightweight Triage Cadence
  - Hold a 20-minute twice-weekly (or async daily) triage with PM + Eng Lead + Support Rep to classify new bugs and assign owners.
  - Use a dedicated 15% to 20% sprint bug budget to absorb Sev 2/Sev 3 fixes without blowing up feature commitments.

### Step 5: Track Bug Health and Chronic Areas
  - Monitor SLA compliance %, bug reopen rate, and bug count by product module to spot fragile code needing refactoring.
  - Auto-close or review Sev 3/4 bugs older than 90 days instead of hoarding an infinite zombie backlog.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Severity Matrix: `High Blast Radius + No Workaround = Sev 1`; `Major Workflow + Workaround = Sev 2`; `Localized + Workaround = Sev 3`; `Cosmetic = Sev 4`.
- Zero Silent Downgrades: When PM/Eng lowers a ticket's severity from Support's initial tag, they must leave a 1-sentence reason for the customer-facing rep.
- Sev-1 Blocker Rule: Active Sev 1 incidents pause non-essential feature work until mitigated.
- 90-Day Zombie Rule: Sev 4 bugs untouched for 90 days are closed as 'Won't Fix' to keep backlog signal high.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Letting enterprise sales reps label every cosmetic request as 'Sev 1' to jump the queue.
- [!] Conflating missing features with bugs, polluting defect metrics and SLA tracking.
- [!] Never allocating sprint capacity for Sev 2/3 bugs, causing chronic tech rot and customer frustration.
- [!] Accepting vague bug reports ('Dashboard is broken') with no account ID, browser, or repro steps.

### Verification Checklist
- [ ] Sev 1-4 classification rubric with concrete product-specific examples.
- [ ] SLA table covering Triage Time, Update Cadence, and Target Resolution per tier.
- [ ] Standardized Bug Intake Template (Repro steps, Expected vs. Actual, Account/Env, Workaround).
- [ ] Triage rotation schedule, sprint bug-budget policy, and SLA health dashboard metrics.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pmg-bug-severity-sla-triage.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pmg-bug-severity-sla-triage` (Windows) or `~/.gemini/config/plugins/pmg-bug-severity-sla-triage` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pmg-bug-severity-sla-triage/` into `.agents/skills/pmg-bug-severity-sla-triage` or `.claude/skills/pmg-bug-severity-sla-triage`.

### Repository Layout / Cấu trúc tệp
```text
pmg-bug-severity-sla-triage/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pmg-bug-severity-sla-triage/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
