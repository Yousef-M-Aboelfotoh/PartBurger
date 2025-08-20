import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{
    remotePatterns:[
      {protocol:'htt'}
    ]
  }
};

export default nextConfig;
