import type { Metadata } from "next"

export const SITE_URL = "https://www.yashyegare.me"
export const SITE_NAME = "Yash Yegare"

const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Yash Yegare. Backend systems, AI tools, and web applications.",
}

/** Search and link-preview metadata for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const shareTitle = path === "/" ? title : `${title} | ${SITE_NAME}`

  return {
    title: path === "/" ? { default: title, template: `%s | ${SITE_NAME}` } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: path,
      title: shareTitle,
      description,
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [shareImage] },
  }
}
