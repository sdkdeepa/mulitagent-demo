import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Ensure server-side API routes work correctly
  experimental: {
    // serverExternalPackages keeps heavy SDK modules out of the Edge Runtime
    serverExternalPackages: ['@anthropic-ai/sdk', 'openai'],
  },
};

export default nextConfig;
