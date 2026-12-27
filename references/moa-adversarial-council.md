# Mixture-of-Agents (MoA) Adversarial Council

Reusable multi-agent decision & fact-checking pattern for high-stakes research, architecture choices, and flagship creative hooks — ensuring **no single confident AI hallucination or stale stat slips through**.

*(Clean-room synthesis of blind-proposer + adversarial-critic + evidence-weighted judge workflows.)*

---

## Core Principle: Evidence Beats Confidence & Majority Vote

A single AI can sound calm, structured, and completely wrong (for example, citing a 2-year-old survey figure as current). Even majority voting fails when multiple models share the same stale prior or unverified promise.

Use a **3-stage blind council** whenever accuracy, credibility, or high-stakes strategy matters:

### Stage 1 — Blind Parallel Proposers (No Peeking)
- Launch **`2+` independent proposers** in isolated contexts (`invoke_subagent` or separate `/swarm` briefs) with **zero visibility into each other's drafts**.
- Require every factual claim, stat, or date to include its primary source URL/file and publication year.
- Goal: break anchoring bias and expose divergence early.

### Stage 2 — Dedicated Adversarial Critic (Disprove Only)
- Pass all blind proposals to **one dedicated critic** whose **only job is to refute**:
  1. Open and verify cited primary sources (never trust summaries blindly).
  2. Check exact numbers, units, and publication dates — strike anything outdated or unverified.
  3. Flag hidden unbacked promises (e.g., *"guarantees accuracy"* with zero benchmark proof).
- Remember: **the critic can also be wrong** — every objection must cite counter-evidence, not mere skepticism.

### Stage 3 — Evidence-Weighted Judge (Not Majority Vote)
- The coordinator/synthesizer weighs **verified evidence**, never headcount or assertiveness:
  - If `3/4` agents agree on a catchy claim that lacks proof → **cut the unbacked part**.
  - If `1` agent brings newer primary evidence that disproves `2` others → **adopt the verified evidence**.
  - Emit a crisp final output + concise provenance note (what survived, what was cut and why).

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
