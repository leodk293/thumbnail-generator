import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  turbopack: {
    root: process.cwd(),
  },
  images:{
    domains: ["lh3.googleusercontent.com"],
  }
};

export default nextConfig;
