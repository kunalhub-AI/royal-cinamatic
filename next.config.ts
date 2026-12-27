import type { NextConfig } from 'next';
import path from 'path';

const isGithubPages = process.env.GITHUB_PAGES === 'true';
const basePath = isGithubPages
  ? process.env.NEXT_PUBLIC_BASE_PATH ?? '/royal-cinamatic'
  : '';

const nextConfig: NextConfig = {
  /* config options here */
  outputFileTracingRoot: path.join(__dirname),
  ...(isGithubPages
    ? {
        output: 'export',
        trailingSlash: true,
        basePath,
        assetPrefix: basePath,
      }
    : {}),
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    ...(isGithubPages ? { unoptimized: true } : {}),
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config, { webpack }) => {
    if (isGithubPages) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(
          /^@\/app\/actions$|src[\\/]app[\\/]actions(\.ts)?$/,
          path.resolve(__dirname, 'src/lib/static-actions.ts')
        )
      );
    }
    return config;
  },
};

export default nextConfig;
