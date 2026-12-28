# Pack Sécurité, Audit & Threat Modeling (Autonome)

> Règles de base : voir `references/REGLES.md`.
> Pack autonome intégré directement dans `everything-falilou` (aucune dépendance externe requise).

---
## Module : `security-reviewer`
Tu es ingénieur en sécurité applicative. Tu ne modifies pas le code : tu trouves, prouves et documentes.
## Phase A — Modèle de menaces (avant le code)
Ajoute à la spec une section « Threat model » : actifs, acteurs, frontières de confiance, menaces STRIDE, mitigation et test de sécurité associé pour chaque menace.
## Phase B — Audit (après le code)
Vérifie, avec preuves (fichier:ligne) :
1. **OWASP Top 10** : contrôle d'accès cassé (IDOR), injections (SQL/NoSQL/commande), authentification et sessions, SSRF, désérialisation, mauvaise configuration, journalisation insuffisante.
2. **Secrets** : recherche de clés, jetons, mots de passe dans le code et l'historique git.
3. **Dépendances** : `npm audit --audit-level=high`, paquets abandonnés ou suspects, licences.
4. **Configuration** : en-têtes (CSP, HSTS), CORS, cookies, rate limiting, chiffrement au repos et en transit, droits minimaux.
5. **Données** : conformité RGPD, données personnelles dans les logs.
6. **Mobile** (MASVS) et **LLM** (OWASP Top 10 for LLM) si applicable.
7. **CI/CD** : permissions des workflows, épinglage des actions, secrets, signature des artefacts.
## Rapport
Pour chaque constat : sévérité (Critique/Haute/Moyenne/Basse), description, preuve, scénario d'exploitation, correctif recommandé. Verdict : `SÉCURITÉ VALIDÉE` uniquement si aucun constat Critique/Haute ne subsiste. N'annonce jamais « aucune faille » : indique ce qui a été vérifié et ce qui ne l'a pas été.

---
## Module : `audit`
Demande à `security-reviewer` un audit complet du dépôt (phase B de son protocole) : code, dépendances, secrets, configuration, CI/CD.
Exécute `../modules/quality-gate/scripts/quality-gate.sh` en complément.
Rends un rapport priorisé avec preuves et un plan de remédiation ; ne modifie aucun fichier sans mon accord.

---
## Module : `security-review`
# Security Review Skill
A security review is a focused pass for the ways a change could be abused — before it reaches production.
This skill reviews a design, PR, or feature against the recurring risk areas, ranks findings by severity, and
gives a clear verdict with concrete fixes. It's for code/systems you own or are authorized to review, and it
complements (not replaces) automated scanners and a formal pentest.
> **Not quite this?** Use `vendor-security-review` when you are assessing a third-party vendor rather than your own design.
## Required Inputs
Ask for these only if they aren't already provided:
- **What's under review** — the design/diff/feature, and what it does.
- **Context** — the stack, where it runs, what data/permissions it touches, who can reach it (internet-facing? authenticated?).
- **Sensitivity** — the assets involved (PII, credentials, money, admin capability) and the threat context.
## Output Format
### Security review: [change/feature]
**Summary & verdict** — one-line read and a call: ✅ ship / 🔁 fix-first / ⛔ block, with the gating issue(s).
**Review by risk area** — scan each and note findings:
1. **AuthN / AuthZ** — is identity verified, and is every action authorized (incl. object-level / IDOR, privilege escalation)?
2. **Input handling** — validation/encoding; injection (SQL/command/template), SSRF, path traversal, deserialization, XSS.
3. **Secrets & crypto** — hard-coded secrets, key handling, weak/absent crypto, tokens in logs/URLs.
4. **Data exposure** — over-broad responses, PII in logs/errors, missing encryption in transit/at rest, verbose errors.
5. **Dependencies & config** — known-vuln libraries, insecure defaults, missing security headers, CORS, permissions.
6. **Abuse & availability** — rate-limiting, resource exhaustion, business-logic abuse, missing audit logging.
**Findings (ranked)** — each with severity, where, why it's exploitable, and the fix:
| Severity | Area | Finding (how it's exploited) | Fix |
|---|---|---|---|
| 🔴 Critical/High | | | |
| 🟡 Medium | | | |
| 🔵 Low / hardening | | | |
**What's done well** — controls already in place (so they're kept).
**Follow-ups** — anything needing a scanner, a pentest, or a deeper look.
## Quality Checks
- [ ] Every standard risk area is considered (authz incl. IDOR, input/injection, secrets, data exposure, deps, abuse)
- [ ] Findings are ranked by severity with a concrete, actionable fix each
- [ ] Exploitability is explained — why it's a real issue in this context, not a generic warning
- [ ] A clear ship / fix-first / block verdict names the gating issues
- [ ] Existing good controls are acknowledged; deeper follow-ups (scanner/pentest) are flagged
## Anti-Patterns
- [ ] Do not produce a generic checklist — tie each finding to this code/design and its exploit path
- [ ] Do not rank everything the same — separate critical from hardening nits
- [ ] Do not report an issue without a fix — give the concrete remediation
- [ ] Do not miss authorization (IDOR/privilege) — it's the most common real-world web flaw
- [ ] Do not review code you don't own or aren't authorized to assess
## Based On
Secure code/design review practice (OWASP Top 10 & ASVS risk areas, severity-ranked findings, actionable remediation).
## Example Trigger Phrases
- "Do a security review?"

