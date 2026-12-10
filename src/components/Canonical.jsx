
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.happywaytravels.com";
const SITE_NAME = "Happy Way Travels";

const DEFAULT_TITLE =
  "Sri Lanka Private Tours & Tour Packages";

const DEFAULT_DESCRIPTION =
  "Discover Sri Lanka with customized private tours, local drivers, wildlife safaris and cultural experiences. Plan your perfect holiday with Happy Way Travels.";

const DEFAULT_IMAGE = "/assets/og-image.jpg";

export default function Canonical({
  path,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const canonicalPath = path ?? pathname;
    const url = new URL(canonicalPath, SITE_URL).href;
    const imageUrl = new URL(image, SITE_URL).href;

    const fullTitle = title.includes(SITE_NAME)
      ? title
      : `${title} | ${SITE_NAME}`;

    // Helper: Create or update meta tags
    function setMeta(attribute, key, content) {
      let meta = document.querySelector(
        `meta[${attribute}="${key}"]`
      );

      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attribute, key);
        document.head.appendChild(meta);
      }

      meta.setAttribute("content", content);
    }

    // Page title
    document.title = fullTitle;

    // Primary SEO
    setMeta("name", "description", description);

    setMeta(
      "name",
      "robots",
      noindex
        ? "noindex, follow"
        : "index, follow, max-image-preview:large"
    );

    // Canonical URL
    let link = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }

    link.setAttribute("href", url);

    // Facebook and WhatsApp
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", imageUrl);
    setMeta("property", "og:type", type);
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:image:alt", title);

    // Twitter / X
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", imageUrl);
    setMeta("name", "twitter:image:alt", title);

  }, [
    pathname,
    path,
    title,
    description,
    image,
    type,
    noindex,
  ]);

  return null;
}
