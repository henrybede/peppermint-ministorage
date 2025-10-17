import { prisma } from '@/lib/db';
import { computePrice } from '@/lib/pricing';

export default async function SitePage({ params }: { params: { slug: string } }) {
  const site = await prisma.site.findUnique({ where: { slug: params.slug }, include: { units: true, address: true } });
  if (!site) return <div>Not found</div>;
  return (
    <section className="py-8">
      <h1 className="text-2xl font-semibold">{site.name}</h1>
      <p className="text-sm text-gray-600">{site.address.line1}, {site.address.city} {site.address.postcode}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {await Promise.all(site.units.map(async (u) => {
          const p = await computePrice(site.id, u.type === 'locker' ? 'locker' : 'unit', u.basePrice);
          return (
            <div key={u.id} className="rounded-2xl border p-4">
              <div className="flex items-center justify-between">
                <div className="font-medium">{u.type === 'locker' ? 'Locker' : 'Unit'} • {u.sizeSqft} sqft</div>
                <div className="text-lg font-bold">£{(p/100).toFixed(0)}/mo</div>
              </div>
              <a href={`/reserve?unit=${u.id}`} className="mt-3 inline-block rounded-xl bg-black px-4 py-2 text-white">Reserve</a>
            </div>
          )
        }))}
      </div>
    </section>
  );
}
