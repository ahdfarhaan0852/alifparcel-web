import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Gift, LayoutDashboard } from 'lucide-react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Alif Parcel — Menyempurnakan Setiap Momen Berharga Anda',
  description: 'Katalog online premium parcel & hampers UMKM. Pesanan instan via WhatsApp, ramah SEO, dan responsif.',
  metadataBase: new URL('http://localhost:3000'), // Fallback base URL for metadata
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-apple-parchment text-apple-ink min-h-screen flex flex-col font-sans">
        {/* Sticky Glassmorphic Header */}
        <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-apple-hairline transition-colors duration-300">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-20 items-center justify-between">
            <div className="flex-shrink-0">
              <a href="/" className="flex items-center gap-2.5 group">
                <div className="p-2 bg-primary-100 rounded-xl group-hover:bg-primary-200 transition-colors">
                  <Gift className="h-6 w-6 text-primary-600 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-2xl font-black tracking-tight text-apple-ink bg-clip-text">
                  Alif Parcel
                </span>
              </a>
            </div>
            
            <div className="flex items-center gap-6 md:gap-8 font-semibold text-sm">
              <a href="/#catalog-section" className="text-stone-600 hover:text-primary-600 transition-colors">
                Katalog
              </a>
              <a href="/#about" className="text-stone-600 hover:text-primary-600 transition-colors">
                Tentang Kami
              </a>
              <a href="/#testimonials" className="text-stone-600 hover:text-primary-600 transition-colors">
                Testimoni
              </a>
              <a href="/#faq" className="text-stone-600 hover:text-primary-600 transition-colors">
                FAQ
              </a>
              <a href="/#contact" className="text-stone-600 hover:text-primary-600 transition-colors">
                Kontak
              </a>
              <a 
                href="/admin" 
                className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-apple-ink text-white hover:bg-primary-600 transition-all duration-300 shadow-sm"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </a>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow">{children}</main>

        {/* Premium Footer */}
        <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-850">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 md:grid-cols-3 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Gift className="h-5 w-5 text-primary-400" />
                  <span className="text-xl font-bold text-white tracking-tight">Alif Parcel</span>
                </div>
                <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
                  Menyediakan parcel dan hampers premium untuk berbagai perayaan spesial. Dibuat dengan cinta, disajikan dengan mewah.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Navigasi</h4>
                <ul className="space-y-2.5 text-sm">
                  <li><a href="/#catalog-section" className="hover:text-white transition-colors">Katalog Hampers</a></li>
                  <li><a href="/#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                  <li><a href="/#testimonials" className="hover:text-white transition-colors">Testimoni Pelanggan</a></li>
                  <li><a href="/#faq" className="hover:text-white transition-colors">Pertanyaan Umum (FAQ)</a></li>
                  <li><a href="/#contact" className="hover:text-white transition-colors">Kontak & Pemesanan</a></li>
                  <li><a href="/admin" className="hover:text-white transition-colors">Kelola Produk (Admin)</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4">Kontak Kami</h4>
                <p className="text-sm leading-relaxed mb-2">Hubungi kami untuk pesanan korporat atau kustomisasi khusus:</p>
                <a href="https://wa.me/628123456789" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline text-sm font-bold flex items-center gap-1">
                  WhatsApp: +62 812-3456-789
                </a>
              </div>
            </div>
            
            <div className="pt-8 border-t border-stone-800 text-center text-xs text-stone-500 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <span>© {new Date().getFullYear()} Alif Parcel. Semua Hak Dilindungi.</span>
              <span className="text-stone-600">Premium Hampers & Parcel Portofolio</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}