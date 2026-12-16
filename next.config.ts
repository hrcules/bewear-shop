import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["lvh.me", "*.lvh.me", "localhost", "*.localhost"],

  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  images: {
    // As imagens vêm direto do R2/CloudFront: a otimização da Vercel tem cota
    // mensal e, ao estourar, responde 402 e as imagens somem da loja.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d4lgxe9bm8juw.cloudfront.net",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "pub-d06f2051314340b49678a4b47d8e3970.r2.dev",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
