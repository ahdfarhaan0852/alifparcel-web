import { getParcels } from '@/lib/actions';
import CatalogClient from '@/app/components/CatalogClient';

// Force dynamic rendering to bypass cached builds and show newly added database items
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const parcels = await getParcels();

  return <CatalogClient initialParcels={parcels} />;
}