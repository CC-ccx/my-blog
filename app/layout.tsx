import type { Metadata } from "next";
import Link from "next/link";

import "./globals.css";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body
        className="min-h-screen bg-white text-zinc-900 antialiased"
      >
        <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6">
          <header className="flex items-center justify-between border-b border-zinc-200 py-6">
            <div>
              <Link href="/" className="text-xl font-semibold">
                {siteConfig.name}
              </Link>
              <p className="text-sm text-zinc-600">
                {siteConfig.description}
              </p>
            </div>
            <nav className="flex gap-4 text-sm text-zinc-600">
              {siteConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-zinc-900"
                >
                  {item.title}
                </Link>
              ))}
            </nav>
          </header>
          <main className="flex-1 py-10">{children}</main>
          <footer className="border-t border-zinc-200 py-6 text-sm text-zinc-500">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span>
                © {new Date().getFullYear()} {siteConfig.author.name}
              </span>
              <div className="flex gap-4">
                <a href={siteConfig.social.github} className="hover:text-zinc-800">
                  GitHub
                </a>
                <a href={siteConfig.social.x} className="hover:text-zinc-800">
                  X
                </a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
