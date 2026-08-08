/* ------------------------------------------------------------------ */
/*  ShreemSports — site content                                        */
/* ------------------------------------------------------------------ */

const u = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const NAV_LINKS = [
  { label: "Men", href: "#categories" },
  { label: "Women", href: "#categories" },
  { label: "Footwear", href: "#trending" },
  { label: "Accessories", href: "#collections" },
  { label: "Collections", href: "#collections" },
  { label: "Sale", href: "#sale", sale: true },
];

export const MARQUEE_MESSAGES = [
  "Free shipping on orders over $75",
  "The Terra Drop 01 collection just landed — shop the new season",
  "Members get early access to drops & limited colorways",
  "Easy 30-day returns — no questions asked",
];

export const CATEGORIES = [
  {
    name: "Running",
    count: "128 styles",
    image: u("photo-1476480862126-209bfaa8edc8"),
  },
  {
    name: "Training",
    count: "96 styles",
    image: u("photo-1571019613454-1cb2f99b2d8b"),
  },
  {
    name: "Basketball",
    count: "64 styles",
    image: u("photo-1546519638-68e109498ffc"),
  },
  {
    name: "Lifestyle",
    count: "141 styles",
    image: u("photo-1515886657613-9f3515b0c78f"),
  },
  {
    name: "Accessories",
    count: "57 styles",
    image: u("photo-1523275335684-37898b6baf30"),
  },
];

export const PRODUCTS = [
  {
    id: "terra-runner-2",
    name: "Terra Runner 2",
    category: "Running",
    price: 129,
    oldPrice: 160,
    badge: "-20%",
    rating: 4.8,
    reviews: 342,
    featured: true,
    bestSeller: true,
    image: u("photo-1542291026-7eec264c27ff"),
  },
  {
    id: "strata-knit-tee",
    name: "Strata Knit Tee",
    category: "Training",
    price: 45,
    oldPrice: null,
    badge: "New",
    rating: 4.6,
    reviews: 128,
    featured: true,
    image: u("photo-1521572163474-6864f9cf17ab"),
  },
  {
    id: "flux-basketball-high",
    name: "Flux Basketball High",
    category: "Basketball",
    price: 140,
    oldPrice: 175,
    badge: null,
    rating: 4.7,
    reviews: 205,
    featured: true,
    bestSeller: true,
    image: u("photo-1600185365926-3a2ce3cdb9eb"),
  },
  {
    id: "aero-everyday-short",
    name: "Aero Everyday Short",
    category: "Training",
    price: 38,
    oldPrice: null,
    badge: null,
    rating: 4.5,
    reviews: 89,
    featured: true,
    image: u("photo-1562157873-818bc0726f68"),
  },
  {
    id: "canyon-trail",
    name: "Canyon Trail",
    category: "Running",
    price: 118,
    oldPrice: null,
    badge: "Best Seller",
    rating: 4.9,
    reviews: 511,
    featured: true,
    bestSeller: true,
    image: u("photo-1595950653106-6c9ebd614d3a"),
  },
  {
    id: "mono-track-jacket",
    name: "Mono Track Jacket",
    category: "Lifestyle",
    price: 95,
    oldPrice: 120,
    badge: null,
    rating: 4.6,
    reviews: 154,
    featured: true,
    image: u("photo-1591047139829-d91aecb6caea"),
  },
  {
    id: "rally-court-low",
    name: "Rally Court Low",
    category: "Lifestyle",
    price: 105,
    oldPrice: null,
    badge: "Best Seller",
    rating: 4.7,
    reviews: 276,
    featured: true,
    bestSeller: true,
    image: u("photo-1560769629-975ec94e6a86"),
  },
  {
    id: "zone-pace-runner",
    name: "Zone Pace Runner",
    category: "Running",
    price: 148,
    oldPrice: 185,
    badge: "-20%",
    rating: 4.8,
    reviews: 98,
    featured: true,
    image: u("photo-1608231387042-66d1773070a5"),
  },
  {
    id: "court-classic-low",
    name: "Court Classic Low",
    category: "Lifestyle",
    price: 98,
    oldPrice: null,
    badge: null,
    rating: 4.5,
    reviews: 187,
    featured: false,
    bestSeller: true,
    image: u("photo-1552346154-21d32810aba3"),
  },
  {
    id: "weekend-runner-og",
    name: "Weekend Runner OG",
    category: "Running",
    price: 112,
    oldPrice: null,
    badge: null,
    rating: 4.6,
    reviews: 233,
    featured: false,
    bestSeller: true,
    image: u("photo-1525966222134-fcfa99b8ae77"),
  },
  {
    id: "flex-trainer-5",
    name: "Flex Trainer 5",
    category: "Training",
    price: 122,
    oldPrice: null,
    badge: "New",
    rating: 4.7,
    reviews: 64,
    featured: false,
    bestSeller: true,
    image: u("photo-1543508282-6319a3e2621f"),
  },
  {
    id: "sunrise-sprint-tee",
    name: "Sunrise Sprint Tee",
    category: "Lifestyle",
    price: 42,
    oldPrice: null,
    badge: null,
    rating: 4.4,
    reviews: 41,
    featured: false,
    image: u("photo-1469334031218-e382a71b716b"),
  },
];

export const FEATURED_PRODUCTS = PRODUCTS.filter((p) => p.featured);
export const BEST_SELLERS = PRODUCTS.filter((p) => p.bestSeller);

export const VALUE_PROPS = [
  {
    title: "Free Shipping $75+",
    copy: "On every order over seventy-five bucks, anywhere.",
    icon: "truck",
  },
  {
    title: "Easy 30-Day Returns",
    copy: "Try it in motion. Not right? Send it back, free.",
    icon: "rotate",
  },
  {
    title: "Sustainably Sourced",
    copy: "Recycled fibers and earth-first materials, by design.",
    icon: "leaf",
  },
  {
    title: "Authenticity Guaranteed",
    copy: "Every pair verified. Direct from Shreem, always.",
    icon: "shield",
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "The Terra Runner 2 is the first shoe that keeps up with my morning miles without wearing me down. I've retired three pairs of 'premium' brands for these.",
    name: "Anika Sharma",
    detail: "Marathon runner · Bengaluru",
  },
  {
    quote:
      "Finally a brand that treats performance and the planet like the same mission. The knit quality is unreal for the price — my whole gym crew switched.",
    name: "Marcus Reed",
    detail: "CrossFit coach · Austin, TX",
  },
  {
    quote:
      "Ordered on a Tuesday, ran a 10K in them on Thursday. Fit, bounce, breathability — everything. This is what premium sportswear should feel like.",
    name: "Dana Ortiz",
    detail: "Trail runner · Boulder, CO",
  },
];

export const LOOKBOOK = [
  {
    image: u("photo-1519861531473-9200262188bf", 1100),
    alt: "Runner pushing pace on a sunlit track",
    label: "The Long Run Edit",
    span: "col-span-2 row-span-2",
  },
  {
    image: u("photo-1534438327276-14e5300c3a48", 700),
    alt: "Athlete training in a dark studio",
    label: "Strength Series",
    span: "row-span-2",
  },
  {
    image: u("photo-1526506118085-60ce8714f8c5", 900),
    alt: "Barbell training session",
    label: "Lift Heavy",
    span: "col-span-2",
  },
  {
    image: u("photo-1517836357463-d25dfeac3438", 700),
    alt: "Dumbbells lined up in the gym",
    label: "Home Gym",
    span: "",
  },
];
