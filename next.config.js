const { createHash } = require("crypto");
const { readFileSync } = require("fs");

const siteJs = createHash("sha256").update(readFileSync("./public/site.js")).digest("hex").slice(0, 10);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { SITE_JS_VERSION: siteJs },
  // Videos in assets/video get a file name that changes with their content, and
  // the same one-year cache as the pictures.
  webpack(config, { isServer }) {
    config.module.rules.push({
      test: /\.mp4$/,
      type: "asset/resource",
      generator: { filename: "static/media/[name].[contenthash:8][ext]", publicPath: "/_next/", emit: !isServer },
    });
    return config;
  },
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#works", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/site.js",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

module.exports = nextConfig;
