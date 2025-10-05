/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
    serverActions: {
      allowedOrigins: ["*"]
    }
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "apod.nasa.gov"
      },
      {
        protocol: "https",
        hostname: "www.nasa.gov"
      },
      {
        protocol: "https",
        hostname: "images-assets.nasa.gov"
      },
      {
        protocol: "https",
        hostname: "earthdata.nasa.gov"
      }
    ]
  }
};

export default nextConfig;
