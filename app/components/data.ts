// Verified recon facts for Hundred (City of Orange, NJ). Do not invent.
export const BIZ = {
  name: "Hundred",
  category: "Health & wellness shop",
  address: "50 S Center St, Suite 3, City of Orange, NJ 07050",
  addressShort: "50 S Center St, Suite 3",
  cityLine: "City of Orange, NJ 07050",
  phone: "(347) 949-0230",
  phoneHref: "tel:+13479490230",
  rating: 4.3,
  reviews: 41,
  // Recon hours: Mon–Fri open 24 hours, Sat & Sun closed.
  hours: [
    { d: "Monday", h: "Open 24 hours" },
    { d: "Tuesday", h: "Open 24 hours" },
    { d: "Wednesday", h: "Open 24 hours" },
    { d: "Thursday", h: "Open 24 hours" },
    { d: "Friday", h: "Open 24 hours" },
    { d: "Saturday", h: "Closed" },
    { d: "Sunday", h: "Closed" },
  ],
  mapsQuery: "Hundred, 50 S Center St, City of Orange, NJ 07050",
};

// Pexels image IDs (verified resolving + visually confirmed on-brand,
// page 7-9 depth, no same-city collision). Helper builds the CDN URL.
export const px = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  hero: 3735149,      // herbal apothecary soaps on a shelf
  story: 3735155,     // shopping a health-food counter with a basket
  botanicals: 7615463,// ginger + herbs on marble
  nourish: 3850838,   // healthy bowls
  apothecary: 4099355,// candles + apothecary oils + lavender
  smoothie: 8329586,  // green smoothie + plant
  goods: 3737576,     // natural brushes + eucalyptus + mesh bag
  water: 4021983,     // infused lemon-mint water, sunlit
  body: 5938567,      // body / skin care
  produce: 5946083,   // fresh produce
};
