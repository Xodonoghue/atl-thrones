import { priceLabel, RENTAL_DURATION_HOURS, RENTAL_PRICE_CENTS } from "./booking";

export const SITE_URL = "https://atlthronechairs.com";
// Matches the counties confirmed in the current availability form.
export const deliveryCounties = ["Fulton", "DeKalb", "Cobb", "Gwinnett", "Clayton", "Fayette", "Cherokee"];
export const rentalFaqs = [
  { question: "How much does a throne chair rental cost in Atlanta?", answer: `ATL Thrones charges ${priceLabel()} per chair for a ${RENTAL_DURATION_HOURS}-hour rental. Two chairs cost ${priceLabel(RENTAL_PRICE_CENTS * 2)}. Delivery, setup and pickup are included within our service area.` },
  { question: "Where do you deliver throne chairs?", answer: `We deliver to events in ${deliveryCounties.join(", ")} counties in metro Atlanta. If your venue is outside these counties, email contact@atlthronechairs.com to confirm service before booking.` },
  { question: "Which throne chair colors can I rent?", answer: "Our throne chairs are white with gold trim. You can reserve one or two chairs, subject to availability for your event date and time." },
  { question: "How long is the rental, and how do I reserve?", answer: `The standard rental lasts ${RENTAL_DURATION_HOURS} hours. Check availability, choose your event date and delivery time, then enter your delivery details and pay online to confirm your reservation. No separate deposit is required.` },
];

// Organization + Service describe verified facts without inventing a storefront
// address, phone number, reviews, opening hours or live inventory availability.
export const rentalSchema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#business`, name: "ATL Thrones", alternateName: "ATL Throne Chairs", url: SITE_URL, email: "contact@atlthronechairs.com", image: `${SITE_URL}/thrones/throne-white.jpg`, areaServed: deliveryCounties.map(name => ({ "@type": "AdministrativeArea", name: `${name} County, Georgia` })) },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: "ATL Thrones", publisher: { "@id": `${SITE_URL}/#business` } },
    { "@type": "Service", "@id": `${SITE_URL}/#rental`, name: "Throne chair rentals in Atlanta", serviceType: "White-and-gold throne chair rental", provider: { "@id": `${SITE_URL}/#business` }, areaServed: { "@type": "City", name: "Atlanta", containedInPlace: { "@type": "State", name: "Georgia" } }, description: `One or two white-and-gold throne chairs for a ${RENTAL_DURATION_HOURS}-hour rental with delivery, setup and pickup in the service area.`, offers: { "@type": "Offer", url: `${SITE_URL}/availability`, price: RENTAL_PRICE_CENTS / 100, priceCurrency: "USD", description: `Per chair for ${RENTAL_DURATION_HOURS} hours. Delivery, setup and pickup included in the service area.` } },
  ],
};
