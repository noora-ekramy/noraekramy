/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/files/Nora-Ekramy-Mohammed-FlowCV-Resume-20250517.pdf",
        destination: "/",
        permanent: false,
      },
      {
        source: "/blog/ai-trends-2024",
        destination: "/writing/propose-anything-commit-nothing",
        permanent: true,
      },
      {
        source: "/blog/building-chatbots",
        destination: "/writing/when-an-agent-should-be-a-workflow",
        permanent: true,
      },
      {
        source: "/blog/future-of-ai",
        destination: "/writing/propose-anything-commit-nothing",
        permanent: true,
      },
      {
        source: "/projects/ai-price-predictor",
        destination: "/work/evaluating-a-multi-service-agent",
        permanent: false,
      },
      {
        source: "/projects/smart-automation",
        destination: "/work/one-brain-four-channels",
        permanent: false,
      },
    ]
  },
}

export default nextConfig
