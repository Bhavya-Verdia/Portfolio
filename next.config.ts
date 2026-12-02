import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve one canonical host so search engines don't split ranking between
  // www and the apex domain.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.bhavyaverdia.me" }],
        destination: "https://bhavyaverdia.me/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
