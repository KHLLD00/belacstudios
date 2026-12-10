import Link from "next/link";
import { EMAIL } from "@/lib/studio";

export const metadata = { title: "Terms & Conditions | Belac Studios" };

const terms = [
  "Payment is required to validate your booking.",
  "Rescheduling comes with a fee of 50% of your initial booking fee.",
  "Missed bookings are automatically cancelled.",
  "A late fee of ₦20,000 applies for every 30 minutes.",
  "Additional images cost ₦20,000 per image.",
  "Your edited images will be delivered within 2–3 days after you make your selection.",
  "Express shooting and editing are available for an additional ₦30,000.",
];

export default function Terms() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="text-5xl md:text-8xl">Terms & Conditions</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">A few things to know before booking with us.</p>
      <ol className="mt-16 border-t border-ink">
        {terms.map((t, i) => (
          <li key={t} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-[9rem_1fr] md:py-10">
            <span className="font-serif text-5xl md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
            <p className="text-lg md:text-2xl">{t}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 max-w-xl text-muted">
        Prices exclude 7.5% VAT. Questions about a booking? Write to{" "}
        <a href={`mailto:${EMAIL}`} className="link-draw break-all text-ink">
          {EMAIL}
        </a>
        .
      </p>
      <Link href="/book/" className="btn btn-book mt-10">
        Book a session
      </Link>
    </div>
  );
}
