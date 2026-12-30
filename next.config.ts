import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  redirects() {
    // The homepage is the single owner of the "7 Brew Secret Menu" search intent.
    return [{ source: "/secret-menu", destination: "/", permanent: true }];
  },
};
export default nextConfig;
