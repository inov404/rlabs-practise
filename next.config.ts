import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { withPayload } from '@payloadcms/next/withPayload';

const withNextIntl = createNextIntlPlugin({
  requestConfig: './src/pkg/libraries/locale/request.ts',
  experimental: {
    createMessagesDeclaration: './translations/en.json',
  },
})

const nextConfig: NextConfig = {
  redirects: async () => {
    return [
      {
        source: `/:locale/admin/:path*`,
        destination: '/admin/:path*',
        permanent: true,
      },
    ]
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@payload-config': require.resolve('./src/app/(payload)/payload.config.ts'),
    };
    return config;
  },
};

export default withPayload(withNextIntl(nextConfig), {devBundleServerPackages: false});
