import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://utkarshkantkhare.vercel.app";
  const now = new Date();
  return [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/work/mavic`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/notes`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/notes/react-native-new-architecture`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/notes/ai-in-mobile`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/resume.pdf`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
