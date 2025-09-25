import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew Haven Coffee",
  description: "Freshly brewed coffee served with love ☕",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-amber-50 text-gray-900 flex flex-col min-h-screen">
        {/* Navbar */}
        <header className="bg-amber-800 text-white py-4 px-8 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold">☕ Brew Haven</h1>
          <nav className="space-x-6">
            <a href="/" className="hover:text-gray-200">Home</a>
            <a href="/about" className="hover:text-gray-200">About</a>
            <a href="/contact" className="hover:text-gray-200">Contact</a>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-4">
          © 2025 Brew Haven Coffee | Fresh Taste, Warm Vibes
        </footer>
      </body>
    </html>
  );
}
