import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { deliveryCounties, rentalFaqs } from "@/lib/seo";
import { priceLabel, RENTAL_DURATION_HOURS, RENTAL_PRICE_CENTS } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Throne Chair Rental Pricing & Delivery | ATL Thrones Atlanta",
  description: "Plan your Atlanta throne chair rental: $175 per chair for 6 hours, white-and-gold chairs, delivery counties, setup and online booking details.",
  alternates: { canonical: "/rental-details" },
};

export default function RentalDetails() {
  return <main className="mx-auto max-w-5xl px-5 py-16 text-neutral-100 sm:py-24">
    <nav aria-label="Breadcrumb" className="text-sm text-neutral-400"><Link href="/" className="text-gold-400">Home</Link> / Rental details</nav>
    <h1 className="mt-8 text-4xl font-extrabold tracking-tight sm:text-5xl">Throne chair rental pricing &amp; delivery</h1>
    <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400">Planning an event in metro Atlanta? ATL Thrones rents white-and-gold throne chairs for weddings, baby showers, birthdays and quinceañeras. Here is what to expect when you reserve.</p>
    <div className="mt-10 grid items-center gap-8 md:grid-cols-2">
      <Image src="/thrones/throne-white.jpg" alt="White upholstery and gold trim on an ATL Thrones rental chair" width={3600} height={2400} sizes="(max-width: 768px) 100vw, 50vw" className="rounded-2xl" />
      <section className="rounded-2xl border border-white/10 bg-neutral-900 p-8">
        <h2 className="text-2xl font-bold">Your rental at a glance</h2>
        <dl className="mt-5 space-y-4">
          {[ ["One chair", priceLabel()], ["Two chairs", priceLabel(RENTAL_PRICE_CENTS * 2)], ["Rental duration", `${RENTAL_DURATION_HOURS} hours`], ["Color", "White with gold trim"], ["Delivery, setup & pickup", "Included in our service area"] ].map(([label, value]) => <div key={label}><dt className="text-neutral-400">{label}</dt><dd className="font-semibold">{value}</dd></div>)}
        </dl>
        <Link href="/availability" className="btn-gold mt-6 inline-block rounded-xl px-6 py-3 font-semibold">Check availability</Link>
      </section>
    </div>
    <section className="mt-14">
      <h2 className="text-3xl font-bold">Delivery across metro Atlanta</h2>
      <p className="mt-4 leading-relaxed text-neutral-400">Our booking service area includes {deliveryCounties.join(", ")} counties. We deliver your chair, place it at your event and collect it after the rental. Include your venue address and any setup notes at checkout.</p>
      <p className="mt-4 leading-relaxed text-neutral-400">For a venue outside these counties or questions about access, contact <a href="mailto:contact@atlthronechairs.com" className="text-gold-400 underline">contact@atlthronechairs.com</a> before reserving. Confirm the placement and delivery arrangements with your venue in advance.</p>
    </section>
    <section className="mt-14">
      <h2 className="text-3xl font-bold">How to book your throne chair</h2>
      <ol className="mt-5 list-decimal space-y-3 pl-6 text-neutral-400">
        <li>Choose one or two chairs and enter your contact information on the availability page.</li>
        <li>Select an available event date and delivery time in the calendar.</li>
        <li>Enter your event address and setup notes, then pay online to confirm. No separate deposit is required.</li>
      </ol>
    </section>
    <section className="mt-14">
      <h2 className="text-3xl font-bold">Before you reserve</h2>
      <div className="mt-6 space-y-6">{rentalFaqs.map(({ question, answer }) => <div key={question}><h3 className="text-lg font-semibold">{question}</h3><p className="mt-2 leading-relaxed text-neutral-400">{answer}</p></div>)}</div>
      <Link href="/availability" className="btn-gold mt-8 inline-block rounded-xl px-6 py-3 font-semibold">Find your event date →</Link>
    </section>
  </main>;
}
