// Konfiguracja Next.js
// API_URL – adres backendu Express; zapytania /api/* są przekazywane (proxy) do niego,
// więc przeglądarka rozmawia tylko z jednym adresem (brak problemów z CORS).
const API_URL = process.env.API_URL || 'http://localhost:4000';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone', // samodzielny serwer produkcyjny (używany w Dockerze)
  poweredByHeader: false, // nie zdradzamy nagłówkiem, że to Next.js
  reactStrictMode: true,

  async rewrites() {
    return [{ source: '/api/:path*', destination: `${API_URL}/api/:path*` }];
  },

  // Nagłówki bezpieczeństwa dla stron
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        // service worker zawsze świeży – inaczej telefon trzymałby starą wersję aplikacji
        source: '/sw.js',
        headers: [{ key: 'Cache-Control', value: 'no-cache' }],
      },
    ];
  },
};

export default nextConfig;
