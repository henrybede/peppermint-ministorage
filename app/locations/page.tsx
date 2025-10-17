import { prisma } from '@/lib/db';

export default async function Locations() {
  const sites = await prisma.site.findMany({ include: { address: true, units: true } });
  return (
    <section className="py-8">
      <h2 className="mb-4 text-2xl font-semibold">Locations</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {sites.map(site => {
          const fromPrice = site.units.length ? Math.min(...site.units.map(u => u.basePrice)) : 0;
          return (
            <a key={site.id} href={`/locations/${site.slug}`} className="rounded-2xl border p-5 hover:shadow-sm">
              <h3 className="text-lg font-semibold">{site.name}</h3>
              <p className="text-sm text-gray-600">{site.address.line1}, {site.address.city} {site.address.postcode}</p>
              <p className="mt-2 text-sm">From £{(fromPrice/100).toFixed(0)}/mo</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
