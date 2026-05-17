import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Contractor Time Audit Tool – Audit Timesheets for Billing Accuracy",
  description: "Analyze contractor timesheets against Git commits and project deliverables to detect time padding and billing inaccuracies."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5d1b3ad3-537c-4ae5-9481-1be7777d5b36"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
