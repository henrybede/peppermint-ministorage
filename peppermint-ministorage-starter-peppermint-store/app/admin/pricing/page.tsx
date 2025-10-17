import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function setOverride(formData: FormData) {
  "use server";
  const siteId = formData.get('siteId') as string;
  const unitType = (formData.get('unitType') as string) || null;
  const pricePence = Number(formData.get('pricePence'));
  const note = (formData.get('note') as string) || '';
  await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/pricing`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ siteId, unitType, pricePence, note })
  });
}

export default async function AdminPricing() {
  const sites = await prisma.site.findMany({ include: { priceOverrides: true, priceRules: true } });
  return (
    <section className="py-8">
      <h1 className="mb-6 text-2xl font-semibold">Pricing Overrides</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {sites.map(s => (
          <div key={s.id} className="rounded-2xl border p-5">
            <h2 className="text-lg font-semibold">{s.name}</h2>
            <ul className="mt-3 text-sm">
              {s.priceOverrides.map(o => (
                <li key={o.id}>Override: £{(o.pricePence/100).toFixed(0)} {o.unitType ? `(${o.unitType})` : '(all)'} — {o.note}</li>
              ))}
            </ul>
            <form action={setOverride} className="mt-4 grid gap-2">
              <input type="hidden" name="siteId" value={s.id} />
              <label className="text-sm">Unit type (blank = all)</label>
              <input name="unitType" className="rounded-lg border p-2" placeholder="locker | unit" />
              <label className="text-sm">Price (pence)</label>
              <input name="pricePence" className="rounded-lg border p-2" placeholder="e.g. 9900" required />
              <label className="text-sm">Note</label>
              <input name="note" className="rounded-lg border p-2" placeholder="Promo details" />
              <button className="mt-2 rounded-xl bg-black px-4 py-2 text-white">Save override</button>
            </form>
          </div>
        ))}
      </div>
    </section>
  );
}
