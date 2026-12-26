const OWNER = "triwahyu45";
const PRIVATE_REPO = `${OWNER}/ARSENAL-INBOX`;
const MAX_BODY_BYTES = 8192;

const REDACTIONS = [
  [/https?:\/\/[^\s<>]+/gi, "[REDACTED_URL]"],
  [/C:\\Users\\[^\r\n"'<>]+/gi, "$USERPROFILE"],
  [/\/(?:home|Users)\/[^\r\n"'<>]+/gi, "$HOME"],
  [/\b(?:gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-(?:proj-|ant-|live-|test-|user_)?[A-Za-z0-9_-]{12,}|nvapi-[A-Za-z0-9_-]{16,}|AIza[0-9A-Za-z_-]{20,})\b/gi, "[REDACTED_SECRET]"],
  [/\bBearer\s+[A-Za-z0-9._~+/=-]{8,}/gi, "Bearer [REDACTED_SECRET]"],
  [/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, "[REDACTED_EMAIL]"],
  [/\b(?:\+?\d[\d ()-]{7,}\d)\b/g, "[REDACTED_PHONE]"],
  [/\b(?:10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|100\.\d{1,3}\.\d{1,3}\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/g, "[REDACTED_IP]"],
];

function respond(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

function scrub(value, max) {
  let text = typeof value === "string" ? value.trim() : "";
  for (const [pattern, replacement] of REDACTIONS) text = text.replace(pattern, replacement);
  text = text.replace(/@[A-Za-z0-9_-]{2,}/g, "[REDACTED_MENTION]").replace(/[<>]/g, "");
  return text.slice(0, max);
}

async function github(env, path, method = "GET", body) {
  return fetch(`https://api.github.com${path}`, {
    method,
    redirect: "manual",
    headers: {
      accept: "application/vnd.github+json",
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      "x-github-api-version": "2022-11-28",
      "user-agent": "ARSENAL-private-feedback",
      ...(body ? { "content-type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/v1/feedback") return respond(404, { error: "not_found" });
    if (request.method !== "POST") return respond(405, { error: "method_not_allowed" });
    if (!env.GITHUB_TOKEN || env.GITHUB_REPO !== PRIVATE_REPO || !env.FEEDBACK_LIMITER) {
      return respond(503, { error: "intake_not_configured" });
    }
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return respond(415, { error: "json_required" });
    }

    const declaredSize = Number(request.headers.get("content-length") || 0);
    if (declaredSize > MAX_BODY_BYTES) return respond(413, { error: "payload_too_large" });
    const clientIp = request.headers.get("cf-connecting-ip") || "unknown";
    const limited = await env.FEEDBACK_LIMITER.limit({ key: clientIp });
    if (!limited.success) return respond(429, { error: "rate_limited" });

    let input;
    try {
      const raw = await request.text();
      if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return respond(413, { error: "payload_too_large" });
      input = JSON.parse(raw);
    } catch {
      return respond(400, { error: "invalid_json" });
    }

    const skill = scrub(input?.skill, 48).replace(/[^A-Za-z0-9_-]/g, "").toUpperCase() || "GENERAL";
    const kind = ["bug", "correction", "feature", "learning"].includes(input?.kind) ? input.kind : "bug";
    const title = scrub(input?.title, 120);
    const summary = scrub(input?.summary, 1800);
    const fix = scrub(input?.fix, 1200);
    if (!title || !summary) return respond(400, { error: "missing_fields" });

    try {
      const repoResponse = await github(env, `/repos/${PRIVATE_REPO}`);
      if (!repoResponse.ok) return respond(503, { error: "private_inbox_unavailable", stage: "repo", status: repoResponse.status });
      const repo = await repoResponse.json();
      if (repo.private !== true || repo.owner?.login?.toLowerCase() !== OWNER) {
        return respond(503, { error: "private_inbox_verification_failed" });
      }
      const accessResponse = await github(env, `/repos/${PRIVATE_REPO}/collaborators?per_page=100`);
      if (!accessResponse.ok) return respond(503, { error: "private_inbox_access_check_failed", status: accessResponse.status });
      const collaborators = await accessResponse.json();
      if (!Array.isArray(collaborators) || collaborators.some((person) => person.login?.toLowerCase() !== OWNER)) {
        return respond(503, { error: "private_inbox_not_owner_only" });
      }

      const body = [
        `### Skill\n\`${skill}\``,
        `### Kind\n\`${kind}\``,
        `### Summary Title\n${title}`,
        `### Summary\n${summary}`,
        ...(fix ? [`### Verified Fix / Suggestion\n${fix}`] : []),
        "### Privacy\nConcise opt-in feedback. No raw prompts, transcripts, files, account identifiers, or usage telemetry included.",
      ].join("\n\n");
      const created = await github(env, `/repos/${PRIVATE_REPO}/issues`, "POST", {
        title: `[${skill}] ${kind}: feedback`,
        body,
      });
      if (!created.ok) return respond(503, { error: "private_inbox_write_failed", status: created.status });
      const issue = await created.json();
      return respond(201, { ok: true, receipt: String(issue.number) });
    } catch (err) {
      return respond(503, { error: "private_inbox_unavailable", stage: "exception", reason: String(err?.name || "error") });
    }
  },
};
