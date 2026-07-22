'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Gift, Phone, Filter, CheckCircle2, XCircle, Info, ShoppingBag, Search, X, Star, ChevronDown, ChevronUp, MapPin, Clock, MessageSquare, ArrowRight } from 'lucide-react';
import { Parcel } from '@/drizzle/schema';
import { ShaderAnimation } from '@/components/ui/shader-animation';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { Hero } from '@/components/ui/animated-hero';
import { AnimatePresence, motion } from 'framer-motion';

interface CatalogClientProps {
  initialParcels: Parcel[];
}

export default function CatalogClient({ initialParcels }: CatalogClientProps) {
  const [showSplash, setShowSplash] = useState(true);
  const [fadeSplash, setFadeSplash] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParcel, setSelectedParcel] = useState<Parcel | null>(null);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');

  // FAQ interactive state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Interactive WhatsApp Contact Form states
  const [contactName, setContactName] = useState('');
  const [contactCategory, setContactCategory] = useState('');
  const [contactBudget, setContactBudget] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Available categories for filtering
  const categories = [
    'Semua', 
    'Lebaran Parcel', 
    'Corporate Parcel', 
    'Wedding Gift Parcel', 
    'Birthday Parcel', 
    'Holiday Parcel', 
    'Custom Parcel'
  ];

  // Parse items list from the description string
  const parseDescriptionItems = (desc: string | null) => {
    if (!desc) return { mainDesc: '', items: [] as string[] };
    
    const parts = desc.split(/Isi:\s*/i);
    if (parts.length < 2) {
      return { mainDesc: desc, items: [] as string[] };
    }
    
    const mainDesc = parts[0].trim();
    const items = parts[1]
      .split(',')
      .map(item => item.trim())
      .filter(item => item.length > 0);
      
    return { mainDesc, items };
  };

  // Helper to determine badges dynamically based on price/category
  const getParcelBadge = (price: number, category: string) => {
    if (price <= 200000) return { text: "Paket Hemat", class: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200/50 dark:border-emerald-900/30" };
    if (price >= 600000) return { text: "Premium Sultan", class: "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200/50 dark:border-amber-900/30" };
    return { text: "Terpopuler", class: "bg-primary-50 text-primary-700 dark:bg-primary-950/30 dark:text-primary-400 border-primary-200/50 dark:border-primary-900/30" };
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactCategory || !contactBudget) {
      return;
    }
    const textMessage = `Halo Admin Alif Parcel, saya ingin berkonsultasi mengenai pemesanan hampers:
- *Nama Lengkap:* ${contactName}
- *Kategori Hampers:* ${contactCategory}
- *Perkiraan Budget:* ${contactBudget}
- *Detail Kebutuhan / Pesan:* ${contactMessage || 'Tidak ada pesan khusus.'}`;
    
    const encodedText = encodeURIComponent(textMessage);
    const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628123456789';
    window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');
  };

  // Manage body scroll locking when splash is active
  useEffect(() => {
    if (showSplash) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showSplash]);

  const handleSeeCatalog = () => {
    setFadeSplash(true);
    setTimeout(() => {
      setShowSplash(false);
    }, 800);
  };

  const handleScrollToCatalog = () => {
    const catalog = document.getElementById("catalog-section");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth" });
    }
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Filter parcels based on selected category AND search query (text or voice)
  const filteredParcels = initialParcels.filter(parcel => {
    const matchesCategory = selectedCategory === 'Semua' || parcel.category === selectedCategory;
    
    const matchesSearch = searchQuery === '' || 
      parcel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (parcel.description && parcel.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      parcel.category.toLowerCase().includes(searchQuery.toLowerCase());
      
    return matchesCategory && matchesSearch;
  });

  // Sort filtered parcels
  const sortedParcels = [...filteredParcels].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0; // default
  });

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628123456789';

  return (
    <div className="relative min-h-screen font-sans bg-apple-canvas text-apple-ink selection:bg-primary-200 selection:text-primary-900">
      {/* 1. SPLASH WELCOME OVERLAY WITH SHADER ANIMATION */}
      <AnimatePresence>
        {showSplash && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            onClick={handleSeeCatalog}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black cursor-pointer overflow-hidden select-none"
          >
            {/* Three.js Shader background */}
            <ShaderAnimation className="absolute inset-0 w-full h-full opacity-70" />
            
            {/* Visual vignette/glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.85)_100%)] pointer-events-none" />

            {/* Direct Centered Typography (No container box) */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="relative text-center flex flex-col items-center justify-center gap-6 select-none z-10 pointer-events-none"
            >
              {/* Glowing Gift Emblem */}
              <div className="relative p-5 bg-gradient-to-b from-primary-500/20 to-transparent rounded-full border border-primary-500/30 shadow-xl backdrop-blur-sm animate-pulse">
                <Gift className="h-12 w-12 text-primary-400" />
                <div className="absolute inset-0 bg-primary-400/10 blur-xl rounded-full" />
              </div>
              
              <div className="space-y-3">
                <h1 className="text-4xl md:text-6xl font-black tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
                  Selamat Datang
                </h1>
                <p className="text-xl md:text-2xl font-bold text-primary-250 tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                  Alif Parcel
                </p>
              </div>

              <div className="h-px w-36 bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

              {/* Enter prompt */}
              <motion.div
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="text-xs md:text-sm font-bold uppercase tracking-widest text-primary-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              >
                <span className="bg-black/55 border border-white/10 px-6 py-3 rounded-full backdrop-blur-sm shadow-xl text-primary-200">
                  Klik di mana saja untuk masuk
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. PUBLIC SITE MAIN CONTENT */}
      {/* Animated Hero section from 21st.dev */}
      <Hero />

      {/* 3. 3D SCROLL ANIMATION SHOWCASE */}
      <div className="bg-apple-parchment py-10 border-y border-apple-hairline overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="mb-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-primary-600 bg-primary-100 uppercase">
                Koleksi Pilihan
              </span>
              <h2 className="text-3xl md:text-6xl font-extrabold text-apple-ink mt-4">
                Seni Keindahan Kerajinan Hampers<br />
                <span className="text-4xl md:text-[5rem] font-black mt-2 leading-none text-primary-600">
                  Kemewahan Sejati
                </span>
              </h2>
            </div>
          }
        >
          <div className="relative w-full h-full flex flex-col justify-end p-6 md:p-12 text-white bg-gradient-to-t from-black via-black/40 to-transparent">
            <Image
              src="/images/hampers-kue-raya-toples-dan-piring.jpg"
              alt="Featured Premium Hampers"
              fill
              className="object-cover -z-10 brightness-75 select-none"
              draggable={false}
            />
            <div className="max-w-xl text-left bg-black/45 p-6 rounded-2xl backdrop-blur-md border border-white/10">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-widest">Pilihan Premium</span>
              <h3 className="text-2xl md:text-3xl font-extrabold mt-1 text-white">Hampers Royal Gold</h3>
              <p className="text-sm text-stone-200 mt-2 leading-relaxed">
                Pilihan kemewahan tertinggi dengan kombinasi kue kering premium, set cangkir teh porselen, madu murni, dan dekorasi bunga kering impor yang dirakit eksklusif untuk momen istimewa.
              </p>
              <div className="mt-4">
                <button 
                  onClick={handleScrollToCatalog}
                  className="px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-xs font-bold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/20 active:scale-95"
                >
                  Cari di Katalog
                </button>
              </div>
            </div>
          </div>
        </ContainerScroll>
      </div>

      {/* Main Content Area */}
      <div id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-16 space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-apple-ink">Temukan Bingkisan Sempurna</h2>
            <p className="text-stone-500 mt-2 text-sm md:text-base">
              Cari produk menggunakan kolom pencarian di bawah ini.
            </p>
          </div>
          
          <div className="relative flex items-center bg-apple-canvas border border-apple-hairline rounded-full p-1 shadow-sm focus-within:ring-2 focus-within:ring-primary-600 focus-within:border-transparent transition-all duration-300">
            <div className="pl-4 text-stone-400">
              <Search className="h-5 w-5" />
            </div>
            <input
              type="text"
              placeholder="Cari hampers (cth: 'kue kering', 'lebaran', 'premium')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-3.5 px-3 bg-transparent text-apple-ink placeholder-stone-400 focus:outline-none text-base"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="p-2 mr-1 text-stone-400 hover:text-stone-600 transition-colors"
                title="Hapus pencarian"
              >
                <XCircle className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12 pb-6 border-b border-apple-hairline">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-2 text-apple-ink">
              <Filter className="h-5 w-5 text-primary-600" />
              <span className="font-semibold text-lg">Filter Kategori</span>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {categories.map((cat) => (
                <button
                   key={cat}
                   onClick={() => setSelectedCategory(cat)}
                   className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 active:scale-95 ${
                     selectedCategory === cat
                       ? 'bg-primary-600 text-white shadow-sm'
                       : 'bg-apple-pearl text-apple-ink border border-apple-hairline hover:bg-stone-100'
                   }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-stone-500 font-medium">Urutan:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-2.5 bg-apple-canvas border border-apple-hairline text-apple-ink rounded-[12px] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all cursor-pointer shadow-sm"
            >
              <option value="default">Terbaru</option>
              <option value="price-asc">Harga: Terendah ke Tertinggi</option>
              <option value="price-desc">Harga: Tertinggi ke Terendah</option>
            </select>
          </div>
        </div>

        {/* Parcels Grid */}
        {sortedParcels.length === 0 ? (
          <div className="text-center py-20 bg-apple-parchment rounded-[18px] border border-dashed border-apple-hairline max-w-xl mx-auto p-8 text-apple-ink">
            <ShoppingBag className="h-12 w-12 text-stone-400 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-apple-ink mb-2">Belum Ada Produk</h3>
            <p className="text-stone-600">
              Tidak ada produk parcel yang tersedia dalam kategori <span className="font-semibold text-primary-600">"{selectedCategory}"</span> saat ini.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sortedParcels.map((parcel) => {
              const waText = encodeURIComponent(
                `Halo Admin, saya tertarik memesan ${parcel.name} seharga ${formatRupiah(parcel.price)}. Bagaimana alur pemesanannya?`
              );
              const waUrl = `https://wa.me/${waNumber}?text=${waText}`;

              const isPremium = parcel.price >= 900000;
              return (
                <div
                  key={parcel.id}
                  onClick={() => setSelectedParcel(parcel)}
                  className={`group flex flex-col bg-apple-canvas rounded-[18px] overflow-hidden border transition-all duration-300 cursor-pointer ${
                    isPremium 
                      ? 'border-amber-500/30 hover:border-amber-500/60' 
                      : 'border-apple-hairline hover:border-primary-600'
                  }`}
                >
                  {/* Photo Container */}
                  <div className="relative w-full aspect-[3/4] bg-stone-50 overflow-hidden">
                    <Image
                      src={parcel.imageUrl}
                      alt={parcel.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority={false}
                    />
                    
                    {/* Category Overlay Tag */}
                    <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-apple-ink text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-apple-hairline">
                      {parcel.category}
                    </span>

                    {/* Quality/Price Badge */}
                    <span className={`absolute top-3 right-3 text-xxs font-extrabold px-2.5 py-1 rounded-full shadow-sm border ${
                      getParcelBadge(parcel.price, parcel.category).class
                    }`}>
                      {getParcelBadge(parcel.price, parcel.category).text}
                    </span>

                    {/* Stock status indicator */}
                    {!parcel.isAvailable && (
                      <div className="absolute inset-0 bg-stone-950/60 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="bg-rose-500/90 text-white text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-wider shadow-md flex items-center gap-1.5 animate-pulse">
                          <XCircle className="h-4 w-4" /> Stok Habis
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 p-5 flex flex-col">
                    <div className="mb-2 flex items-center gap-1.5 text-xs text-primary-600 font-bold uppercase tracking-wider">
                      {parcel.isAvailable ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> Tersedia
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-rose-500">
                          <XCircle className="h-3.5 w-3.5 text-rose-500" /> Habis
                        </span>
                      )}
                    </div>
                    
                    <h3 className={`font-bold text-lg transition-colors duration-300 line-clamp-1 mb-1 ${
                      isPremium 
                        ? 'text-amber-700 group-hover:text-amber-600' 
                        : 'text-apple-ink group-hover:text-primary-600'
                    }`}>
                      {parcel.name}
                    </h3>
                    
                    <p className="text-sm text-stone-600 line-clamp-2 leading-relaxed mb-4 flex-1">
                      {parseDescriptionItems(parcel.description).mainDesc || 'Tidak ada deskripsi produk.'}
                    </p>

                    <div className="pt-4 border-t border-apple-hairline">
                      <div className="text-xs text-stone-500 mb-0.5">Harga</div>
                      <div className="text-xl font-extrabold text-apple-ink mb-4">
                        {formatRupiah(parcel.price)}
                      </div>

                      {parcel.isAvailable ? (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-full shadow-sm active:scale-95 transition-all duration-300"
                        >
                          <Phone className="h-4 w-4 fill-white" />
                          <span>Pesan via WhatsApp</span>
                        </a>
                      ) : (
                        <button
                          disabled
                          onClick={(e) => e.stopPropagation()}
                          className="flex items-center justify-center gap-2 w-full py-3 bg-stone-100 text-stone-400 font-bold rounded-full cursor-not-allowed border border-apple-hairline"
                        >
                          <span>Stok Tidak Tersedia</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. ABOUT & BENEFIT SECTION */}
      <section id="about" className="py-24 bg-apple-parchment border-t border-apple-hairline">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-extrabold mb-6 text-apple-ink">Tentang Alif Parcel</h2>
          <p className="text-stone-600 leading-relaxed text-lg mb-8">
            Kami adalah penyedia parcel dan hampers berkualitas premium untuk memeriahkan momen-momen istimewa Anda. 
            Mulai dari bingkisan hari raya, hantaran pernikahan, hingga kejutan ulang tahun, setiap produk kami disusun dengan 
            teliti, menggunakan bahan-bahan terbaik, dan didesain secara estetik demi kepuasan Anda dan penerima.
          </p>
          <div className="grid gap-6 sm:grid-cols-3 text-left">
            <div className="p-5 bg-white rounded-[18px] border border-apple-hairline shadow-sm">
              <h4 className="font-bold text-apple-ink mb-2">Aesthetic & Eksklusif</h4>
              <p className="text-sm text-stone-600">Penyusunan hampers oleh desainer berpengalaman dengan detail mewah.</p>
            </div>
            <div className="p-5 bg-white rounded-[18px] border border-apple-hairline shadow-sm">
              <h4 className="font-bold text-apple-ink mb-2">Bahan Berkualitas</h4>
              <p className="text-sm text-stone-600">Hanya menggunakan produk bersertifikasi halal dan berkualitas terbaik.</p>
            </div>
            <div className="p-5 bg-white rounded-[18px] border border-apple-hairline shadow-sm">
              <h4 className="font-bold text-apple-ink mb-2">Layanan Kustomisasi</h4>
              <p className="text-sm text-stone-600">Dapat disesuaikan dengan anggaran Anda beserta kartu ucapan kustom gratis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-24 bg-white border-t border-apple-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-primary-600 bg-primary-100 uppercase">
              Ulasan Pelanggan
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-apple-ink mt-4">
              Apa Kata Mereka tentang Kami?
            </h2>
            <p className="text-stone-500 mt-3 text-sm md:text-base">
              Kepuasan pelanggan adalah prioritas utama kami. Berikut ulasan jujur dari pelanggan personal dan mitra korporat kami.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                text: "Kami memesan 200 paket Corporate Parcel untuk mitra bisnis kami di hari raya. Kualitas produknya premium, rapi, dan pelayanannya sangat profesional. Sangat merekomendasikan Alif Parcel untuk kebutuhan kantor!",
                name: "Hendra Wijaya",
                role: "HRD Manager PT Maju Sentosa",
                initials: "HW",
                color: "bg-amber-500",
              },
              {
                text: "Hampers Teaset dari Alif Parcel sangat cantik untuk kado pernikahan sahabat saya. Pengemasannya luar biasa aman untuk luar kota, dilapisi kardus tebal dan bubble wrap. Kado sampai tanpa cacat sama sekali!",
                name: "Aisyah Putri",
                role: "Ibu Rumah Tangga / Pelanggan Ritel",
                initials: "AP",
                color: "bg-rose-500",
              },
              {
                text: "Pemesanan kustom untuk hampers kelulusan panitia sangat cepat responnya. Harganya bisa disesuaikan dengan anggaran mahasiswa, tapi hasil tetap mewah dan memuaskan. Terima kasih Alif Parcel!",
                name: "Rian Saputra",
                role: "Ketua Panitia / Mahasiswa UI",
                initials: "RS",
                color: "bg-primary-600",
              }
            ].map((testi, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[18px] border border-apple-hairline flex flex-col justify-between hover:border-primary-600 transition-colors duration-300">
                <div>
                  <div className="flex gap-1 text-amber-500 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-stone-600 text-sm md:text-base leading-relaxed italic mb-6">
                    "{testi.text}"
                  </p>
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-apple-hairline">
                  <div className={`h-11 w-11 rounded-full flex items-center justify-center text-white font-extrabold text-sm ${testi.color}`}>
                    {testi.initials}
                  </div>
                  <div>
                    <h4 className="font-bold text-apple-ink text-sm">{testi.name}</h4>
                    <p className="text-xs text-stone-500">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq" className="py-24 bg-white border-t border-apple-hairline">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-primary-600 bg-primary-100 uppercase">
              Pertanyaan Umum
            </span>
            <h2 className="text-3xl font-extrabold text-apple-ink mt-4">FAQ — Tanya Jawab</h2>
            <p className="text-stone-500 mt-2 text-sm">
              Temukan jawaban cepat untuk beberapa pertanyaan yang sering diajukan pelanggan.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Bagaimana alur pemesanan di Alif Parcel?",
                a: "Pilih produk hampers yang Anda inginkan pada katalog di atas, kemudian klik tombol 'Pesan via WhatsApp' atau gunakan Form Kontak di bawah. Anda akan diarahkan ke WhatsApp admin kami dengan pesan pemesanan otomatis. Admin kami akan memverifikasi alamat pengiriman, ongkir, dan total biaya sebelum memproses pesanan."
              },
              {
                q: "Apakah bisa kustomisasi isi hampers dan kartu ucapan?",
                a: "Sangat bisa! Kami melayani kustomisasi isi hampers (snack, keramik, pecah belah, ornamen, dll) menyesuaikan anggaran/budget Anda. Selain itu, setiap pemesanan hampers sudah mendapatkan kartu ucapan kustom gratis yang didesain secara eksklusif."
              },
              {
                q: "Apakah melayani pemesanan skala besar untuk instansi / corporate?",
                a: "Ya, kami berpengalaman melayani pemesanan hampers skala besar untuk korporat, kantor pemerintahan, sekolah, universitas, maupun organisasi keagamaan. Kami menyediakan layanan branding kustom logo perusahaan Anda pada kemasan luar hampers."
              },
              {
                q: "Berapa lama waktu pengerjaan pesanan?",
                a: "Untuk hampers ritel yang ready stock, waktu pengerjaan 1-2 hari kerja. Untuk pemesanan massal/korporat (di atas 50 paket) atau kustomisasi khusus, kami menyarankan untuk memesan 7-14 hari sebelum hari pengiriman untuk menjamin slot produksi."
              },
              {
                q: "Apakah melayani pengiriman luar kota dan bagaimana keamanannya?",
                a: "Kami melayani pengiriman ke seluruh wilayah di Indonesia. Kami menggunakan kardus pelindung khusus double-wall tebal dan bubble wrap berlapis untuk setiap produk pecah belah agar aman dari benturan selama proses pengiriman ekspedisi."
              },
              {
                q: "Metode pembayaran apa saja yang didukung?",
                a: "Kami menerima pembayaran melalui Transfer Bank (BCA, Mandiri, BNI, BRI) serta pembayaran digital melalui QRIS / E-Wallet (GoPay, OVO, Dana, ShopeePay)."
              }
            ].map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx} 
                  className="border border-apple-hairline rounded-[18px] overflow-hidden transition-all bg-apple-pearl"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-apple-ink hover:bg-stone-50 transition-colors"
                  >
                    <span className="text-base md:text-lg">{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="h-5 w-5 text-primary-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-stone-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-5 pt-0 border-t border-apple-hairline text-sm md:text-base text-stone-600 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="py-24 bg-apple-parchment border-t border-apple-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            
            {/* Left Column: Contact details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="px-4 py-1.5 rounded-full text-xs font-bold tracking-widest text-primary-600 bg-primary-100 uppercase">
                  Kontak Kami
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-apple-ink mt-4 leading-tight">
                  Konsultasi Gratis Pemesanan Hampers Anda
                </h2>
                <p className="text-stone-600 mt-4 leading-relaxed text-sm md:text-base">
                  Silakan hubungi kami untuk berkonsultasi mengenai isi hampers kustom, pemesanan korporat skala besar, atau ketersediaan stok produk ritel.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-[12px] border border-apple-hairline text-emerald-500">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-apple-ink text-sm">WhatsApp Fast Response</h4>
                    <a 
                      href={`https://wa.me/${waNumber}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-emerald-500 font-semibold text-base hover:underline"
                    >
                      +62 812-3456-789
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-[12px] border border-apple-hairline text-primary-600">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-apple-ink text-sm">Alamat Galeri</h4>
                    <p className="text-stone-600 text-sm leading-relaxed">
                      Jl. Melati No. 12, Kel. Palmerah, Kec. Palmerah, Jakarta Barat, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-[12px] border border-apple-hairline text-amber-500">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-apple-ink text-sm">Jam Operasional</h4>
                    <p className="text-stone-600 text-sm">
                      Senin - Minggu: 08:00 - 20:00 WIB
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Contact form */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-apple-hairline rounded-[18px] p-8 shadow-sm">
                <h3 className="text-xl font-bold text-apple-ink mb-6 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary-600" />
                  <span>Kirim Pesan Pemesanan / Konsultasi</span>
                </h3>

                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1.5">
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama lengkap Anda..."
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full px-4 py-3 bg-apple-pearl border border-apple-hairline rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent text-apple-ink text-sm"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-1.5">
                        Kategori Hampers <span className="text-rose-500">*</span>
                      </label>
                      <select
                        required
                        value={contactCategory}
                        onChange={(e) => setContactCategory(e.target.value)}
                        className="w-full px-4 py-3 bg-apple-pearl border border-apple-hairline rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent text-apple-ink text-sm appearance-none cursor-pointer"
                      >
                        <option value="">Pilih Kategori</option>
                        <option value="Lebaran Parcel">Lebaran Parcel</option>
                        <option value="Corporate Parcel">Corporate Parcel</option>
                        <option value="Wedding Gift Parcel">Wedding Gift Parcel</option>
                        <option value="Birthday Parcel">Birthday Parcel</option>
                        <option value="Holiday Parcel">Holiday Parcel</option>
                        <option value="Custom Parcel">Custom Parcel</option>
                        <option value="Konsultasi Umum">Konsultasi Umum</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-stone-700 mb-1.5">
                        Perkiraan Budget (Rupiah) <span className="text-rose-500">*</span>
                      </label>
                      <select
                        required
                        value={contactBudget}
                        onChange={(e) => setContactBudget(e.target.value)}
                        className="w-full px-4 py-3 bg-apple-pearl border border-apple-hairline rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent text-apple-ink text-sm appearance-none cursor-pointer"
                      >
                        <option value="">Pilih Range Budget</option>
                        <option value="Di bawah Rp 150.000">Di bawah Rp 150.000</option>
                        <option value="Rp 150.000 - Rp 300.000">Rp 150.000 - Rp 300.000</option>
                        <option value="Rp 300.000 - Rp 600.000">Rp 300.000 - Rp 600.000</option>
                        <option value="Rp 600.000 - Rp 1.000.000">Rp 600.000 - Rp 1.000.000</option>
                        <option value="Di atas Rp 1.000.000">Di atas Rp 1.000.000</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-stone-700 mb-1.5">
                      Pesan Tambahan / Detail Kustomisasi
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Jelaskan kebutuhan Anda, jumlah pesanan, request khusus..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-apple-pearl border border-apple-hairline rounded-[12px] focus:outline-none focus:ring-2 focus:ring-primary-600 focus:border-transparent text-apple-ink text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-full shadow-sm active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Phone className="h-4.5 w-4.5 fill-white text-emerald-500" />
                    <span>Kirim via WhatsApp</span>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE PRODUCT DETAIL MODAL */}
      <AnimatePresence>
        {selectedParcel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedParcel(null)}
              className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-3xl bg-white border border-apple-hairline rounded-[24px] overflow-hidden shadow-xl z-10 max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedParcel(null)}
                className="absolute top-4 right-4 p-2 bg-stone-100 hover:bg-stone-200 text-stone-500 rounded-full transition-all duration-300 z-10 hover:scale-105 active:scale-95"
                title="Tutup detail"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="overflow-y-auto p-6 md:p-8 flex flex-col md:flex-row gap-6 md:gap-8">
                {/* Left: Image */}
                <div className="relative w-full md:w-1/2 aspect-[3/4] bg-stone-50 rounded-[18px] overflow-hidden flex-shrink-0">
                  <Image
                    src={selectedParcel.imageUrl}
                    alt={selectedParcel.name}
                    fill
                    className="object-cover"
                  />
                  
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-apple-ink text-xs font-bold px-3.5 py-1.5 rounded-full shadow-sm border border-apple-hairline">
                    {selectedParcel.category}
                  </span>
                </div>

                {/* Right: Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary-600">
                        {selectedParcel.isAvailable ? "Tersedia" : "Habis"}
                      </span>
                      <span className={`text-xxs font-extrabold uppercase px-2.5 py-0.75 border rounded-full ${
                        getParcelBadge(selectedParcel.price, selectedParcel.category).class
                      }`}>
                        {getParcelBadge(selectedParcel.price, selectedParcel.category).text}
                      </span>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-extrabold text-apple-ink mb-2 leading-tight">
                      {selectedParcel.name}
                    </h3>

                    <div className="text-2xl font-black text-primary-600 mb-6">
                      {formatRupiah(selectedParcel.price)}
                    </div>

                    {/* Description & Parsed Items List */}
                    <div className="space-y-5 mb-8">
                      {(() => {
                        const { mainDesc, items } = parseDescriptionItems(selectedParcel.description);
                        return (
                          <>
                            {mainDesc && (
                              <p className="text-sm text-stone-600 leading-relaxed font-medium">
                                {mainDesc}
                              </p>
                            )}
                            
                            {items.length > 0 && (
                              <div className="space-y-2.5">
                                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                                  Isi Paket Hampers:
                                </h4>
                                <ul className="grid gap-2 grid-cols-1 sm:grid-cols-2">
                                  {items.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-sm text-stone-700">
                                      <Gift className="h-4.5 w-4.5 text-primary-600 flex-shrink-0 mt-0.5" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </>
                        );
                      })()}
                    </div>
                  </div>

                  {/* WhatsApp Action Button */}
                  <div className="pt-4 border-t border-apple-hairline">
                    {selectedParcel.isAvailable ? (
                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                          `Halo Admin Alif Parcel, saya tertarik memesan ${selectedParcel.name} seharga ${formatRupiah(selectedParcel.price)}. Bagaimana alur pemesanannya?`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold rounded-full shadow-sm active:scale-95 transition-all duration-300 text-center"
                      >
                        <Phone className="h-5 w-5 fill-white text-emerald-500" />
                        <span>Pesan via WhatsApp</span>
                      </a>
                    ) : (
                      <button
                        disabled
                        className="flex items-center justify-center w-full py-4 bg-stone-100 text-stone-400 font-extrabold rounded-full cursor-not-allowed border border-apple-hairline"
                      >
                        Stok Habis
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
