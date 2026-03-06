import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from "next";

const withNextIntl = createNextIntlPlugin('./src/modules/cores/i18n/src/services/request.ts');

const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);
