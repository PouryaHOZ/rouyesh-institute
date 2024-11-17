import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental:{
    ppr: true,
  },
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
