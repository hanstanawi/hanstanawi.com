/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    const imageRule = config.module.rules.find((rule) =>
      rule.test?.test?.('.svg'),
    );
    imageRule.exclude = /\.svg$/i;

    config.module.rules.push({
      test: /\.svg$/i,
      issuer: imageRule.issuer,
      use: [require.resolve('@svgr/webpack')],
    });

    return config;
  },
};

module.exports = nextConfig;
