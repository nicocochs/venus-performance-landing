/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      { source: '/afiliados', destination: '/afiliados.html' },
      { source: '/motor-de-agenda', destination: '/motor-de-agenda.html' },
    ]
  },
}
module.exports = nextConfig
