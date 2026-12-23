# ManaCamp website — agent operating instructions

## GitHub and Vercel are the default workflow

1. Inspect the current source and dependencies in GitHub. Create a focused branch, implement changes and open a pull request.
2. Use the connected Vercel project to build a preview for the exact PR revision.
3. Validate the preview build, relevant functionality, responsive presentation and links. Record any checks that could not be performed.
4. Merge through the established review and required-check process, then verify the resulting production deployment. Do not bypass approvals or protection rules.

A local checkout, local dependency installation, Fractal or Desktop Commander is **not a prerequisite** for routine website development. Use local tooling only when a concrete task cannot be completed adequately through GitHub and Vercel; minimize remote calls.

## C2C operating model (owner-approved December 23, 2026)

- Lumi is the primary engineer and technical owner: directly inspect, reason, implement, review and carry work through acceptance using GitHub. Use direct edits for small deterministic changes and direct coding for substantive changes when practical. Do not require a coding agent for ordinary implementation.
- GitHub is the engineering control plane (source, branches, PRs, issues, review and audit). GitHub Actions and Forge are primary execution and verification capabilities, not separate engineering owners. Use existing workflows and exact-revision evidence; Forge independently validates Lumi's or a delegated agent's changes and handles approved build, readiness and release operations.
- GitHub Copilot Cloud is a selective backup/delegation resource when it saves meaningful time or preserves usage; never delegate reflexively. Codex is selective for complex local engineering or physical device QA. Desktop Commander is selective for local or infrastructure work unavailable through existing connectors, GitHub Actions or Forge. Prefer the simplest capable tool and avoid redundant handoffs, duplicated implementation, polling and validation. Reuse relevant unchanged evidence without claiming a required gate passed for an unvalidated revision.
- Workflow: align on goal and acceptance criteria → inspect source → implement on a focused branch → validate proportionately via established CI/Forge (Vercel previews for the marketing site) → hands-on product acceptance when needed → protected merge, authorized release and production verification. Keep ownership with Lumi throughout. Chad owns product direction, meaningful tradeoffs, hands-on acceptance and required approvals; report real blockers and decisions rather than routine success messages. Do not bypass required checks, release fences, exact-commit validation or independent owner authorization.
- Optimize for product outcomes, reliable delivery, time and AI/tool allowance, not maximum delegation or orchestration. Prioritize adoption, returning users and removing genuine obstacles to operation/growth. Do not redesign Forge or add automation unless a measured recurring bottleneck justifies it.

## Forge Visual QA

For meaningful website UI changes, use the existing [Forge Visual QA pilot](https://github.com/Dezolve/Dezolve-Forge/tree/main/visual-qa) after the exact-head Vercel preview is READY. This is a targeted acceptance capability, not a new CI gate or a prerequisite for documentation-only edits. Use the reviewed Forge main revision and existing cached Playwright image on Fractal; do not install a separate browser stack or modify the live Forge worker. Follow the Forge runbook for image rebuilds and invocation.

- Use Desktop Commander to invoke `visual-qa/Run-VisualQA.ps1` from a reviewed, isolated Forge checkout. For the public site use `-Target 'https://www.manacamp.com'`; for an exact authorized preview use its HTTPS origin and `-PreviewShareFromStdin` where authentication is required. Reuse the existing Vercel connector's deployment-specific access only after confirming the origin and finite expiry. Treat the share URL as sensitive; never put it in source, command-line arguments, screenshots, reports, or user-facing output. Connector input can be retained in authorized tool history, so this is not a secret-free transport. Do not disable protection, copy personal cookies, create permanent credentials, or rotate another person's share link without authorization. If approved access is unavailable, record the blocker.
- The current pilot captures homepage and download guidance at 1440×900, 768×1024 and 390×844, checks overflow, page errors, mobile menu open/close and installer URL resolution, and intercepts the automatic installer request with an empty synthetic attachment. Review the JSON report and actual PNG screenshots using Desktop Commander's batched image read (image content blocks). Require the relevant guidance on the adoption preview; extend the reviewed probe deliberately when the target feature changes.
- Distinguish actual product failures from harness failures; record cross-origin console errors and their known or unknown causes. Cropped guidance screenshots hide fixed navigation only during capture; inspect unmodified viewport and interaction screenshots where relevant. The probe is not proof of actual installer execution, native mobile behavior, accessibility conformance, full onboarding or authenticated product E2E. Preserve human experiential acceptance and required checks.
- Keep calls proportionate: one scoped run, bounded result checks and one batch screenshot read where practical. Do not rebuild the cached image for every review. Verify cleanup and record exact preview SHA, tested Forge revision and acceptance results in the PR. After merge verify production deployment, domain assignment and relevant served content.

## Next.js compatibility

<!-- BEGIN:nextjs-agent-rules -->
Next.js versions may introduce breaking changes. Do not assume APIs, conventions or file structure are unchanged.

- For copy, styling, content, documentation and ordinary React/TSX changes that reuse established repository patterns without changing Next.js-specific behavior, inspect the existing source and proceed directly in GitHub. Do not require bundled framework documentation or a local install for these changes.
- When introducing or changing Next.js-specific APIs, routing, rendering, caching, middleware/proxy, configuration or other framework-dependent behavior, check the installed version declared by the repository and consult the relevant version-matched documentation before implementation. Prefer the bundled guides in `node_modules/next/dist/docs/` when available; official documentation for the matching version or the corresponding upstream release source is an acceptable alternative. Heed deprecation notices.
- If relevant compatibility guidance cannot be obtained, identify the specific uncertainty and resolve it before making the affected framework-dependent change. Do not block unrelated, framework-independent work.
<!-- END:nextjs-agent-rules -->

## Scope and verification

Prefer small, reviewable changes that support the current product objective. Preserve existing functionality, security, platform support, accessibility and release safeguards. Do not add new dependencies, infrastructure or redesigns merely to complete routine content work. A successful build is not proof of visual or end-to-end correctness; distinguish verified results from outstanding manual QA.
