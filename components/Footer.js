import Link from "next/link";
import { EMAIL, INSTAGRAM } from "@/lib/studio";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <img src="/img/belac-logo.png" alt="Belac Studios" width="64" height="64" className="h-16 w-16" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-paper/70">
            We capture moments and make them last a lifetime! Photography, studio rental and podcast hosting in Garki, Abuja.
          </p>
        </div>
        <FooterCol title="Studio">
          <Link href="/rates/">Rates</Link>
          <Link href="/book/">Book a session</Link>
          <Link href="/terms/">Terms</Link>
        </FooterCol>
        <FooterCol title="Visit">
          <span>Garki, Abuja</span>
        </FooterCol>
        <FooterCol title="Contact">
          <a href={`mailto:${EMAIL}`} className="break-all">
            {EMAIL}
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </FooterCol>
      </div>
      <div className="wrap">
        <p className="border-t border-paper/15 py-6 text-xs text-paper/50">Belac Studios. Prices on this site exclude 7.5% VAT.</p>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }) {
  return (
    <div className="flex flex-col items-start gap-3 text-sm [&_a]:link-draw [&_a]:py-1">
      <h2 className="mb-1 font-sans text-xs uppercase tracking-[0.18em] text-paper/50">{title}</h2>
      {children}
    </div>
  );
}
