---
name: pmg-bug-severity-sla-triage
description: >-
  Use when: Support and Sales escalate every customer-reported bug as 'Urgent/P0', derailing sprint commitments. Establishes objective Severity (Sev 1-4) and Priority definitions, fast triage SLAs, escalation paths, and bug-budget rules to eliminate 'everything is urgent' chaos between Support, PM, and Engineering. Produces: Sev 1-4 classification rubric with concrete product-specific examples. | Kích hoạt khi cần: Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý - Thiết lập định nghĩa khách quan cho mức độ nghiêm trọng (Sev 1-4), độ ưu tiên, SLA phân loại nhanh, luồng leo thang và ngân sách sửa lỗi để chấm dứt tình trạng việc gì cũng khẩn cấp giữa Support, PM và Engineering..
---

# Consistent Bug Severity Classification and Triage SLAs (Chuẩn hóa phân loại mức độ nghiêm trọng của Bug và SLA xử lý)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Product Management & Agile | **Repository:** `vbc-official/pmg-bug-severity-sla-triage`
> **VI Summary:** Thiết lập định nghĩa khách quan cho mức độ nghiêm trọng (Sev 1-4), độ ưu tiên, SLA phân loại nhanh, luồng leo thang và ngân sách sửa lỗi để chấm dứt tình trạng việc gì cũng khẩn cấp giữa Support, PM và Engineering.

## 1. When to Use / Khi nào kích hoạt
- Support and Sales escalate every customer-reported bug as 'Urgent/P0', derailing sprint commitments.
- Bugs sit in an unreviewed backlog for months with no clear ownership or SLA.
- Setting up a formal bug triage rotation across Product, Engineering, and Customer Support.
- Separating technical Severity (blast radius/workaround) from business Priority (when to fix).

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Separate Severity (objective technical/user impact) from Priority (business scheduling decision).
- Base Severity on two axes: Blast Radius (% of users or tier affected) and Workaround Availability.
- Enforce strict response and resolution SLAs per severity tier so expectations are predictable.
- Protect sprint flow by routing Sev 1/Sev 2 through an explicit interrupt budget while batching Sev 3/Sev 4 into planned capacity.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Product & SLA Context** | B2B/B2C model, contractual enterprise SLAs, and current on-call/triage team structure. |
| **Current Bug Volume & Backlog** | Weekly incoming bug count, current open bug age, and pain points between Support and Engineering. |
| **Issue Tracker & Escalation Tools** | Tools used (Jira, Linear, Zendesk, PagerDuty, Slack) for intake and tracking. |
| **Intake Bug Template** | Minimum reproduction details required before engineering accepts a bug. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Severity Matrix: `High Blast Radius + No Workaround = Sev 1`; `Major Workflow + Workaround = Sev 2`; `Localized + Workaround = Sev 3`; `Cosmetic = Sev 4`.
- Zero Silent Downgrades: When PM/Eng lowers a ticket's severity from Support's initial tag, they must leave a 1-sentence reason for the customer-facing rep.
- Sev-1 Blocker Rule: Active Sev 1 incidents pause non-essential feature work until mitigated.
- 90-Day Zombie Rule: Sev 4 bugs untouched for 90 days are closed as 'Won't Fix' to keep backlog signal high.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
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
