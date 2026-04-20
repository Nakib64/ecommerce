import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'freepngimg.com' },
      { protocol: 'https', hostname: 'www.freeiconspng.com' },
      { protocol: 'https', hostname: 'www.pngmart.com' },
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'upload.wikimedia.org' },
      { protocol: 'http', hostname: 'pngimg.com' },
      { protocol: 'https', hostname: 'pngimg.com' },
      { protocol: 'https', hostname: 'res.cloudinary.com' }
    ],
  },
};

export default nextConfig;
