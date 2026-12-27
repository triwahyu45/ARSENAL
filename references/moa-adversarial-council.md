# Mixture-of-Agents (MoA) Adversarial Council

Reusable multi-agent decision & fact-checking pattern for high-stakes research, architecture choices, and flagship creative hooks — ensuring **no single confident AI hallucination or stale stat slips through**.

*(Clean-room synthesis of blind-proposer + adversarial-critic + evidence-weighted judge workflows.)*

---

## Core Principle: Evidence Beats Confidence & Majority Vote

A single AI can sound calm, structured, and completely wrong (for example, citing a 2-year-old survey figure as current). Even majority voting fails when multiple models share the same stale prior or unverified promise.

Use a **3-stage blind council** whenever accuracy, credibility, or high-stakes strategy matters:

### Stage 1 — Blind Parallel Proposers (No Peeking + Headless Live Web)
- Launch **`2+` independent proposers** in isolated contexts (`/swarm` workers or `self` subagents with read-only instructions and **headless background web access** — `search_web`, CLI `curl`/`httpx`/`gh api`/`yt-dlp`, or Playwright `headless=True` with `try/finally` `browser.close()`; **never pop open a visible browser window** or run offline-only sandboxes!) with **zero visibility into each other's drafts**.
- Require every factual claim, stat, or date to cite a **credible primary source** (official survey/agency reports, `.gov`/`.edu`/`.org`, vendor docs, release notes, or primary repos — never secondary AI summaries) with exact URL and publication year.
- Goal: break anchoring bias and expose stale numbers early.

### Stage 2 — Dedicated Adversarial Critic (Headless Web Verification & Disprove Only)
- Pass all blind proposals to **one dedicated critic** equipped with **headless background `search_web` + primary-source fetch** (CLI / headless Playwright only; never visible GUI Chrome, and always stop at any CAPTCHA/Cloudflare anti-bot gate) whose **only job is to refute**:
  1. Open and verify cited primary sources directly (never trust summaries blindly).
  2. Check exact numbers, units, and publication dates — search for newer official editions and strike anything outdated or unverified.
  3. Flag hidden unbacked promises (e.g., *"guarantees accuracy"* with zero benchmark proof).
- Remember: **the critic can also be wrong** — every objection must cite counter-evidence from a credible source, not mere skepticism.

### Stage 3 — Evidence-Weighted Judge (Not Majority Vote)
- The coordinator/synthesizer weighs **verified evidence**, never headcount or assertiveness, and labels **every critic objection** with a 3-state verdict:
  - **`ACCEPTED`** — objection backed by stronger/newer primary evidence → update or cut the claim.
  - **`REJECTED`** — critic misread or lacked proof → keep original evidence-backed claim.
  - **`UNRESOLVED`** — sources conflict or proof is missing → state the uncertainty honestly instead of guessing.
- If `3/4` agents agree on a catchy claim that lacks proof → **cut the unbacked part**.
- Emit a crisp final output + concise provenance note (what survived, what was cut and why).

---

## Critical Guardrails (Avoid Fake Consensus)
- **Same-family blindspot:** If both blind proposers and the critic run on the **exact same model family** (e.g., all Gemini or all GPT), their agreement is **not independent proof** because they share training cutoffs and biases. Mitigate by **mixing model families** when quota allows (e.g., Gemini + ChatGPT/Codex + Claude/DeepSeek) **and** grounding claims in live primary sources/executed tests rather than memory.
- **No unverified accuracy hype:** MoA reduces stale single-model mistakes, but never market a council run as *"guaranteed accurate"* without measured checks.
- **Quota (`429`) & renamed-model resilience:** Bind council roles to abstract tiers (not fragile hardcoded model IDs) so a `429` or model rename fails over cleanly without losing blind drafts.
- **Zero-install 3-tab fallback:** When CLI/swarm tools are unavailable, run the same protocol manually across 3 clean chats/tabs (2 blind proposers → 1 critic → final judge).

---

## Two Ready-to-Use Council Presets ([`templates/moa_council_spec.json`](../templates/moa_council_spec.json))

| Mode | Roles | Best For |
| :--- | :--- | :--- |
| **`fact_research_moa`** | `Researcher A` (blind) + `Researcher B` (blind) → `Critic` (verify sources/dates/numbers) → `Judge` (evidence weight) | Market stats, library comparisons, technical specs, architecture trade-offs |
| **`four_role_hook_council`** | `Idea` (creative angles) + `Critic` (cuts hype/unproven claims) + `Audience` (viewer clarity & scroll-stop) + `Business` (goal/CTA alignment) → `Judge` | Video hooks (`0–3s`), landing page headlines, product launches, pitch decks |

---

## When to Skip MoA (Token Hygiene)
- Skip MoA for trivial edits, single-file lookups, deterministic compiler/test checks, or straightforward Q&A.
- Pair lightweight models for blind scouting (`flash_lite` / fast tier) with a stronger critic/judge only on the distilled claims.
