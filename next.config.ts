import type { NextConfig } from 'next';
import { execFileSync } from 'node:child_process';

// Freeze the revision in the bundle. Never take a SHA from a request, an
// unvalidated environment string or the runtime Worker version ID.
function sourceCommit() {
  const declared = process.env.CF_BUILD_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.GITHUB_SHA;
  if (declared && !/^[a-f0-9]{40}$/.test(declared)) return '';
  const git = (...args: string[]) => execFileSync('git', args, {
    encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
  try {
    const head = git('rev-parse', '--verify', 'HEAD');
    if (declared && declared !== head) return '';
    if (git('status', '--porcelain', '--untracked-files=normal')) return '';
    return /^[a-f0-9]{40}$/.test(head) ? head : '';
  } catch {
    // A provider can also build from an exported source archive.
    return declared || '';
  }
}

const nextConfig: NextConfig = {
  env: { ECL_BUILD_COMMIT: sourceCommit() },
  poweredByHeader: false,
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }];
  },
};
export default nextConfig;
