export const site = {
  brand: "SOULTANA",
  brandLong: "SOULTANA Gerüstbau GmbH",
  legalName: "SOULTANA GmbH",
  tagline: "Gerüstbau & Dachdeckerei — Meisterbetrieb aus Wiesbaden",
  shortDescription:
    "Über 30 Jahre Handwerk im Rhein-Main-Gebiet. Gerüstbau, Dachdeckerei, Wärmedämmung und Bauklempnerei aus einer Hand.",

  address: {
    street: "Wiesbadener Landstraße 88",
    zip: "65203",
    city: "Wiesbaden",
    country: "Deutschland",
  },

  contact: {
    phone: "0611 608950",
    phoneDisplay: "0611 / 60 89 50",
    phoneHref: "tel:+4961160895",
    fax: "0611 / 69 24 76",
    email: "mail@soultana.com",
    emailHref: "mailto:mail@soultana.com",
    whatsapp: "+4961160895",
    whatsappHref: "https://wa.me/4961160895",
  },

  hours: [
    { day: "Montag – Freitag", time: "08:00 – 17:00 Uhr" },
    { day: "Samstag & Sonntag", time: "Geschlossen" },
  ],

  legal: {
    geschaeftsfuehrer: "M.E. Yassin Soultana",
    amtsgericht: "Amtsgericht Wiesbaden",
    hrb: "HRB 30137",
    ustId: "DE 043 24360809",
  },

  social: {
    // Bei Bedarf später ergänzen
  },

  serviceArea: [
    "Wiesbaden",
    "Mainz",
    "Frankfurt",
    "Rüsselsheim",
    "Hofheim",
    "Bad Homburg",
    "Taunus & Rheingau",
  ],
} as const;
