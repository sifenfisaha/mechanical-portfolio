import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // The contact form accepts attachments up to 4 MB, plus form overhead.
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;
