import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin({
  requestConfig: './src/pkg/libraries/locale/request.ts',
  experimental: {
    createMessagesDeclaration: './translations/en.json',
  },
})

const nextConfig: NextConfig = {
  /* config options here */
};

export default withNextIntl(nextConfig);
