# Khaddo Kuthi — Project Plan

তারিখ: ২৫ ডিসেম্বর ২০২৬ · অবস্থা: **draft, approval বাকি**

## ১. Design analysis

Source: `khaddo kuthi/Khaddo_Kuthi_Source/index.html` (colour, layout আর text এখান থেকে)।

### Look
- সবুজ + cream theme, বড় rounded corner, হালকা shadow, পাতার decoration।
- Token: green `#205e13`, deep `#123c19`, lime `#8bc43b`, text `#172b1b`, muted `#5b6658`, cream `#f8f9f0`, line `#e2e6d6`, radius `22px`।
- Breakpoint: 1100px, 900px, 600px, 360px।

### Home page → component

| ক্রম | Section | Component | মূল behaviour |
| --- | --- | --- | --- |
| 1 | Header | `Header`, `MobileMenu` | top bar, pill nav (Home, Our Products), logo মাঝে, phone, search |
| 2 | Hero | `Hero` | ২টা CTA, mobile-এ text উপরে ও ছবি নিচে |
| 3 | Trust bar | `TrustBar` | desktop ৪ column, mobile ২ column |
| 4 | About | `About` | ছবি + text + ৩টা feature card |
| 5 | Category | `CategoryGrid` | ৩টা card, Shop page-এ link |
| 6 | Impact | `ImpactGrid` | ৪টা card |
| 7 | Popular Products | `ProductCarousel`, `ProductCard` | category chip, arrow, dots, swipe |
| 8 | CTA | `CtaBanner` | field background |
| 9 | Testimonials | `Testimonials` | ৩টা card |
| 10 | FAQ | `Faq` | একবারে একটা খোলা |
| 11 | Footer | `Footer` | link, category, newsletter |

### Demo থেকে যা বদলাবে
- **Font:** Arial বাদ, Geist Sans (title) + Inter (body)। বাংলা product name-এর জন্য Hind Siliguri (প্রস্তাবিত), কারণ প্রথম দুটোতে বাংলা অক্ষর নেই।
- **Product card:** star rating আর গোল cart icon বাদ, bismillahagro-র মতো "Add to bag"।
- **Cart:** মাঝখানের popup বাদ, ডান দিকের drawer।
- **Search:** popup থেকে search করলে Shop page-এর সাথে মিলবে।
- **Image:** `next/image`, hero আগে load হবে, বাকিগুলো lazy।

### Zip বনাম mockup PNG
`Khaddo Kuthi Natural Foods Homepage.png`-এ কিছু আলাদা text আছে: "100% Natural", "Chemical-Free", "Fast Delivery", customer-এর ছবি, আর নমুনা phone/email। প্রমাণ ছাড়া এই দাবি বা নমুনা contact live site-এ দেওয়া ঠিক হবে না। তাই text zip থেকে নেওয়া হবে।

## ২. Page ও route

| Route | কী থাকবে |
| --- | --- |
| `/` | উপরের ১১টা section |
| `/products?cat=&price=&avail=&q=&sort=` | breadcrumb, category filter, search, popular chip, product grid, Load More |
| `/product/[slug]` | ছবি, size, price, quantity, Add to bag, Buy now, description, storage, delivery ও return, related product |
| `/checkout` | নাম, phone, ঠিকানা, জেলা, Cash on Delivery |

Mobile-এ bottom nav (Home, Menu, Cart, Search, Account) আর floating WhatsApp/phone button।

## ৩. Code structure

```
khaddo-kuthi/
  src/app/          route-গুলো
  src/components/   layout/ home/ product/ cart/ ui/
  src/lib/api/      data আনার function (এখন mock, পরে backend)
  src/lib/mock/     mock product ও category
  src/types/        API contract-এর TypeScript type
  public/images/    সব ছবি (পরে সহজে বদলানো যাবে)
```

- Cart থাকবে browser-এর `localStorage`-এ।
- Component সরাসরি mock data পড়বে না, `src/lib/api/` দিয়ে পড়বে। Backend এলে শুধু ওই folder বদলাবে।

## ৪. API contract (draft, colleague-এর সাথে মিলাতে হবে)

