import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images:{
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'xkwcjqbexgjtdlxamqqf.supabase.co',
        port: '',
      }
    ]
  }
  /*output: 'export'*/
};

export default nextConfig;
