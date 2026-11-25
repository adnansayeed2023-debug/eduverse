import type { MetadataRoute } from "next";
import { courses } from "@/lib/data";

const base = "https://eduverse.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: `${base}/courses`, priority: 0.9 },
    ...courses.map((c) => ({ url: `${base}/courses/${c.slug}`, priority: 0.8 })),
    { url: `${base}/login` },
    { url: `${base}/register` },
  ];
}