```ts
type Category = { slug: string; name: string; image: string };

type Product = {
  id: number;            // বড় id মানে নতুন product
  slug: string;
  name: string;          // বাংলা, যেমন হলুদের গুঁড়ো
  size: string;          // যেমন 500 g
  nameEn: string;        // শুধু search-এর জন্য
  category: string;      // Category.slug
  price: number;         // টাকা
  oldPrice?: number;     // "% off" frontend হিসাব করে
  grams: number;         // delivery charge-এর জন্য
  image: string;
  availability: "in-stock" | "pre-order" | "out-of-stock";
  bestseller?: boolean;
};

// GET /products/{slug} এগুলো বাড়তি দেবে
type ProductDetails = Product & { description: string; storage: string };

type Order = {
  name: string; phone: string; address: string; district: string; note?: string;
  items: { slug: string; qty: number }[];   // দাম backend হিসাব করবে
};
```

- প্রতিটা size আলাদা product। একই জিনিসের size-গুলোর `name` এক।
- Product কম (২৮টা), তাই `GET /products` একবারে সব দেবে, জনপ্রিয়গুলো আগে। Filter, search আর sort frontend করে। Product অনেক বাড়লে এটা backend-এ নেওয়া হবে।

| Endpoint | কাজ |
| --- | --- |
| `GET /categories` | category list |
| `GET /products` | সব product |
| `GET /products/{slug}` | একটা product |
| `POST /orders` | order জমা, উত্তরে `{ id }` |

## ৫. Phase plan

প্রতিটা phase আলাদা branch-এ। তুমি approve করলে `main`-এ merge, তারপর পরেরটা।

| Phase | Branch | কাজ | শেষ ধরা হবে যখন |
| --- | --- | --- | --- |
| 1. Setup | `phase-1-setup` | Next.js, Tailwind, shadcn, token, font, Header, Footer, Mobile nav, type, mock data | `npm run build` pass, header/footer mobile ও desktop-এ ঠিক |
| 2. Home | `phase-2-home` | ১১টা section | 1440px আর 390px-এ design-এর সাথে মেলে |
| 3. Shop | `phase-3-shop` | filter, search, URL sync | link share করলে একই filter খোলে |
| 4. Product | `phase-4-product` | product page, related product | প্রতিটা mock product-এর page খোলে |
| 5. Cart | `phase-5-cart` | stepper, floating tab, drawer, checkout | refresh করলেও cart থাকে, total ঠিক |
| 6. Polish | `phase-6-polish` | speed, SEO, accessibility, handoff doc | Lighthouse mobile score ৯০+ (লক্ষ্য) |

## ৬. তোমার সিদ্ধান্ত বাকি

**ঠিক হয়েছে:**
- Checkout page হবে (Cash on Delivery)।
- Category ৭টা: Rice & Atta, Oil, Honey, Ghee, Lentils, Spices, Jaggery (গুড়)।
- Site English-এ, product name বাংলায়, weight English-এ bracket-এর মধ্যে, যেমন খাঁটি ঘি (500 g)। বাং/EN toggle নেই।
- Delivery charge আপাতত নমুনা দামে (`src/lib/delivery.ts`), free delivery বন্ধ।
- Phone ও WhatsApp: `src/lib/site.ts`।
- Home-এর ক্রম: Banner, Shop by Category, Best Selling, Popular Products (category অনুযায়ী row), FAQ।

**বাকি:**

| প্রশ্ন | আমার পরামর্শ |
| --- | --- |
| Account button? | আপাতত "Coming soon" |
| Nav-এর "Our Products" কোথায় যাবে? | Shop page |
| Delivery charge কত? | তোমার জানাতে হবে (ঢাকার ভেতরে/বাইরে) |

## ৭. Live করার আগে

- Reference site থেকে নেওয়া ছবি বদলে নিজের product photo।
- নমুনা testimonial সরিয়ে আসল review, না থাকলে section বন্ধ।
- আসল delivery charge (`src/lib/delivery.ts`)।
- Backend যুক্ত করে `src/lib/api/orders.ts`-এ `ORDERS_ARE_LIVE` চালু করা। তার আগে order জমা হয় না।
- Social link, FAQ-এর উত্তর আর policy page।
