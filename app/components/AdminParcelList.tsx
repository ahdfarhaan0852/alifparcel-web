'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Trash2, CheckCircle2, XCircle, AlertCircle, ShoppingBag } from 'lucide-react';
import { deleteParcel } from '../../lib/actions';
import { Parcel } from '../../drizzle/schema';

interface AdminParcelListProps {
  initialParcels: Parcel[];
}

export default function AdminParcelList({ initialParcels }: AdminParcelListProps) {
  const [parcelsList, setParcelsList] = useState<Parcel[]>(initialParcels);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini dari katalog?')) {
      return;
    }

    setDeletingId(id);
    setError(null);

    try {
      const res = await deleteParcel(id);
      if (res.success) {
        setParcelsList(prev => prev.filter(parcel => parcel.id !== id));
      } else {
        setError(res.error || 'Gagal menghapus produk.');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan saat menghapus produk.');
    } finally {
      setDeletingId(null);
    }
  };

  // Sync state if initialParcels changes
  if (initialParcels.length !== parcelsList.length && deletingId === null) {
    // Basic sync
    setParcelsList(initialParcels);
  }

  return (
    <div className="bg-white dark:bg-stone-900 shadow-md rounded-2xl border border-stone-100 dark:border-stone-800 overflow-hidden">
      <div className="px-6 py-5 border-b border-stone-100 dark:border-stone-800 flex items-center justify-between">
        <h2 className="text-xl font-bold text-stone-900 dark:text-white flex items-center gap-2">
          <ShoppingBag className="h-5 w-5 text-primary-500" />
          <span>Daftar Parcel ({parcelsList.length})</span>
        </h2>
      </div>

      {error && (
        <div className="mx-6 mt-4 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl flex items-center gap-3 text-rose-700 dark:text-rose-400 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {parcelsList.length === 0 ? (
        <div className="p-12 text-center text-stone-500 dark:text-stone-400">
          <ShoppingBag className="h-10 w-10 text-stone-300 dark:text-stone-700 mx-auto mb-3" />
          <p>Belum ada produk parcel yang diunggah.</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 dark:bg-stone-800 text-stone-500 dark:text-stone-400 uppercase text-xs tracking-wider font-bold">
                <th className="px-6 py-4">Produk</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Harga</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {parcelsList.map(parcel => (
                <tr key={parcel.id} className="hover:bg-stone-50/50 dark:hover:bg-stone-800/20 transition-colors">
                  {/* Product Details */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-14 bg-stone-100 dark:bg-stone-800 rounded-lg overflow-hidden border border-stone-200/50 dark:border-stone-700/50">
                        <Image
                          src={parcel.imageUrl}
                          alt={parcel.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-stone-900 dark:text-white line-clamp-1">{parcel.name}</div>
                        <div className="text-xs text-stone-500 dark:text-stone-400 line-clamp-1 max-w-[250px]">{parcel.description || 'Tidak ada deskripsi.'}</div>
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-4">
                    <span className="inline-block bg-primary-50 dark:bg-primary-950/20 text-primary-700 dark:text-primary-400 text-xs font-bold px-2.5 py-1 rounded-full border border-primary-100/30">
                      {parcel.category}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 font-bold text-stone-850 dark:text-white">
                    {formatRupiah(parcel.price)}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      {parcel.isAvailable ? (
                        <span className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full border border-emerald-100/30">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Tersedia
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 text-xs text-rose-600 dark:text-rose-400 font-bold bg-rose-50 dark:bg-rose-950/20 px-2.5 py-1 rounded-full border border-rose-100/30">
                          <XCircle className="h-3.5 w-3.5" /> Habis
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Action */}
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleDelete(parcel.id)}
                      disabled={deletingId === parcel.id}
                      className="inline-flex items-center justify-center p-2.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
                      title="Hapus Produk"
                    >
                      {deletingId === parcel.id ? (
                        <span className="h-4 w-4 border-2 border-rose-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Trash2 className="h-4.5 w-4.5" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
