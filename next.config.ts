import type { NextConfig } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Hides the floating Next.js dev indicator in the bottom-left corner.
  devIndicators: false,
  // Tell the page which optional screenshots exist before it requests them.
  async headers() {
    const projects = ["skillcircle", "chat", "fixit", "expense", "society"];
    const screenshots = projects.filter(name =>
      existsSync(join(process.cwd(), "public", "img", `${name}.png`))
    );
    return [
      {
        source: "/index.html",
        headers: [
          { key: "X-Project-Screenshots", value: screenshots.join(",") || "none" },
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
      {
        source: "/",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
