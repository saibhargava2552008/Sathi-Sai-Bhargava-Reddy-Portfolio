import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://saibhargavareddysathi.vercel.app/sitemap.xml",
    host: "https://saibhargavareddysathi.vercel.app",
  };
}
