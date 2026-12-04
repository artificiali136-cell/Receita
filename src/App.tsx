import { BookOpen, ListOrdered, ShoppingBasket, ShieldCheck, FileText } from 'lucide-react';
import { EbookCover } from './components/EbookCover';
import { HankoSeal } from './components/HankoSeal';
import { HotmartCheckoutButton, HotmartSecondaryButton } from './components/HotmartButton';

interface BenefitItem {
  title: string;
  description: string;
  icon: typeof BookOpen;
}

interface DishShowcase {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

const BENEFITS: BenefitItem[] = [
  {
    title: '60 Easy Recipes',
    description: 'Delicious dishes with simple instructions.',
    icon: BookOpen,
  },
  {
    title: 'Easy-to-Find Ingredients',
    description: 'Recipes designed for everyday cooking.',
    icon: ShoppingBasket,
  },
  {
    title: 'Step-by-Step Instructions',
    description: 'Follow each recipe without complications.',
    icon: ListOrdered,
  },
];

const DISH_GALLERY: DishShowcase[] = [
  {
    title: 'Rich Shoyu Ramen',
    subtitle: 'Comforting broths made approachable at home',
    image: '/src/assets/images/ramen_bowl_artisan_1796402736194.jpg',
    alt: 'Steaming bowl of homemade Japanese shoyu ramen with soft-boiled egg and chashu',
  },
  {
    title: 'Crispy Pan-Seared Gyoza',
    subtitle: 'Golden pleated dumplings with chili dipping sauce',
    image: '/src/assets/images/gyoza_dumplings_plate_1796402735543.jpg',
    alt: 'Golden pan-seared Japanese gyoza dumplings on a handmade ceramic plate',
  },
  {
    title: 'Glazed Teriyaki Salmon',
    subtitle: 'Balanced weeknight dinners in under 25 minutes',
    image: '/src/assets/images/teriyaki_salmon_table_1796402736190.jpg',
    alt: 'Glazed teriyaki salmon over steamed white rice with bok choy and pickled ginger',
  },
  {
    title: 'Crispy Katsu Donburi',
    subtitle: 'Savory rice bowls crafted with everyday pantry staples',
    image: '/src/assets/images/katsu_donburi_bowl_1796402736532.jpg',
    alt: 'Crispy Japanese chicken katsu donburi bowl served alongside miso soup',
  },
];

export default function App() {
  const scrollToCheckout = () => {
    const el = document.getElementById('hero-checkout');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1F1C19]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="border-b border-[#DED4C6] bg-[#FAF6F0]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#1F1C19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B2E]"
          >
            Reina Fujimoto
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C534B]"
          >
            <a
              href="#what-you-get"
              className="hover:text-[#1F1C19] transition-colors whitespace-nowrap shrink-0"
            >
              What You Get
            </a>
            <a
              href="#about-author"
              className="hover:text-[#1F1C19] transition-colors whitespace-nowrap shrink-0"
            >
              About the Author
            </a>
            <a
              href="#final-offer"
              className="hover:text-[#1F1C19] transition-colors whitespace-nowrap shrink-0"
            >
              Get the Ebook
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={scrollToCheckout}
              className="rounded bg-[#B83B2E] px-4 py-2 text-xs sm:text-sm font-semibold text-[#FAF6F0] transition-colors duration-150 hover:bg-[#9E2F23] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B2E]"
            >
              Order Now — $9
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* SECTION 1 – HERO */}
        <section className="mx-auto max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#7A7067]">
                <span>Digital PDF Ebook</span>
                <span aria-hidden="true">·</span>
                <span>60 Recipes</span>
                <span aria-hidden="true">·</span>
                <span>Instant Download</span>
              </div>

              <h1
                className="mt-4 font-display font-semibold tracking-tight text-[#1F1C19] leading-[1.06] text-balance"
                style={{ fontSize: 'clamp(2.35rem, 4.3vw, 3.85rem)' }}
              >
                Discover 60 Delicious Japanese &amp; Asian Recipes!
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#4A433C]">
                Bring the flavors of Asia into your kitchen with easy, delicious recipes anyone can prepare.
              </p>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#6A6057]">
                Created by Reina Fujimoto, sharing the flavors and inspiration of Asian home cooking.
              </p>

              {/* Dedicated Price & Hotmart Checkout Space */}
              <div
                id="hero-checkout"
                className="mt-8 rounded-lg border border-[#DED4C6] bg-[#F2EAE0] p-6 sm:p-7 max-w-lg"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#DED4C6] pb-4">
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#7A7067] uppercase">
                      Instant Digital Access
                    </p>
                    <p className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1C19] tabular-nums">
                      Only $9
                    </p>
                  </div>
                  <div className="text-right text-xs text-[#5C534B]">
                    <p className="font-semibold text-[#1F1C19]">$9 USD</p>
                    <p className="mt-0.5">Digital PDF Ebook</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-col items-start gap-3">
                  <HotmartCheckoutButton />
                  <div className="flex items-center gap-4 text-xs text-[#6A6057]">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#B83B2E]" aria-hidden="true" />
                      <span>Secure Checkout</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-[#B83B2E]" aria-hidden="true" />
                      <span>PDF Download</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center">
              <EbookCover size="hero" />
              <p className="mt-4 text-center text-xs text-[#6A6057]">
                60 Easy Japanese &amp; Asian Recipes · Digital PDF Ebook
              </p>
            </div>
          </div>
        </section>

        {/* Hairline Section Divider */}
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="h-px bg-[#DED4C6]" />
        </div>

        {/* SECTION 2 – WHAT YOU WILL GET */}
        <section
          id="what-you-get"
          className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#B83B2E] uppercase">
              What You Will Get
            </p>
            <h2
              className="mt-2.5 font-display font-semibold tracking-tight text-[#1F1C19] leading-[1.12] text-balance"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)' }}
            >
              Everything You Need to Cook Delicious Asian Food
            </h2>
          </div>

          {/* 3 Simple Benefits */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="rounded-lg border border-[#DED4C6] bg-[#F2EAE0]/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DED4C6] bg-[#FAF6F0] text-[#B83B2E]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-[#1F1C19]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#5C534B]">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Culinary Photography Showcase */}
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DISH_GALLERY.map((dish) => (
              <figure
                key={dish.title}
                className="group overflow-hidden rounded-lg border border-[#DED4C6] bg-[#F2EAE0]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8DDD0]">
                  <img
                    src={dish.image}
                    alt={dish.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-4">
                  <h4 className="font-display text-lg font-semibold text-[#1F1C19]">
                    {dish.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C534B]">
                    {dish.subtitle}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* SECTION 3 – ABOUT THE AUTHOR */}
        <section
          id="about-author"
          className="border-y border-[#DED4C6] bg-[#F2EAE0]"
        >
          <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24 text-center">
            <div className="flex justify-center">
              <HankoSeal className="h-14 w-14" />
            </div>

            <p className="mt-6 text-xs font-medium tracking-[0.18em] text-[#B83B2E] uppercase">
              About the Author
            </p>
            <h2
              className="mt-2 font-display font-semibold tracking-tight text-[#1F1C19]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              Reina Fujimoto &amp; Luiz Eduardo
            </h2>

            <blockquote className="mx-auto mt-6 max-w-2xl font-display text-xl sm:text-2xl italic leading-relaxed text-[#2D2823]">
              &ldquo;Hi! I&apos;m Reina Fujimoto. I created this ebook to make Japanese and Asian cooking easier and more accessible. My goal is to help you discover delicious flavors and enjoy preparing wonderful meals at home.&rdquo;
            </blockquote>

            <div className="mx-auto mt-8 flex items-center justify-center gap-3 text-xs font-medium tracking-[0.14em] text-[#7A7067] uppercase">
              <span className="h-px w-8 bg-[#C9BCAE]" aria-hidden="true" />
              <span>Author &amp; Home Cook</span>
              <span className="h-px w-8 bg-[#C9BCAE]" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* SECTION 4 – FINAL OFFER */}
        <section
          id="final-offer"
          className="bg-[#1F1C19] text-[#FAF6F0]"
        >
          <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
            <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="md:col-span-5 flex justify-center">
                <EbookCover size="offer" />
              </div>

              <div className="md:col-span-7 text-center md:text-left">
                <p className="text-xs font-medium tracking-[0.18em] text-[#E07A6E] uppercase">
                  60 Easy Japanese &amp; Asian Recipes
                </p>

                <h2
                  className="mt-3 font-display font-semibold tracking-tight text-[#FAF6F0] leading-[1.1] text-balance"
                  style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
                >
                  Start Your Asian Cooking Journey Today!
                </h2>

                <p className="mt-4 max-w-lg text-base sm:text-lg leading-relaxed text-[#D8CFC3] mx-auto md:mx-0">
                  Get instant access to 60 delicious Japanese and Asian recipes for just $9.
                </p>

                <div className="mt-7 flex flex-col items-center md:items-start gap-5 border-t border-[#38322C] pt-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-4xl font-semibold text-[#FAF6F0] tabular-nums">
                      $9 USD
                    </span>
                    <span className="text-sm text-[#B8AEA1]">
                      Digital PDF Ebook · Instant Download
                    </span>
                  </div>

                  <HotmartSecondaryButton />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#38322C] bg-[#171412] text-[#B8AEA1]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs sm:flex-row sm:px-8">
          <p className="font-medium text-[#FAF6F0]">
            60 Easy Japanese &amp; Asian Recipes · Reina Fujimoto
          </p>
          <p>
            Digital PDF Ebook · All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
