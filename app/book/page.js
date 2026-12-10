import Booking from "@/components/Booking";

export const metadata = { title: "Book a session | Belac Studios" };

export default function Book() {
  return (
    <div className="wrap py-16 md:py-24">
      <h1 className="text-5xl md:text-8xl">Book a session</h1>
      <p className="mt-6 max-w-lg text-lg text-muted">
        Build your session, see the total with VAT, then send it to the studio on WhatsApp.
      </p>
      <Booking />
    </div>
  );
}
