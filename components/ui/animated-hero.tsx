"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { MoveRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Eksklusif", "Premium", "Estetik", "Berkesan", "Terbaik"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2500);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  const handleScrollToCatalog = () => {
    const catalog = document.getElementById("catalog-section");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth" });
    }
  };

  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '628123456789';
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent('Halo Admin Alif Parcel, saya ingin berkonsultasi mengenai pemesanan hampers/parcel.')}`;

  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-b from-primary-50/30 via-white to-transparent dark:from-stone-950/20 dark:via-stone-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-20 md:py-32 items-center justify-center flex-col">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Button
              variant="secondary"
              size="sm"
              className="gap-2 bg-primary-100/60 dark:bg-primary-950/30 text-primary-700 dark:text-primary-300 border border-primary-200/50 dark:border-primary-900/30 rounded-full py-1.5 px-4"
              onClick={handleScrollToCatalog}
            >
              Lihat Koleksi Terbaru <MoveRight className="w-4 h-4 text-primary-500" />
            </Button>
          </motion.div>
          
          <div className="flex gap-4 flex-col text-center">
            <h1 className="text-4xl sm:text-6xl md:text-7xl max-w-4xl tracking-tight font-extrabold text-stone-900 dark:text-white leading-none">
              <span>Hadirkan Bingkisan</span>
              <span className="relative flex w-full justify-center overflow-hidden text-center py-2 text-transparent bg-clip-text bg-gradient-to-r from-primary-500 via-primary-600 to-amber-500 dark:from-primary-450 dark:via-primary-300 dark:to-amber-250 h-[3.8rem] sm:h-[5.5rem] md:h-[6.5rem]">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-black"
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 45, damping: 12 }}
                    animate={
                      titleNumber === index
                        ? {
                            y: 0,
                            opacity: 1,
                          }
                        : {
                            y: titleNumber > index ? -150 : 150,
                            opacity: 0,
                          }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
              <span>Untuk Setiap Momen</span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl leading-relaxed text-stone-600 dark:text-stone-300 max-w-2xl mx-auto mt-4"
            >
              Sambut setiap momen kebersamaan dengan hampers & parcel premium. Dibuat khusus secara personal, dikemas dengan estetika tinggi, dan diantarkan dengan penuh kasih sayang.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="gap-2 border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 w-full sm:w-auto hover:bg-stone-50 dark:hover:bg-stone-800"
              variant="outline"
              onClick={handleScrollToCatalog}
            >
              Lihat Katalog
            </Button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button size="lg" className="gap-2 bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/10 hover:shadow-emerald-500/25 border-0 w-full">
                Hubungi Kami via WA <Phone className="w-4 h-4 fill-white text-emerald-500" />
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export { Hero };
