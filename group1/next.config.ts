import type { NextConfig } from 'next';
// Static export: Cloudflare serves plain files, and Supabase does all server-side work.
const config: NextConfig = { output: 'export', trailingSlash: true, images: { unoptimized: true } };
export default config;
