import Link from "next/link";
import Gallery from "@/components/Gallery";
import StudioVideo from "@/components/StudioVideo";
import { naira, services } from "@/lib/studio";

const steps = [
  { n: "01", title: "Choose a session", text: "Pick the session and the extras you want. Your total is worked out as you go." },
  { n: "02", title: "Send it on WhatsApp", text: "Your request goes to the studio with the date and time you would like." },
  { n: "03", title: "Pay to confirm", text: "Payment validates your booking. Rescheduling costs half the booking fee." },
  { n: "04", title: "Choose your images", text: "Delivery takes 2 to 3 days after you make your selection." },
];

export default function Home() {
  return (
    <>
      <section className="wrap grid min-h-[calc(100svh-4.5rem)] items-end gap-6 pb-10 md:grid-cols-2 md:items-center md:pb-0">
        <div className="order-2 md:order-1 md:pb-16">
          <p className="enter text-sm uppercase tracking-[0.2em] text-muted" style={{ "--i": 0 }}>
            Garki, Abuja
          </p>
          <h1 className="enter mt-5 text-[clamp(2.9rem,7vw,6.25rem)] leading-[0.98]" style={{ "--i": 1 }}>
            Photography studio in Garki, Abuja
          </h1>
          <p className="enter mt-7 max-w-md text-lg leading-relaxed text-muted" style={{ "--i": 2 }}>
            Portraits, family and kids sessions, studio rental and podcast hosting. Portrait sessions start at{" "}
            <span className="price text-ink">₦65,000</span> for 30 minutes.
          </p>
          <div className="enter mt-9 flex flex-wrap gap-3" style={{ "--i": 3 }}>
            <Link href="/book/" className="btn btn-book">
              Book a session
            </Link>
            <Link href="/rates/" className="btn btn-line">
              See the rates
            </Link>
          </div>
        </div>
        <div className="enter order-1 md:order-2" style={{ "--i": 1 }}>
          <img
            src="/img/silhouette-profile.webp"
            alt="Profile silhouette of a man with his eyes closed against a white background"
            width="1200"
            height="1439"
            fetchPriority="high"
            className="mx-auto max-h-[34svh] w-auto md:max-h-[calc(100svh-6rem)]"
          />
        </div>
      </section>

      <section id="sessions" className="wrap grid gap-12 py-24 md:grid-cols-[1fr_1.4fr] md:gap-20 md:py-32">
        <div className="photo hidden self-start md:block">
          <img
            src="/img/white-set-stool.webp"
            alt="Woman in a white shirt and trousers seated on a wooden stool"
            width="1200"
            height="1440"
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
        <div>
          <h2 className="text-4xl md:text-6xl">Sessions and studio hire</h2>
          <ul className="mt-12 border-t border-line">
            {services.map((s) => (
              <li key={s.id} className="border-b border-line">
                <Link href={`/rates/#${s.id}`} className="group flex min-h-24 items-center justify-between gap-6 py-6">
                  <span>
                    <span className="block font-serif text-2xl md:text-3xl">{s.name}</span>
                    <span className="mt-1 block text-sm text-muted">{s.note.split(".")[0]}.</span>
                  </span>
                  <span className="price shrink-0 text-right text-sm md:text-base">
                    <span className="block text-muted">from</span>
                    {naira(Math.min(...s.packages.map((p) => p.price)))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">All prices exclude 7.5% VAT.</p>
        </div>
      </section>

      <section id="gallery" className="wrap scroll-mt-20 pb-24 md:pb-32">
        <h2 className="mb-12 text-4xl md:text-6xl">Recent sessions</h2>
        <Gallery />
      </section>

      <section id="studio" className="scroll-mt-20 border-y border-line py-24 md:py-32">
        <div className="wrap grid items-center gap-12 md:grid-cols-2 md:gap-24">
          <StudioVideo />
          <div>
            <h2 className="text-4xl md:text-6xl">A bright studio you can hire</h2>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">
              Backdrops to choose from, lights, props and the cane chair you have seen in the photos. Hire it by the hour or for a full day, with or without our cameras.
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              Studio rental starts at <span className="price text-ink">₦30,000</span> an hour.
            </p>
            <Link href="/rates/#rental" className="btn btn-line mt-9">
              Studio rental rates
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-24 md:py-32">
        <h2 className="text-4xl md:text-6xl">How booking works</h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-8">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-ink pt-6">
              <span className="font-serif text-5xl">{s.n}</span>
              <h3 className="mt-6 font-sans text-lg font-medium tracking-normal">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink text-paper">
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div>
            <h2 className="text-4xl md:text-6xl">Ready for your session?</h2>
            <p className="mt-6 max-w-md text-lg text-paper/70">Choose a session, add your extras and send the request in a minute.</p>
            <Link href="/book/" className="btn btn-book mt-9">
              Book a session
            </Link>
          </div>
          <div className="photo">
            <img
              src="/img/white-lying.webp"
              alt="Woman in a white off shoulder dress lying in a pool of amber light"
              width="1200"
              height="1440"
              loading="lazy"
              className="mx-auto max-h-[70svh] w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
