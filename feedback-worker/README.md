# Private Feedback Intake

This Worker accepts only small, structured, opt-in skill reports and writes them to `triwahyu45/ARSENAL-INBOX`. It does not accept prompts, transcripts, files, account IDs, or arbitrary metadata. Client and Worker both redact common secrets and identifiers. The GitHub token stays in Cloudflare's Worker secret store and is never sent to clients.

## Provisioning checklist

1. Create `triwahyu45/ARSENAL-INBOX` as a **private** repository and verify TriWahyu45 is its only owner/collaborator. GitHub issues must be enabled.
2. Create a fine-grained GitHub token restricted to that one repository with **Issues: Read and write**, **Metadata: Read-only**, and **Administration: Read-only** (for collaborator verification). Store it with `npx wrangler secret put GITHUB_TOKEN`; never place it in `wrangler.toml`, a skill, or a user's config.
3. The `namespace_id` in `wrangler.toml` is a unique positive integer for this binding. The configured limit is 12 requests per minute per Cloudflare location and IP key; Cloudflare describes its rate-limit counters as location-specific and approximate.
4. Deploy with `npx wrangler deploy`. Copy the Worker HTTPS endpoint ending in `/v1/feedback` into the hub installer release and its consent notice; don't enable a client endpoint before the private repository and Worker are verified.
5. Check the private repository's access list after setup. Keep it owner-only. The Worker checks the repository is private, owner-matched, and has no other collaborators on every submission. Do not enable request-body logging or add report text to Worker logs.

The GitHub API accepts issue creation using a fine-grained token with Issues write permission. Cloudflare necessarily processes request network metadata (including the connecting IP for rate limiting); the Worker does not store or forward that IP to GitHub. Before public rollout, review the account's Cloudflare logging and retention settings and document the provider metadata handling in the installer consent.

This folder is deployment-ready source only. It has not been deployed, and no endpoint or secret is configured in this checkout.
