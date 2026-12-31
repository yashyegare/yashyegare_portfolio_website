/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // Old links to the 2023 PDF now get the résumé generated from current data.
    return [{ source: "/yashyegare-resume.pdf", destination: "/api/resume-pdf", permanent: false }]
  },
}

export default nextConfig
