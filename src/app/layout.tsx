import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import Header from "./components/header";
import Footer from "./components/footer";
import DisableCopy from "./components/DisableCopy";
import HideOnRoutes from "./components/HideOnRoutes";
import MainContent from "./components/MainContent";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.2212.co.in"),
  title: {
    default: "2212 | Expands Attention Span",
    template: "%s | 2212",
  },
  description:
    "Mental calisthenics for a sharper mind, stronger memory, and a brighter future. Practice daily, download worksheets, and join competitions.",
  openGraph: {
    siteName: "2212",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          {/* <DisableCopy /> */}
          <HideOnRoutes>
            <Header />
          </HideOnRoutes>
          <MainContent>{children}</MainContent>
          <HideOnRoutes>
            <Footer />
          </HideOnRoutes>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
