import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep trailing slashes so URLs match the citation links the stats hubs already hand out (surgeonfinder.co/stats/knee/).
  trailingSlash: true,
};

export default nextConfig;
