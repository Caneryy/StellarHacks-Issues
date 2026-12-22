# Issues

Append-only log of issues worked in this fork.

## #11 — Proof: Export a self-contained evidence bundle for a completed hackathon

- Branch: `feat/evidence-bundle-export`
- Adds a deterministic zip export from `chain_events` and `chain_reads`, a proof-page download control, and an SDK offline check over the hash manifest.
- Sealed, unrevealed inputs are redacted and never shipped in the archive.

## #77 — Gallery: Post-event project showcase with embeds

- Branch: `feat/project-showcase`
- Adds a filterable showcase for closed public hackathons, click-to-load demo videos, Open Graph share cards and an embeddable no-script widget.
- Only fields the gallery already shows are read; nothing is requested from a video host before play.

## #53 — Identity: Create passkey smart wallets for participants without an existing Stellar wallet

- Branch: `feat/passkey-wallets`
- Adds a self-built WebAuthn account, a sponsored create flow after Google sign-in, and passkey signing for register, team, submit, vote and claim.
- Linking still requires a challenge the caller can sign; a smart wallet the user does not control cannot be attached.
