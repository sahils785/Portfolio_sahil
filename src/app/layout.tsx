import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sahil Singh | Electrical Engineer & Aspiring Software Engineer",
  description:
    "Portfolio of Sahil Singh - Electrical Engineering Student and Aspiring Software Engineer. Experienced in Java, MATLAB/Simulink, and Web Development. Focused on renewable energy and software systems.",
  keywords: [
    "Sahil Singh",
    "Electrical Engineering",
    "Software Engineer",
    "Java",
    "MATLAB",
    "Simulink",
    "React",
    "Portfolio",
  ],
  authors: [{ name: "Sahil Singh" }],
  openGraph: {
    title: "Sahil Singh | Portfolio",
    description:
      "Electrical Engineering Student & Aspiring Software Engineer. Bridging hardware and software.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-background text-foreground antialiased font-sans">
        {children}
        <Toaster position="bottom-right" richColors theme="dark" />
      </body>
    </html>
  );
}
