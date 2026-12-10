# BuggyBrain V2.0

A mobile-first brain-training platform by Konduru.

## Stack
- Cloudflare Workers + Static Assets (existing Wrangler deployment model).
- Supabase as the sole primary backend: Auth, PostgreSQL, RLS, Realtime as needed, and Edge Functions.
- No Firebase or D1 application database.

## Local development
Serve the repository root with any static HTTP server. Node.js 22+ is used for tests.

## Supabase setup
Use the existing `buggybrain` project in Mumbai (`ap-south-1`). Configure Auth providers and redirect URLs for preview and production. Only the publishable key belongs in browser code; service-role credentials remain server-side.

## Deployment safety
The V2.0 branch is not deployed yet. Do not change production DNS or replace existing production Workers before preview QA and explicit approval.

## Principles
- Guest practice does not consume hearts.
- Hearts, XP, hints, rewards and final score mutations are server-authoritative.
- Skill indicators describe in-game performance, not IQ or clinical results.
