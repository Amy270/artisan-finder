const db = require("./db");

const artisans = [
  {
    name: "Emeka Obi",
    trade: "Electrician",
    location: "Wuse, Abuja",
    bio: "Rewiring, inverter installation and fault diagnosis for homes and shops. NECA-registered.",
    years_experience: 9,
    rating: 4.8,
    review_count: 62,
    verified: 1,
    price_range: "₦5,000 - ₦25,000",
    phone: "080-1234-5601",
  },
  {
    name: "Blessing Adeyemi",
    trade: "Tailor",
    location: "Garki, Abuja",
    bio: "Custom Ankara and corporate wear. Turnaround in 3-5 days, alterations same day.",
    years_experience: 12,
    rating: 4.9,
    review_count: 140,
    verified: 1,
    price_range: "₦3,000 - ₦40,000",
    phone: "080-1234-5602",
  },
  {
    name: "Ibrahim Sule",
    trade: "Plumber",
    location: "Kubwa, Abuja",
    bio: "Pipe fitting, tank installation, leak repairs. Available for emergency call-outs.",
    years_experience: 7,
    rating: 4.6,
    review_count: 38,
    verified: 1,
    price_range: "₦4,000 - ₦30,000",
    phone: "080-1234-5603",
  },
  {
    name: "Chidinma Eze",
    trade: "Carpenter",
    location: "Lugbe, Abuja",
    bio: "Custom furniture, wardrobes and kitchen cabinets. Free on-site measurement.",
    years_experience: 15,
    rating: 4.7,
    review_count: 91,
    verified: 1,
    price_range: "₦10,000 - ₦150,000",
    phone: "080-1234-5604",
  },
  {
    name: "Musa Danladi",
    trade: "Mechanic",
    location: "Nyanya, Abuja",
    bio: "Engine diagnostics, brake and suspension repair for saloon cars and SUVs.",
    years_experience: 11,
    rating: 4.5,
    review_count: 54,
    verified: 0,
    price_range: "₦5,000 - ₦60,000",
    phone: "080-1234-5605",
  },
  {
    name: "Grace Okonkwo",
    trade: "Painter",
    location: "Maitama, Abuja",
    bio: "Interior and exterior painting, textured finishes and waterproofing.",
    years_experience: 6,
    rating: 4.4,
    review_count: 27,
    verified: 0,
    price_range: "₦15,000 - ₦120,000",
    phone: "080-1234-5606",
  },
  {
    name: "Tunde Bakare",
    trade: "Welder",
    location: "Jikwoyi, Abuja",
    bio: "Gates, burglary-proof windows and metal staircases. Custom designs on request.",
    years_experience: 10,
    rating: 4.7,
    review_count: 45,
    verified: 1,
    price_range: "₦8,000 - ₦90,000",
    phone: "080-1234-5607",
  },
  {
    name: "Ngozi Umeh",
    trade: "Hairdresser",
    location: "Gwarinpa, Abuja",
    bio: "Braiding, weaving and natural hair care. Home service available.",
    years_experience: 8,
    rating: 4.9,
    review_count: 103,
    verified: 1,
    price_range: "₦2,000 - ₦20,000",
    phone: "080-1234-5608",
  },
  {
    name: "Sunday Okafor",
    trade: "AC Technician",
    location: "Life Camp, Abuja",
    bio: "AC installation, gassing and servicing for split and standing units.",
    years_experience: 5,
    rating: 4.3,
    review_count: 19,
    verified: 0,
    price_range: "₦6,000 - ₦45,000",
    phone: "080-1234-5609",
  },
  {
    name: "Amaka Nwosu",
    trade: "Electrician",
    location: "Asokoro, Abuja",
    bio: "Solar and inverter setup specialist. Free load assessment on first visit.",
    years_experience: 13,
    rating: 4.8,
    review_count: 77,
    verified: 1,
    price_range: "₦10,000 - ₦80,000",
    phone: "080-1234-5610",
  },
];

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase();
}

const insert = db.prepare(`
  INSERT INTO artisans
  (name, trade, location, bio, years_experience, rating, review_count, verified, price_range, phone, initials)
  VALUES (@name, @trade, @location, @bio, @years_experience, @rating, @review_count, @verified, @price_range, @phone, @initials)
`);

const clear = db.prepare("DELETE FROM artisans");
const clearBookings = db.prepare("DELETE FROM bookings");

const seed = db.transaction(() => {
  clearBookings.run();
  clear.run();
  for (const a of artisans) {
    insert.run({ ...a, initials: initials(a.name) });
  }
});

function seedIfEmpty() {
  const { c } = db.prepare("SELECT count(*) as c FROM artisans").get();
  if (c === 0) {
    seed();
    console.log(`Seeded ${artisans.length} artisans.`);
  }
}

// Run unconditionally when executed directly: `npm run seed`
if (require.main === module) {
  seed();
  console.log(`Seeded ${artisans.length} artisans.`);
}

module.exports = { seedIfEmpty };