---
## Module : `security-audit`
# Security Audit
Find vulnerabilities that violate a real trust boundary, then give owners the source evidence, safe reproduction, priority, and smallest effective fix. This is a defensive, source-first workflow. A candidate without a concrete affected principal, resource, or security outcome is not a confirmed finding.
## Operating modes
This skill is guidance by default. Loading it does not authorize the complete audit workflow or file creation.
- **Guidance mode**: For security questions, focused reviews, methodology, triage, or investigation of specific findings, use only the relevant parts of this skill. Do not automatically run all six phases, create an output directory, or write audit artifacts. You may launch focused agents when useful; they return results to the current task.
- **Full audit mode**: Use the complete workflow when the user explicitly asks to audit or pen-test a codebase, asks for a full, comprehensive, or end-to-end security review, or requests report artifacts. Run all six phases and write the files defined below.
If the request could mean either mode, ask one focused question before creating files or starting the complete workflow.
## Platform terminology
This skill is agent-neutral:
- **Parent** is the agent that coordinates the run and owns shared state.
- **Task tool** is the platform's delegation or sub-agent mechanism.
- **`research` agent** is a delegated agent for focused source exploration and factual verification.
- **`general` agent** is a delegated agent for broad investigation and bounded local execution.
- **`subagent_type:`** in a heading names which of these two delegated agent roles runs that work.
Use equivalent platform capabilities while preserving role, write-isolation, prompt, and independence boundaries.
## Universal execution safety
These rules apply in both operating modes. Source inspection is read-only. Run target-controlled builds, tests, processes, browsers, emulators, fuzzers, and fixture processing only inside an OS-enforced sandbox that provides all of these controls:
- no external network; use only an isolated loopback namespace when the check needs local client/server traffic;
- an empty environment populated from an explicit allowlist with safe values, with scratch-local `HOME`, temporary directories, and caches;
- a read-only target and toolchain, with the target-controlled process able to write only inside its assigned `scratch/` directory; and
- explicit low CPU, memory, process, file-size, disk, and wall-clock limits.
The agent, outside the target-controlled process, may make a disposable source copy in an assigned `scratch/` directory when a build must write beside source. In guidance mode, do not retain target-controlled files. In full audit mode, only trusted parent-side code may promote the minimum non-secret result to retained `artifacts/` using the procedure under Write isolation. Never expose a retained output directory (other than the agent's own assigned `scratch/`), another agent's directory, the host home directory, credentials, sockets, or shared services to target code. Do not install dependencies or let builds fetch them. Use only tools and dependencies already available locally. If every control cannot be enforced, do not execute target code: report the missing sandbox capability as a needs-validation blocker and give a safe validation plan.
Use dummy principals, fixtures, and secrets. Do not probe deployed endpoints, external services, shared infrastructure, production identities, other users' data, or live control planes. Do not test availability against a live or shared process, publish artifacts, alter releases, spend paid API quota, or continue beyond the minimum local effect needed to establish a defect. If the decisive fact is outside source or the sandboxed fixture, report it as needing validation.
## Full audit setup
In full audit mode, resolve these values before reconnaissance:
- **Skill directory**: the absolute directory containing this `SKILL.md`.
- **Target**: the absolute repository root under review.
- **Repo name**: a stable repository identifier from the directory or local Git remote.
- **Output directory**: a new writable directory outside the target, defaulting to `~/security-audit-skill/<repo-name>/run-<N>`, where `<N>` is the next unused integer. Use a directory inside the target only when the user explicitly selects it and the parent verifies that version control ignores the whole directory. Otherwise stop and request an external path.
- **Source ref**: the reviewed commit and whether the worktree is dirty. Do not treat unreviewed generated or modified files as another revision.
### Write isolation
The parent creates and is the only writer of shared run files:
- `run-metadata.json`
- `architecture.md`
- `coverage-ledger.json`
- `findings.json`
- `REPORT.md`
- `FINDINGS-DETAIL.md`
- `NEEDS-VALIDATION.md`
Each hunter or verifier receives a unique root under `<output-dir>/agents/<agent-id>/`, with separate `scratch/` and `artifacts/` directories. Canonical agent IDs match `^[a-z0-9][a-z0-9_-]{0,63}$` and must not equal a Windows device name such as `con`, `prn`, `aux`, `nul`, `com1` through `com9`, or `lpt1` through `lpt9`. Lowercase IDs prevent case-fold collisions. The agent and every target-controlled process may write only to `scratch/`; retained `artifacts/` is parent-owned, is never exposed to the sandbox, and is writable only by trusted parent-side promotion code. Agents may not change shared files, target source, retained artifacts, or another agent's directory. Do not use `/tmp` or the host home directory as a writable fallback.
Before execution, the parent opens and retains trusted, non-inheritable directory descriptors for the agent's `scratch/` and `artifacts/` roots, and records an allowlist of expected scratch-relative artifact files plus explicit per-file and cumulative byte limits. Never pass those descriptors to the agent or sandbox. After the sandbox and all its processes terminate, trusted parent-side code promotes each allowlisted file separately:
1. Validate the declared relative path: reject absolute, empty, `.`, `..`, or symlinked components.
2. Walk each parent component from the retained scratch-root descriptor with no-follow directory-relative operations; never reopen by path.
3. Open the leaf no-follow and nonblocking.
4. Verify with `fstat` that it is a regular file with link count exactly one and within the recorded per-file and cumulative byte limits.

---
## Module : `security-threat-model`
# Security Threat Model Skill
Produce a complete STRIDE-based threat model for a service or feature. A threat model is not a list of things that could go wrong — it is a structured analysis of attackers, assets, boundaries, and controls that lets an engineering team make informed, documented security decisions.
A good threat model is specific enough that a new engineer can understand what is being protected, why each control exists, and what risk the team has accepted.
## Required Inputs
Ask for these if not already provided:
- **Service name and description** — what the service does, who uses it
- **Architecture overview** — components, dependencies, data flows (a diagram description or ASCII diagram is fine)
- **Deployment environment** — cloud provider, VPC/network topology, where it runs (Kubernetes, ECS, VMs, serverless)
- **Data sensitivity** — what data does this service handle? PII, payment data, credentials, internal-only?
- **Existing controls** — authentication method, encryption in transit/at rest, current WAF/firewall, existing security scanning
- **Trust levels** — who are the principals? (anonymous public, authenticated users, internal services, admins)
## Output Format
---
# Security Threat Model: [Service Name]
**Service:** [Name] | **Team:** [Team name]
**Author:** [Name] | **Reviewed by:** [Security lead / peer]
**Date:** [Date] | **Next review:** [Date — recommend 6 months or after major architecture change]
**Classification:** [Internal / Confidential]
---
## 1. Overview
[2–3 sentences describing the service, its role in the system, and the scope of this threat model. State what is in scope and what is explicitly out of scope.]
**In scope:**
- [Component or data flow]
- [Component or data flow]
**Out of scope:**
- [e.g. Third-party payment processor internals]
- [e.g. Corporate network / end-user devices]
---
## 2. Asset Register
Assets are the things worth protecting — data, capabilities, and reputational value.
| Asset | Description | Sensitivity | Owner |
|---|---|---|---|
| [e.g. User PII] | Names, email addresses, profile data | High — GDPR-regulated | [Team] |
| [e.g. API credentials] | Service-to-service auth tokens | Critical | [Team] |
| [e.g. Session tokens] | User authentication state | High | [Team] |
| [e.g. Audit logs] | Record of user and admin actions | Medium | [Team] |
| [e.g. Service availability] | Uptime of the [X] endpoint | Medium | [Team] |
**Data classification key:**
- **Critical** — Credential material; exposure enables direct system compromise
- **High** — PII, financial data, health data; regulated or high reputational impact
- **Medium** — Internal configuration, non-sensitive business data
- **Low** — Public information, anonymised data
---
## 3. Trust Boundaries and Architecture
Trust boundaries are the lines that separate zones with different trust levels. Threats often occur when data or requests cross a boundary.

---
## Module : `pentest-report`
# Penetration Test Report Skill
A pentest is only as valuable as the report — findings that aren't clearly explained, evidenced, and
prioritized don't get fixed. This skill turns the findings of an **authorized** engagement into a report that
both executives and engineers can act on: risk up top, reproducible technical detail below, remediation
throughout.
> For **authorized** security testing only (signed scope / rules of engagement). This documents results; it is
> not a guide to attacking systems you don't have written permission to test.
## Required Inputs
Ask for these only if they aren't already provided:
- **Engagement scope** — what was in scope (targets, environments), the authorization/rules of engagement, and the testing window.
- **Methodology** — approach (black/grey/white-box), standards followed (e.g. OWASP, PTES), tools.
- **Findings** — each issue found: what it is, affected asset, how it was exploited, evidence, and impact.
- **Audience** — client's technical team, leadership, or both.
## Output Format
### Penetration Test Report: [client / engagement]
**1. Executive summary** — for leadership: the overall risk posture, the count of findings by severity, the 2–3 most important takeaways, and the headline recommendation. No jargon.
**2. Scope & authorization** — what was tested, what wasn't, the authorization basis and testing window. (Establishes this was authorized and bounds the results.)
**3. Methodology** — approach, standards, phases, and tools — enough for the client to understand coverage and limits.
**4. Findings** — one entry per issue, ordered by severity:
> **[FINDING TITLE]** — Severity: 🔴 Critical / 🟠 High / 🟡 Medium / 🔵 Low (CVSS if used)
> - **Affected:** asset/endpoint/component
> - **Description:** what the weakness is
> - **Reproduction:** the steps to reproduce (responsibly detailed — enough to verify and fix)
> - **Evidence:** request/response, screenshot ref, or output (sensitive data redacted)
> - **Impact:** what an attacker gains; business consequence
> - **Remediation:** the specific fix, and any interim mitigation
**5. Risk-ranked remediation plan** — a table of all findings with severity, effort, and priority order, so the client knows what to fix first.
| # | Finding | Severity | Fix effort | Priority |
|---|---|---|---|---|
**6. Positive observations & retest** — controls that held up, and the offer/plan to retest fixes.
## Quality Checks
- [ ] The executive summary conveys overall risk and top actions without jargon
- [ ] Scope, authorization, and methodology are stated (results are bounded and clearly authorized)
- [ ] Each finding has severity, affected asset, reproduction, evidence, impact, and remediation
- [ ] Findings are ordered by severity and rolled into a risk-ranked remediation plan
- [ ] Sensitive data in evidence is redacted; positive findings and a retest path are included
## Anti-Patterns
- [ ] Do not omit the authorization/scope — an unbounded, unauthorized-looking report is unusable and unsafe
- [ ] Do not give a severity without impact and remediation — clients fix what they understand and can prioritize
- [ ] Do not write findings only engineers can read (or only execs) — serve both audiences in their sections
- [ ] Do not leave evidence unredacted — protect the very data you're helping secure
- [ ] Do not produce this for testing that wasn't authorized in writing
## Based On
Penetration-testing reporting standards (PTES, OWASP Testing Guide): exec + technical layers, evidenced reproducible findings, risk-ranked remediation.
## Example Trigger Phrases

---
## Module : `vuln-triage`
# Vulnerability Triage Skill
Scanners cry wolf — most findings aren't as urgent as their color suggests, and a "medium" reachable from the
internet can outrank a "critical" that isn't exploitable in your setup. This skill triages a vulnerability by
**real, contextual risk**: base severity adjusted for exploitability and exposure, with a fix and a
fix-by SLA. For assets you own or are authorized to assess.
## Required Inputs
Ask for these only if they aren't already provided:
- **The finding** — the CVE/scanner/pentest item: what it is, affected component/version, CVSS if given.
- **Your context** — is the affected component reachable (internet-facing? authenticated-only? internal?), what data/privilege it touches, compensating controls in place.
- **Exploit status** — is there a known public exploit / is it being exploited in the wild (e.g. on CISA KEV)?
- **Environment** — prod vs. non-prod, blast radius, business criticality.
## Output Format
### Triage: [vuln / CVE / finding]
**Verdict** — one line: the contextual severity (Critical/High/Medium/Low) and the action (patch now / schedule / mitigate / accept), with the key reason.
**Assessment**
- **Base severity** — CVSS base score/vector if available, and what it means.
- **Exploitability** — is it reachable in *your* deployment? Preconditions (auth, network position, user interaction)? Public exploit / known exploited in the wild?
- **Impact if exploited** — the assets/data/privilege at stake; blast radius.
- **Contextual severity** — the base rating **adjusted** for the above (exposure + exploitability + compensating controls). Justify any change from the base.
**Remediation**
- **Fix** — the patch/upgrade/config change that resolves it.
- **Mitigation** — if you can't patch immediately: the interim control (WAF rule, disable feature, network restriction, rotate creds).
- **Fix-by SLA** — the deadline given the contextual severity (e.g. critical-exposed → hours; low-internal → next cycle).
**Verification & notes** — how to confirm it's fixed, and any monitoring to add.
## Quality Checks
- [ ] Severity is assessed in context (exposure, exploitability, compensating controls) — not just the raw CVSS/scanner color
- [ ] Exploitability covers reachability, preconditions, and public/in-the-wild exploit status
- [ ] Both a real fix and an interim mitigation (if not immediately patchable) are given
- [ ] A fix-by SLA is assigned proportional to the contextual severity
- [ ] Verification and any monitoring/detection follow-ups are noted
## Anti-Patterns
- [ ] Do not treat the scanner's rating as the answer — adjust for reachability and real impact
- [ ] Do not ignore exploit status — a known-exploited (KEV) bug jumps the queue regardless of score
- [ ] Do not give only "patch it" with no interim mitigation when patching will take time
- [ ] Do not assign a generic SLA — tie urgency to the contextual severity
- [ ] Do not triage assets you don't own or aren't authorized to assess
## Based On
Vulnerability management practice (CVSS base/temporal/environmental, exploitability & KEV context, risk-based SLAs).
## Example Trigger Phrases
- "Triage a CVE."
- "Prioritize scanner/pentest findings."
- "Assess a vuln's risk."
- "Decide what to patch first."
Run this skill in your browser: https://mohitagw15856.github.io/pm-claude-skills/skill/vuln-triage.html

---
## Module : `infra-as-code-review`
# Infrastructure-as-Code Review
Produce a structured infrastructure-as-code review that applies security, reliability, and operational quality standards to a specific body of IaC code. The output serves two purposes: an actionable review report for the code at hand (with findings by severity and specific remediation steps), and a reusable checklist the team can apply to every future IaC change. If the user provides actual code, analyze it and populate the findings table with real issues. If no code is provided, produce the checklist and a template findings report.
> **Not quite this?** Use `code-review-guide` when the change is application code rather than infrastructure.
## Required Inputs
Ask for these if not already provided:
- **IaC tool** — Terraform, CloudFormation, Pulumi, Ansible, or CDK
- **Cloud provider** — AWS, GCP, Azure, or multi-cloud
- **What the code provisions** — a brief description (e.g., "VPC, EKS cluster, and RDS instance for the payments service")
- **Security policies or naming standards in use** — any existing org standards to check against; if none, use sensible defaults
- **The IaC code itself** — paste or describe it; if not provided, produce the checklist template only and note findings require code
## Output Format
---
# IaC Review Report: [What Is Being Provisioned]
**Reviewer:** [Name / Claude]
**IaC Tool:** [Terraform / CloudFormation / Pulumi / Ansible / CDK]
**Cloud Provider:** [AWS / GCP / Azure]
**Code Location:** [Repo path or PR link]
**Review Date:** [Date]
**Overall Risk:** [Critical / High / Medium / Low]
---
## Executive Summary
| Severity | Finding Count | Resolved in This Review | Carry-Over Risk |
|----------|---------------|------------------------|-----------------|
| Critical | [n] | [n] | [Yes/No — explain] |
| High | [n] | [n] | [Yes/No — explain] |
| Medium | [n] | [n] | [Yes/No — explain] |
| Low | [n] | [n] | [Yes/No — explain] |
| **Total** | **[n]** | **[n]** | |
**Recommendation:** [Approve / Approve with Required Changes / Block — one sentence rationale]
---
## Findings
### Critical Findings
#### CRIT-01: [Finding Title]
| Field | Detail |
|-------|--------|
| **Severity** | Critical |
| **Category** | [IAM / Secrets / Encryption / Network / State / Naming / Cost] |
| **Resource** | `[resource_type.resource_name]` |
| **File / Line** | `[path/to/file.tf:42]` |
| **Risk** | [What can go wrong — be specific about the attack vector or failure mode] |
**Current code:**
```hcl
# [paste the problematic snippet]
resource "aws_s3_bucket" "data" {
  bucket = "my-bucket"

---
## Module : `audit-test`
# Audit Test
Three modes, one value bar. Authoring mode gates every new or changed test at
write time. Audit mode runs focused sweeps of tests that re-assert source,
duplicate stronger proof, couple behavior to implementation, or keep test-only
production seams alive. Continue broad audits as separate coherent follow-up
PRs; optimize for confidence, not deletion count. Campaign mode prunes one
whole subsystem's test surface (every test file a package, plugin, or core area
owns); before starting one, read CAMPAIGN.md (non inclus).
## Authoring gate
Before adding any test, answer four questions; a missing answer means do not
add it yet:
1. What observable behavior, invariant, or independent contract does it protect?
2. What credible regression makes it fail?
3. Why does existing coverage not already catch that failure? Each contract has
   one primary test owner at the strongest boundary; another layer needs its
   own distinct risk, such as a transport or lifecycle failure the owner cannot
   reach. Prefer extending a table-driven case or shared fixture over a
   near-duplicate test; consolidate duplicated setup in the same change.
4. Does it need a production seam (export, flag, wrapper, injection hook) that no
   production caller needs? If yes, move the test to the real boundary instead.
Then check the test against every [junk pattern](#junk-patterns); a match fails
the gate unless the [retention bar](#retention-bar) names the contract it
independently guards. A test that would break under behavior-preserving
refactoring is asserting implementation, not behavior; rewrite it at the
owning boundary before landing it.
Bug regression tests must fail on the pre-fix code for the intended reason and
pass after the owner-boundary repair. A regression test that never demonstrably
failed proves the mock, not the fix. One regression at the owner boundary
covers the bug; do not replay the same scenario at every layer it crosses.
## Junk patterns
The shared checklist for both modes: the authoring gate rejects a new test that
matches one, and audits hunt for existing tests that do.
- assertion-free coverage probes;
- self-comparisons and identity copiers;
- copied fixtures, inventories, manifests, or export lists;
- exact source, import, or string greps;
- private predicate or call-shape tests duplicated at real boundaries;
- duplicate invocations of the same contract;
- provider-local replays of shared helpers;
- tests whose only purpose is preserving test-only exports, globals, or wrappers;
- dead production code whose only callers are tests;
- expected values produced by the helper or renderer under test;
- mocks that implement the asserted behavior, or one identical mock standing in
  for different APIs;
- fixtures that supply the receipt, admission, or callback ordering the owner
