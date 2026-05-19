import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZTANET ADMIN",
  description: "Management ISP",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-gray-100`}>
        <div className="flex min-h-screen">

          {/* Sidebar */}
          <aside className="w-64 bg-black text-white p-5">
            <h1 className="text-2xl font-bold mb-8">
              ZTANET
            </h1>

            <div className="space-y-2">
              <a href="/" className="block p-3 rounded-xl hover:bg-gray-800">
                Dashboard
              </a>

              <a href="/pelanggan" className="block p-3 rounded-xl hover:bg-gray-800">
                Pelanggan
              </a>

              <a href="/bulanan" className="block p-3 rounded-xl hover:bg-gray-800">
                Bulanan
              </a>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 p-5">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
