import type { Metadata } from "next";
import "./globals.css";
import { TopBar } from "@/components/custom/TopBar";
import { ViewerSidebar } from "@/components/custom/ViewerSidebar";

export const metadata: Metadata = {
  title: "Dave-PMEi-Builder | AI-Assisted Reflective Workspace",
  description: "Cognitive project management through Mirror → Archive → Spiral → Seal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="flex flex-col h-screen">
          <TopBar />
          <div className="flex flex-1 overflow-hidden">
            <ViewerSidebar />
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
