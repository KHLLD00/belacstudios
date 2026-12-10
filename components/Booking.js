"use client";
import { useEffect, useMemo, useState } from "react";
import { CLOSED_DAY, LAST_START_HOUR, OPEN_HOUR, VAT_RATE, WHATSAPP_NUMBER, naira, services } from "@/lib/studio";

const stepNames = ["Your session", "Extras", "Your details", "Review"];
const slots = Array.from({ length: LAST_START_HOUR - OPEN_HOUR + 1 }, (_, i) => OPEN_HOUR + i);
const slotLabel = (h) => `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
const toDateInput = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const longDate = (v) =>
  new Date(`${v}T00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

export default function Booking() {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(null);
  const [pkgId, setPkgId] = useState(null);
  const [qty, setQty] = useState({});
  const [people, setPeople] = useState(3);
  const [date, setDate] = useState("");
  const [hour, setHour] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [minDate, setMinDate] = useState("");
  const [tried, setTried] = useState(false);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinDate(toDateInput(tomorrow));
    const wanted = new URLSearchParams(window.location.search).get("service");
    if (services.some((s) => s.id === wanted)) setServiceId(wanted);
  }, []);

  const service = services.find((s) => s.id === serviceId);
  const pkg = service?.packages.find((p) => p.id === pkgId);

  const lines = useMemo(() => {
    if (!pkg) return [];
    const out = [{ label: `${service.name}, ${pkg.label}`, amount: pkg.price }];
    service.addons.forEach((a) => {
      const n = qty[a.id] || 0;
      if (n > 0) out.push({ label: n > 1 ? `${n} x ${a.label}` : a.label, amount: n * a.price });
    });
    return out;
  }, [service, pkg, qty]);

  const subtotal = lines.reduce((sum, l) => sum + l.amount, 0);
  const vat = Math.round(subtotal * VAT_RATE);
  const total = subtotal + vat;

  const dateError = !date
    ? "Please choose a date."
    : date < minDate
      ? "Please choose a date from tomorrow."
      : new Date(`${date}T00:00`).getDay() === CLOSED_DAY
        ? "The studio is closed on Sundays. Choose another day."
        : "";
  const hourError = hour === null ? "Please choose a start time." : "";
  const nameError = name.trim().length < 2 ? "Please enter your name." : "";
  const phoneError = /^\+?\d{10,15}$/.test(phone.replace(/[\s-]/g, "")) ? "" : "Please enter a valid phone number (10 to 15 digits).";
  const detailsOk = !dateError && !hourError && !nameError && !phoneError;

  const chooseService = (id) => {
    if (id === serviceId) return;
    setServiceId(id);
    setPkgId(null);
    setQty({});
  };

  const next = () => {
    if (step === 2) {
      setTried(true);
      if (!detailsOk) return;
    }
    setStep(step + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const back = () => {
    setStep(step - 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const message = () => {
    const extras = lines.slice(1).map((l) => l.label);
    return [
      "Hello Belac Studios, I would like to book a session.",
      "",
      `Session: ${service.name}, ${pkg.label}${pkg.detail ? ` (${pkg.detail})` : ""}`,
      service.people ? `People: ${people}` : null,
      extras.length ? `Extras: ${extras.join(", ")}` : null,
      `Date: ${longDate(date)}, ${slotLabel(hour)}`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      "",
      `Estimated total: ${naira(total)} (${naira(subtotal)} plus 7.5% VAT)`,
    ]
      .filter((l) => l !== null)
      .join("\n");
  };

  const whatsappUrl = step === 3 ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message())}` : "#";

  return (
    <div className="mt-14 grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
      <div>
        <ol className="mb-12 flex gap-2 text-sm" aria-label="Booking steps">
          {stepNames.map((n, i) => (
            <li key={n} className="flex-1">
              <button
                type="button"
                disabled={i >= step}
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`block min-h-11 w-full border-t-2 pt-3 text-left ${i === step ? "border-green font-medium" : i < step ? "border-ink" : "border-line text-muted"}`}
              >
                <span className="hidden sm:inline">{i + 1}. </span>
                {n}
              </button>
            </li>
          ))}
        </ol>

        {step === 0 && (
          <div>
            <fieldset>
              <legend className="font-serif text-3xl md:text-4xl">What would you like to book?</legend>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {services.map((s) => (
                  <label key={s.id} className="block cursor-pointer">
                    <input type="radio" name="service" className="peer sr-only" checked={serviceId === s.id} onChange={() => chooseService(s.id)} />
                    <span className="flex min-h-16 items-center justify-between gap-3 border border-line px-5 py-4 transition peer-checked:border-ink peer-checked:bg-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-green hover:border-ink">
                      <span className="font-medium">{s.name}</span>
                      <span className="price text-sm text-muted">from {naira(Math.min(...s.packages.map((p) => p.price)))}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {service && (
              <fieldset className="mt-12">
                <legend className="font-serif text-3xl md:text-4xl">Choose your package</legend>
                <p className="mt-3 text-muted">{service.note}</p>
                <div className="mt-6 grid gap-3">
                  {service.packages.map((p) => (
                    <label key={p.id} className="block cursor-pointer">
                      <input type="radio" name="package" className="peer sr-only" checked={pkgId === p.id} onChange={() => setPkgId(p.id)} />
                      <span className="flex min-h-20 items-center justify-between gap-4 border border-line px-5 py-4 transition peer-checked:border-ink peer-checked:bg-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-green hover:border-ink">
                        <span>
                          <span className="block text-lg font-medium">{p.label}</span>
                          {p.detail && <span className="block text-muted">{p.detail}</span>}
                        </span>
                        <span className="price shrink-0 text-lg">{naira(p.price)}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
          </div>
        )}

        {step === 1 && service && (
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Make it yours.</h2>

            {service.people && (
              <div className="mt-8">
                <label htmlFor="people" className="block font-medium">
                  People in the session
                </label>
                <select id="people" value={people} onChange={(e) => setPeople(Number(e.target.value))} className="mt-2 h-12 w-full max-w-xs border border-line bg-white px-4">
                  {[2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} people
                    </option>
                  ))}
                </select>
              </div>
            )}

            {service.addons.length > 0 ? (
              <ul className="mt-8 border-t border-line">
                {service.addons.map((a) => {
                  const n = qty[a.id] || 0;
                  const set = (v) => setQty({ ...qty, [a.id]: Math.max(0, Math.min(a.max, v)) });
                  return (
                    <li key={a.id} className="flex items-center justify-between gap-4 border-b border-line py-5">
                      <div>
                        <p className="font-medium">{a.label}</p>
                        <p className="price text-muted">{naira(a.price)}{a.max > 1 ? " each" : ""}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => set(n - 1)} disabled={n === 0} aria-label={`Remove one ${a.label}`} className="flex h-11 w-11 items-center justify-center border border-line text-xl hover:border-ink disabled:opacity-30">
                          −
                        </button>
                        <span className="w-10 text-center price" aria-live="polite">
                          {n}
                        </span>
                        <button type="button" onClick={() => set(n + 1)} disabled={n === a.max} aria-label={`Add one ${a.label}`} className="flex h-11 w-11 items-center justify-center border border-line text-xl hover:border-ink disabled:opacity-30">
                          +
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-6 max-w-md text-muted">There aren't any priced extras for this session. Ask us on WhatsApp if you'd like to know more about additional options.</p>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">When would you like to come in?</h2>

            <div className="mt-8 max-w-sm">
              <label htmlFor="date" className="block font-medium">
                Date
              </label>
              <input id="date" type="date" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} className="mt-2 h-12 w-full border border-line bg-white px-4" aria-invalid={tried && !!dateError} aria-describedby="date-err" />
              <p id="date-err" className="mt-1 min-h-5 text-sm text-red-700">{tried ? dateError : ""}</p>
            </div>

            <fieldset className="mt-4">
              <legend className="font-medium">Start time</legend>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {slots.map((h) => (
                  <label key={h} className="block cursor-pointer">
                    <input type="radio" name="time" className="peer sr-only" checked={hour === h} onChange={() => setHour(h)} />
                    <span className="flex h-12 items-center justify-center border border-line text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-green hover:border-ink">
                      {slotLabel(h)}
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-1 min-h-5 text-sm text-red-700">{tried ? hourError : ""}</p>
            </fieldset>

            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="block font-medium">
                  Your name
                </label>
                <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-2 h-12 w-full border border-line bg-white px-4" />
                <p className="mt-1 min-h-5 text-sm text-red-700">{tried ? nameError : ""}</p>
              </div>
              <div>
                <label htmlFor="phone" className="block font-medium">
                  Phone number
                </label>
                <input id="phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-2 h-12 w-full border border-line bg-white px-4" />
                <p className="mt-1 min-h-5 text-sm text-red-700">{tried ? phoneError : ""}</p>
              </div>
            </div>
            <p className="mt-2 text-sm text-muted">We're open 9:00 AM to 6:00 PM, Monday to Saturday. We'll confirm your preferred time on WhatsApp.</p>
          </div>
        )}

        {step === 3 && pkg && (
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Here's your booking</h2>
            <dl className="mt-8 border-t border-line">
              {[
                ["Session", `${service.name}, ${pkg.label}`],
                service.people ? ["People", String(people)] : null,
                ["Date", `${longDate(date)}, ${slotLabel(hour)}`],
                ["Name", name.trim()],
                ["Phone", phone.trim()],
              ]
                .filter(Boolean)
                .map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-4">
                    <dt className="text-muted">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
            </dl>
            <p className="mt-8 max-w-lg text-muted">
              Payment is required to validate your booking. We'll reply on WhatsApp with the payment details. If you need to reschedule, the fee is 50% of your initial booking fee.
            </p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-book mt-8 w-full sm:w-auto">
              Send booking request on WhatsApp
            </a>
          </div>
        )}

        <div className="mt-12 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={back} className="btn btn-line">
              Back
            </button>
          )}
          {step < 3 && (
            <button type="button" onClick={next} disabled={step === 0 && !pkg} className="btn btn-book disabled:cursor-not-allowed disabled:opacity-40">
              {step === 2 ? "Review booking" : "Continue"}
            </button>
          )}
        </div>
      </div>

      <aside className="h-fit border border-line bg-white p-6 md:p-8 lg:sticky lg:top-28" aria-label="Booking summary">
        <h2 className="font-sans text-xs uppercase tracking-[0.18em] text-muted">Your booking</h2>
        {lines.length === 0 ? (
          <p className="mt-6 text-muted">Choose a session to see your total.</p>
        ) : (
          <>
            <ul className="mt-6 space-y-3">
              {lines.map((l) => (
                <li key={l.label} className="flex justify-between gap-4">
                  <span>{l.label}</span>
                  <span className="price shrink-0">{naira(l.amount)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-2 border-t border-line pt-4 text-sm text-muted">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="price">{naira(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt>VAT 7.5%</dt>
                <dd className="price">{naira(vat)}</dd>
              </div>
            </dl>
            <div className="mt-4 flex items-baseline justify-between border-t border-ink pt-4">
              <span className="font-medium">Total</span>
              <span className="price text-2xl">{naira(total)}</span>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
