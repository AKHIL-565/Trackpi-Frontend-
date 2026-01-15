import { writeFileSync } from "fs";
import { join } from "path";
import { SitemapStream, streamToPromise } from "sitemap";
import { fileURLToPath } from "url";

// Define your website pages
const pages = [
  "/",
  "/about-trackpi",
  "/business-consulting-services",
  "/contact-us",
  "/employee-verification",
  "/project-submission",
  "/employee-sales",
  "/employee-interns",
  "/termsconditions",
  "/termsconditions-submit-new-project",
  "/creators",
  "/job-fair",
  "/job-fair/user",
  "/job-fair/close",
  "/job-fair/voucher",
];

// Fix for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = __filename.substring(0, __filename.lastIndexOf("/"));

const generateSitemap = async () => {
  const sitemap = new SitemapStream({ hostname: "https://trackpi.in" });

  pages.forEach((page) => {
    sitemap.write({ url: page, changefreq: "daily", priority: 0.8 });
  });

  sitemap.end();

  const sitemapData = await streamToPromise(sitemap);

  // Save sitemap.xml to public folder
  writeFileSync(join(__dirname, "public", "sitemap.xml"), sitemapData);
  console.log("✅ Sitemap generated successfully!");
};

generateSitemap();
