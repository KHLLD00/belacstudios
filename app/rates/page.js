import Link from "next/link";
import { naira, services } from "@/lib/studio";

export const metadata = { title: "Rates | Belac Studios" };

export default function Rates() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="text-5xl md:text-8xl">Find the right package for you.</h1>
      <p className="mt-6 max-w-lg text-lg text-muted">Take a look at what's included, compare your options and find a package that suits your plans. All prices exclude 7.5% VAT.</p>

      <div className="mt-16 border-t border-ink">
        {services.map((s) => (
          <section key={s.id} id={s.id} className="grid scroll-mt-20 gap-8 border-b border-line py-14 md:grid-cols-[1fr_1.8fr] md:gap-20 md:py-20">
            <div>
              <h2 className="text-4xl md:text-5xl">{s.name}</h2>
              <p className="mt-4 max-w-xs text-muted">{s.note}</p>
              <Link href={`/book/?service=${s.id}`} className="btn btn-book mt-8">
                Book this package
              </Link>
            </div>
            <div>
              <ul>
                {s.packages.map((p) => (
                  <li key={p.id} className="flex items-baseline justify-between gap-6 border-b border-line py-5 first:pt-0">
                    <span>
                      <span className="block text-lg font-medium">{p.label}</span>
                      {p.detail && <span className="mt-1 block text-muted">{p.detail}</span>}
                    </span>
                    <span className="price shrink-0 text-xl">{naira(p.price)}</span>
                  </li>
                ))}
              </ul>
              {s.addons.length > 0 && (
                <>
                  <h3 className="mt-10 font-sans text-xs uppercase tracking-[0.18em] text-muted">Extras you can add</h3>
                  <ul className="mt-3">
                    {s.addons.map((a) => (
                      <li key={a.id} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                        <span>{a.label}</span>
                        <span className="price shrink-0">{naira(a.price)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
