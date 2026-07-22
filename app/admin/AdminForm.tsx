'use client';

import { useState, useRef } from 'react';
import { createParcel } from '@/lib/actions';
import { PlusCircle, Image as ImageIcon, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file gambar terlalu besar (maksimal 5MB).');
        setImagePreview(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      setImagePreview(URL.createObjectURL(file));
      setError(null);
    } else {
      setImagePreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    const formData = new FormData(e.currentTarget);
    
    // Add isAvailable explicitly as a boolean string
    const isAvailableCheckbox = formData.get('isAvailableCheckbox');
    formData.set('isAvailable', isAvailableCheckbox === 'on' ? 'true' : 'false');
    formData.delete('isAvailableCheckbox');

    try {
      const res = await createParcel(formData);
      if (res.success) {
        setSuccess('Produk parcel berhasil ditambahkan ke katalog!');
        setImagePreview(null);
        if (formRef.current) formRef.current.reset();
      } else {
        setError(res.error || 'Gagal menambahkan produk.');
      }
    } catch (err: any) {
      setError(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-stone-900 shadow-md rounded-2xl border border-stone-100 dark:border-stone-800 p-6">
      <h2 className="text-xl font-bold text-stone-900 dark:text-white mb-6 flex items-center gap-2">
        <PlusCircle className="h-5 w-5 text-primary-500" />
        <span>Tambah Parcel Baru</span>
      </h2>

      {error && (
        <div className="mb-5 p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl flex items-center gap-3 text-rose-700 dark:text-rose-400 text-sm animate-fade-in">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="mb-5 p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/40 rounded-xl flex items-center gap-3 text-emerald-700 dark:text-emerald-400 text-sm animate-fade-in">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
        {/* Name */}
        <div>
          <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-1.5">
            Nama Parcel <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Contoh: Parcel Lebaran Premium A"
            className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-stone-900 dark:text-white text-sm"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-1.5">
            Deskripsi Singkat
          </label>
          <textarea
            name="description"
            rows={3}
            placeholder="Jelaskan isi hampers, contoh: Kue kering, sirup, cokelat, kartu ucapan..."
            className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-stone-900 dark:text-white text-sm resize-none"
          />
        </div>

        {/* Category & Price Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Category */}
          <div>
            <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-1.5">
              Kategori <span className="text-rose-500">*</span>
            </label>
            <select
              name="category"
              required
              className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-stone-900 dark:text-white text-sm appearance-none"
            >
              <option value="">Pilih Kategori</option>
              <option value="Lebaran Parcel">Lebaran Parcel</option>
              <option value="Corporate Parcel">Corporate Parcel</option>
              <option value="Wedding Gift Parcel">Wedding Gift Parcel</option>
              <option value="Birthday Parcel">Birthday Parcel</option>
              <option value="Holiday Parcel">Holiday Parcel</option>
              <option value="Custom Parcel">Custom Parcel</option>
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-1.5">
              Harga (Rp) <span className="text-rose-500">*</span>
            </label>
            <input
              type="number"
              name="price"
              required
              min="0"
              placeholder="Contoh: 150000"
              className="w-full px-4 py-3 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-stone-900 dark:text-white text-sm"
            />
          </div>
        </div>

        {/* Availability */}
        <div className="flex items-center gap-3 py-1">
          <input
            type="checkbox"
            name="isAvailableCheckbox"
            id="isAvailableCheckbox"
            defaultChecked
            className="h-4.5 w-4.5 rounded text-primary-600 focus:ring-primary-500 border-stone-300 dark:border-stone-700 dark:bg-stone-800"
          />
          <label htmlFor="isAvailableCheckbox" className="text-sm font-semibold text-stone-700 dark:text-stone-300 select-none cursor-pointer">
            Status Tersedia (Tampilkan tombol WhatsApp)
          </label>
        </div>

        {/* File Image Upload */}
        <div>
          <label className="block text-sm font-bold text-stone-700 dark:text-stone-300 mb-1.5">
            Foto Produk <span className="text-rose-500">*</span>
          </label>
          
          <div className="relative group flex flex-col items-center justify-center border-2 border-dashed border-stone-200 dark:border-stone-700 hover:border-primary-400 dark:hover:border-primary-600 rounded-xl p-4 transition-colors bg-stone-50 dark:bg-stone-800/30">
            {imagePreview ? (
              <div className="relative w-full h-40 rounded-lg overflow-hidden">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  className="absolute top-2 right-2 bg-stone-950/80 hover:bg-stone-900 text-white p-1.5 rounded-full text-xs transition"
                >
                  Ganti
                </button>
              </div>
            ) : (
              <div className="text-center py-4 cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                <ImageIcon className="h-10 w-10 text-stone-400 mx-auto mb-2" />
                <span className="text-xs text-stone-500 dark:text-stone-400 block mb-1">
                  Pilih file gambar (JPG, PNG, WebP)
                </span>
                <span className="text-[10px] text-stone-400 dark:text-stone-500 block">
                  Maksimal 5 MB
                </span>
              </div>
            )}
            
            <input
              type="file"
              name="image"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              required
              className="hidden"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary-600 hover:bg-primary-700 disabled:bg-stone-200 dark:disabled:bg-stone-800 disabled:text-stone-400 dark:disabled:text-stone-600 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition duration-300 scale-100 hover:scale-[1.01] active:scale-95"
        >
          {loading ? (
            <>
              <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Mengunggah & Menyimpan...</span>
            </>
          ) : (
            <span>Simpan Produk</span>
          )}
        </button>
      </form>
    </div>
  );
}
