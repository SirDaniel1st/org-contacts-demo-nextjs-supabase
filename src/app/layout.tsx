// src/app/layout.tsx
import type { ReactNode } from "react";

export const metadata = {
  title: "CSV Contacts",
  description: "Upload a CSV and store contacts in Supabase by org",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto max-w-4xl p-6">
        {children}
      </body>
    </html>
  );
}