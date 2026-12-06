import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Footer } from "./_components/footer";
import { Navbar } from "./_components/navbar";
import { site } from "./_data/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://suhayl.pro.et"),
  title: {
    default: `${site.owner} | ${site.role} | ${site.brand}`,
    template: `%s | ${site.brand}`,
  },
  description: site.description,
  applicationName: site.brand,
  authors: [{ name: site.owner }],
  keywords: [
    "SUNEX LAB",
    site.owner,
    "mechanical design engineer",
    "mechanical design",
    "CAD",
    "product development",
    "simulation",
    "automation",
    "robotics",
    "Ethiopia",
  ],
  openGraph: {
    type: "website",
    siteName: site.brand,
    title: `${site.brand} | ${site.tagline}`,
    description: site.description,
  },
};

// Runs before first paint. Every visit starts in the light theme; a choice
// made with the toggle only lasts for the current tab session.
const themeScript = `(function(){try{var t=null;try{t=sessionStorage.getItem("theme")}catch(e){}if(t!=="dark")t="light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${manrope.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-page font-sans text-ink">
        <Navbar />
        <main className="flex-1 overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
