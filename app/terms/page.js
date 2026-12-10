import Link from "next/link";
import { EMAIL } from "@/lib/studio";

export const metadata = { title: "Terms | Belac Studios" };

const terms = [
  "Payment validates your booking.",
  "Rescheduling a session costs half of the original booking fee.",
  "Not showing up for a booking cancels it automatically.",
  "Lateness is charged at ₦20,000 for every 30 minutes.",
  "Extra edited images are charged per image at the rate on your session's rate card.",
  "Delivery takes 2 to 3 days after you select your images.",
  "Express shoot and edit costs an extra ₦30,000.",
];

export default function Terms() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="text-5xl md:text-8xl">Terms</h1>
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
