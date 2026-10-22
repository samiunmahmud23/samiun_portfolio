import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/resume",
        destination: "/Samiun_Mahmud_Resume.pdf",
      },
      {
        source: "/resume.pdf",
        destination: "/Samiun_Mahmud_Resume.pdf",
      },
    ];
  },
};

export default nextConfig;
