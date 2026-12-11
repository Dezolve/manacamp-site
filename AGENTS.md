# ManaCamp website — agent operating instructions

## GitHub and Vercel are the default workflow

1. Inspect the current source and dependencies in GitHub. Create a focused branch, implement changes and open a pull request.
2. Use the connected Vercel project to build a preview for the exact PR revision.
3. Validate the preview build, relevant functionality, responsive presentation and links. Record any checks that could not be performed.
4. Merge through the established review and required-check process, then verify the resulting production deployment. Do not bypass approvals or protection rules.

A local checkout, local dependency installation, Fractal or Desktop Commander is **not a prerequisite** for routine website development. Use local tooling only when a concrete task cannot be completed adequately through GitHub and Vercel; minimize remote calls.

## Next.js compatibility

<!-- BEGIN:nextjs-agent-rules -->
Next.js versions may introduce breaking changes. Do not assume APIs, conventions or file structure are unchanged.

- For copy, styling, content, documentation and ordinary React/TSX changes that reuse established repository patterns without changing Next.js-specific behavior, inspect the existing source and proceed directly in GitHub. Do not require bundled framework documentation or a local install for these changes.
- When introducing or changing Next.js-specific APIs, routing, rendering, caching, middleware/proxy, configuration or other framework-dependent behavior, check the installed version declared by the repository and consult the relevant version-matched documentation before implementation. Prefer the bundled guides in `node_modules/next/dist/docs/` when available; official documentation for the matching version or the corresponding upstream release source is an acceptable alternative. Heed deprecation notices.
- If relevant compatibility guidance cannot be obtained, identify the specific uncertainty and resolve it before making the affected framework-dependent change. Do not block unrelated, framework-independent work.
<!-- END:nextjs-agent-rules -->

## Scope and verification

Prefer small, reviewable changes that support the current product objective. Preserve existing functionality, security, platform support, accessibility and release safeguards. Do not add new dependencies, infrastructure or redesigns merely to complete routine content work. A successful build is not proof of visual or end-to-end correctness; distinguish verified results from outstanding manual QA.
