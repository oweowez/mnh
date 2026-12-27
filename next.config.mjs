/** @type {import('next').NextConfig} */
const nextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  // Images du site public : fichiers de public/images/, avec le suffixe ?v= posé par lib/images.ts.
  images: { localPatterns: [{ pathname: "/images/**" }] },
};
export default nextConfig;
