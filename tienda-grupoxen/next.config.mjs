/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Las fotos del catálogo se sirven desde el FTP de imágenes del proveedor.
    remotePatterns: [
      { protocol: 'https', hostname: '**.syscom.mx' },
      { protocol: 'http', hostname: '**.syscom.mx' },
    ],
  },
};

export default nextConfig;
