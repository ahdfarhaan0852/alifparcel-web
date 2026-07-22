import { getParcels } from '@/lib/actions';
import AdminForm from './AdminForm';
import AdminParcelList from '../components/AdminParcelList';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  const parcels = await getParcels();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header section */}
      <div className="mb-10 pb-6 border-b border-stone-200 dark:border-stone-800">
        <h1 className="text-3xl md:text-4xl font-extrabold text-stone-900 dark:text-white tracking-tight">
          Kelola Katalog Parcel
        </h1>
        <p className="mt-2 text-stone-600 dark:text-stone-400 text-sm md:text-base">
          Dashboard admin untuk menambah, melihat, dan menghapus produk dari katalog online Alif Parcel.
        </p>
      </div>

      {/* Main dashboard content */}
      <div className="grid gap-8 lg:grid-cols-3 items-start">
        {/* Form to add products */}
        <div className="lg:col-span-1">
          <AdminForm />
        </div>

        {/* List of existing products */}
        <div className="lg:col-span-2">
          <AdminParcelList initialParcels={parcels} />
        </div>
      </div>
    </div>
  );
}