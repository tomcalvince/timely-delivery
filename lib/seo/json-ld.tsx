import { CONTACT_EMAIL, CONTACT_HOURS, FAQ } from "@/lib/content";

const base = "https://timelydelivery.africa";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Timely Delivery & Fulfilment",
    url: base,
    email: CONTACT_EMAIL,
    logo: `${base}/img/logo.light.jpeg`,
    areaServed: ["Kenya", "Uganda"],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function LocalBusinessJsonLd() {
  const locations = [
    {
      "@type": "LocalBusiness",
      name: "Timely Delivery & Fulfilment — Kenya",
      address: {
        "@type": "PostalAddress",
        streetAddress: "CBD Green Court Building, opposite Odeon Cinema",
        addressCountry: "KE",
      },
      telephone: "+254742796052",
      email: CONTACT_EMAIL,
      openingHours: CONTACT_HOURS,
    },
    {
      "@type": "LocalBusiness",
      name: "Timely Delivery & Fulfilment — Uganda",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Along Bombo Road, Kampala City",
        addressCountry: "UG",
      },
      telephone: "+256759824262",
      email: CONTACT_EMAIL,
      openingHours: CONTACT_HOURS,
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(locations) }}
    />
  );
}

export function FaqPageJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}