/** @type {import('next').NextConfig} */
const nextConfig = {
  // Active les React strict mode pour détecter les bugs potentiels
  reactStrictMode: true,

  // Optimisation des images (pas utilisée ici mais bonne pratique)
  images: {
    remotePatterns: [],
  },
};

module.exports = nextConfig;
