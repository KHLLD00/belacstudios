import Booking from "@/components/Booking";

export const metadata = { title: "Let's get your booking started. | Belac Studios" };

export default function Book() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="text-5xl md:text-8xl">Let's get your booking started.</h1>
      <p className="mt-6 max-w-lg text-lg text-muted">
        Choose what you'd like to book, pick your package and add any extras. Your total, including VAT, updates as you go. When you're ready, send your request to us on WhatsApp.
      </p>
      <Booking />
    </div>
  );
}
