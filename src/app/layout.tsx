import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Directory — Team Roster",
  description: "A simple, searchable directory of people.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} font-sans antialiased`}
      >
        <div className="flex min-h-screen flex-col">
          <header className="border-b border-border bg-card">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
              <Link href="/" className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-sm bg-primary font-display text-xs font-bold text-primary-foreground">
                  D
                </span>
                <span className="font-display text-base font-semibold tracking-tight">
                  Directory
                </span>
              </Link>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                Team Roster
              </span>
            </div>
          </header>

          <main className="flex-1">{children}</main>

          <footer className="border-t border-border">
            <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-muted-foreground sm:px-6">
              Data served from{" "}
              <a
                href="https://dummyjson.com/docs/users"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 hover:text-foreground"
              >
                DummyJSON
              </a>
              .
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
