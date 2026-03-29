/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Allow yahoo-finance2 to run server-side
  serverExternalPackages: ['yahoo-finance2'],
  // Needed for online compiler compatibility
  output: 'standalone',
}

module.exports = nextConfig
