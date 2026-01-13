import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOVIEDB - Discover Movies, TV Shows & People",
  description: "Millions of movies, TV shows and people to discover. Explore now with MOVIEDB - your ultimate entertainment database.",
  keywords: ["movies", "tv shows", "actors", "entertainment", "database", "streaming"],
  authors: [{ name: "MOVIEDB Team" }],
  openGraph: {
    title: "MOVIEDB - Discover Movies, TV Shows & People",
    description: "Your ultimate destination for movies, TV shows, and entertainment.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
