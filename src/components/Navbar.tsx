
import { useEffect, useState } from "react";
import {
  Menu,
  X,
  ShoppingCart,
  Phone,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  BatteryCharging,
  Zap,
  Sun,
  Settings,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";

import { navLinks, site } from "@/lib/site";
import { useRouter } from "@/lib/router";
import { useCart } from "@/lib/cart";

// ============================================
// CONTACT CONFIGURATION
// ============================================

const WHATSAPP_NUMBER = "919701803035";

const WHATSAPP_MESSAGE =
  "Hello Susheen Techno Power Systems, I would like to know more about your products and services.";

// ============================================
// TYPES
// ============================================

type ProductCategory =
  | "onlineUPS"
  | "lento"
  | "solarPCU"
  | "batteries"
  | "solar"
  | "stabilizer";

// ============================================
// NUMAX ONLINE UPS PRODUCTS
// ============================================

const onlineUPS = [
  {
    label: "DOU Series (RT)LI (1kVA-3kVA)",
    url: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)LI%20(1kVA-3kVA)/69aa7e3645a6df5f838829ba",
  },
  {
    label: "DOU Series (1kVA-10KVA) (1:1)",
    url: "https://www.numaxups.co.in/products/DOU%20Series%20(1kVA-10KVA)(1%3A1)/67d55a54b7cc770b8b9b1116",
  },
  {
    label: "DOU Series RT G4 (1kVA-3kVA)",
    url: "https://www.numaxups.co.in/products/DOU%20Series%20RT%20G4(1kVA-3kVA)/67e299aa5271ffb5062d4b45",
  },
  {
    label: "DOU Series (RT) G4 (5kVA-10kVA)",
    url: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)%20G4%20(5%20kVA~10%20KVA)/67e3b3c9fb768865acc2dc45",
  },
  {
    label: "DOU Series G3 (1kVA-3kVA)",
    url: "https://www.numaxups.co.in/products/DOU%20Series%20G3%20(1kva%20-3kva)/69b9290ce2b2e51a0a377dd3",
  },
  {
    label: "Online UPS NX900RT G4 (10-20kVA) (3:1/1:1)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20NX900RT%20G4(10-20kVA%20)(3%3A1%2F1%3A1)/67e3d00accaaa5e281341c15",
  },
  {
    label: "Online UPS 990 G5 RT (10kVA-60kVA) (3:3)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20990%20G5%20RT(10kVA-60kVA)(3%3A3)/67e4fce5a37d836f3cb5c5f0",
  },
  {
    label: "Online UPS Nx800 (10kVA-30kVA) (3:1)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20Nx800%20(10kVA-30kVA)(3%3A1)/67d7caab074542eec10787f4",
  },
  {
    label: "Online UPS Nx890 A (10kVA-120kVA) (3:3)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20A(10kVA-120kVA)(3%3A3)/67d7e94be01be48a01cedc94",
  },
  {
    label: "Online UPS Nx890 B (80kVA-600kVA) (3:3)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20B(80kVA-600kVA)(3%3A3)/67d7d7d59a7e9062c1bcaac6",
  },
  {
    label: "Online UPS Nx900 G5 (10kVA-20kVA)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20Nx900%20G5(10%20kVA-20%20kVA)(3%3A1%2F1%3A1)%20/67e126a3ee56d2ad7164b75a",
  },
  {
    label: "Online UPS Nx990 G5 (10kVA-60kVA)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20Nx990%20G5(10kVA-60kVA)(3%3A3%2F3%3A1)%20/67e136c2caca99dcb219dfca",
  },
  {
    label: "Online UPS Nx990 G4 (40kVA-200kVA)",
    url: "https://www.numaxups.co.in/products/Online%20UPS%20%20Nx990%20G4(40kVA-200%20kVA)(3%3A3)/67e25a7c3b3a83b8f4753b1a",
  },
];

// ============================================
// UTL ONLINE SOLAR PCU
// ============================================

const solarPCU = [
  {
    label: "Alfa Online Solar PCU",
    url: "/products/alfa-online-solar-pcu",
  },
  {
    label: "Mars Online Solar PCU",
    url: "/products/mars-online-solar-pcu",
    variations: ["5", "8", "10", "15", "20"],
  },
  {
    label: "Star Online Solar PCU",
    url: "/products/star-online-solar-pcu",
    variations: ["30", "40", "50", "60", "80", "100", "120"],
  },
];

// ============================================
// BATTERY PRODUCTS
// ============================================

const batteries = [
  {
    label: "HBL – VRLA 12V",
    url: "/products/hbl-vrla-12v",
  },
  {
    label: "EXIDE – Powersafe Plus VRLA 12V",
    url: "/products/exide-powersafe-plus",
  },
  {
    label: "AMARON QUANTA – VRLA 12V",
    url: "/products/amaron-quanta",
  },
];

// ============================================
// LENTO PRODUCTS
// ============================================

const lentoProducts = [
  {
    label: "Lento Zector Series (1 kVA - 3 kVA)",
    url: "/products/lento-zector-1-3kva",
  },
  {
    label: "Rector Series (10 kVA - 120 kVA)",
    url: "/products/lento-rector-10-120kva",
  },
  {
    label: "Lento Zector Series (6 kVA - 10 kVA)",
    url: "/products/lento-zector-6-10kva",
  },
];

// ============================================
// CATEGORY CONFIGURATION
// ============================================

const categoryItems: {
  id: ProductCategory;
  label: string;
  icon: typeof Zap;
}[] = [
  { id: "onlineUPS", label: "1.1 Numax Online UPS", icon: Zap },
  { id: "lento", label: "1.2 Lento UPS", icon: Zap },
  { id: "solarPCU", label: "1.3 UTL Online Solar PCU", icon: Sun },
  { id: "batteries", label: "2. Batteries", icon: BatteryCharging },
  { id: "solar", label: "3. Solar", icon: Sun },
  { id: "stabilizer", label: "4. Stabilizer", icon: ShieldCheck },
];

// ============================================
// NAVBAR COMPONENT
// ============================================

export function Navbar() {
  const { path, navigate } = useRouter();
  const { totalQuantity, setOpen } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSolarOpen, setMobileSolarOpen] = useState<string | null>(null);

  const [activeProductCategory, setActiveProductCategory] =
    useState<ProductCategory>("onlineUPS");

  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);

  // ============================================
  // SCROLL EFFECT
  // ============================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ============================================
  // NAVIGATION HELPERS
  // ============================================

  const go = (to: string) => {
    navigate(to);

    setMenuOpen(false);
    setMobileProductsOpen(false);
    setMobileSolarOpen(null);
    setDesktopProductsOpen(false);
  };

  const isActive = (linkPath: string) =>
    path.split("?")[0] === linkPath;

  const cleanPath = path.split("?")[0];

  const isBatteryActive = batteries.some(
    (battery) => cleanPath === battery.url
  );

  const isProductPage = cleanPath.startsWith("/products");

  const selectCategory = (category: ProductCategory) => {
    setActiveProductCategory(category);
  };

  // ============================================
  // DESKTOP CATEGORY SIDEBAR BUTTON
  // ============================================

  const CategoryButton = ({
    category,
    label,
    icon: Icon,
  }: {
    category: ProductCategory;
    label: string;
    icon: typeof Zap;
  }) => {
    const active = activeProductCategory === category;

    return (
      <button
        type="button"
        onClick={() => selectCategory(category)}
        className={`group flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-left transition-all duration-200 ${
          active
            ? "bg-[#B88A3B] text-white shadow-lg"
            : "text-white/80 hover:bg-white/10 hover:text-[#E8D5A3]"
        }`}
      >
        <span className="flex min-w-0 items-center gap-3">
          <Icon className="h-5 w-5 shrink-0" />
          <span className="text-sm font-bold">{label}</span>
        </span>

        <ChevronRight
          className={`h-4 w-4 shrink-0 transition-transform ${
            active ? "translate-x-1" : "group-hover:translate-x-1"
          }`}
        />
      </button>
    );
  };

  // ============================================
  // HEADER
  // ============================================

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 shadow-[0_8px_30px_rgba(16,29,50,0.12)] backdrop-blur-xl"
          : "bg-white shadow-[0_3px_15px_rgba(16,29,50,0.05)]"
      }`}
    >
      {/* TOP CONTACT BAR */}

      <div className="hidden bg-[#101D32] text-[#F7F5F0] md:block">
        <div className="mx-auto flex h-10 max-w-[1440px] items-center justify-between gap-5 px-6 text-xs tracking-wide lg:px-10">
          <div className="flex min-w-0 items-center gap-4">
            <a
              href={`tel:${site.Mobile1}`}
              className="flex shrink-0 items-center gap-2 font-semibold text-[#E8D5A3] transition-colors hover:text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              {site.Mobile1}
            </a>

            <span className="text-white/25">|</span>

            <a
              href={`tel:${site.Mobile2}`}
              className="text-white/75 transition-colors hover:text-[#E8D5A3]"
            >
              {site.Mobile2}
            </a>
          </div>

          <div className="flex min-w-0 items-center gap-3 text-white/75">
            {site.emails.map((email, index) => (
              <span key={email} className="flex items-center gap-3">
                {index > 0 && (
                  <span className="text-white/25">|</span>
                )}

                <a
                  href={`mailto:${email}`}
                  className="transition-colors hover:text-[#E8D5A3]"
                >
                  {email}
                </a>
              </span>
            ))}

            <span className="text-white/25">|</span>

            <span className="font-medium text-[#E8D5A3]">
              {site.website}
            </span>
          </div>
        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-3 px-3 sm:h-[82px] sm:px-6 lg:h-[88px] lg:gap-5 lg:px-10">

        {/* LOGO */}

        <button
          type="button"
          onClick={() => go("/")}
          className="group flex min-w-0 shrink items-center gap-2 text-left sm:gap-3 lg:gap-4"
          aria-label="Go to homepage"
        >
          <span className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white transition-transform duration-300 group-hover:scale-105 sm:h-[64px] sm:w-[64px] lg:h-[72px] lg:w-[72px]">
            <img
              src="/stps-logo.png"
              alt="Susheen Techno Power Systems Logo"
              className="h-[118%] w-[118%] max-w-none rounded-full object-cover"
            />
          </span>

          <span className="flex min-w-0 flex-col items-start justify-center leading-none">
            <span className="whitespace-nowrap text-[15px] font-black tracking-tight text-[#D90000] drop-shadow-[0_1px_1px_rgba(217,0,0,0.12)] sm:text-[20px] lg:text-[25px]">
              Susheen Techno
            </span>

            <span className="mt-1.5 whitespace-nowrap text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B00000] sm:text-[12px] sm:tracking-[0.22em] lg:text-[13px]">
              Power Systems
            </span>

            <span className="mt-2 hidden text-[9px] font-bold uppercase tracking-[0.15em] text-[#101D32]/75 sm:block lg:text-[10px]">
              House of Power Devices
            </span>
          </span>
        </button>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navLinks.map((link) => {
            if (link.label.toLowerCase() === "products") {
              return (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => setDesktopProductsOpen(true)}
                  onMouseLeave={() => setDesktopProductsOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => go("/products")}
                    onFocus={() => setDesktopProductsOpen(true)}
                    className={`flex items-center gap-1 px-3 py-4 text-sm font-bold tracking-wide transition-colors xl:px-4 ${
                      isProductPage || isBatteryActive
                        ? "text-[#B88A3B]"
                        : "text-[#192B46] hover:text-[#B88A3B]"
                    }`}
                    aria-expanded={desktopProductsOpen}
                  >
                    {link.label}

                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ${
                        desktopProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* DESKTOP MEGA MENU */}

                  <div
                    className={`absolute left-1/2 top-full z-50 w-[min(1080px,calc(100vw-32px))] -translate-x-1/2 pt-3 transition-all duration-200 ${
                      desktopProductsOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible -translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-[#B88A3B]/25 bg-white shadow-[0_20px_60px_rgba(16,29,50,0.18)]">
                      <div className="flex max-h-[min(680px,75vh)] min-h-[440px]">

                        {/* LEFT CATEGORY SIDEBAR */}

                        <div className="w-[245px] shrink-0 overflow-y-auto bg-[#101D32] p-4 xl:p-5">
                          <h3 className="mb-5 px-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#E8D5A3]">
                            Product Categories
                          </h3>

                          <div className="space-y-2">
                            <div className="mb-3">
                              <div className="mb-2 flex items-center gap-3 px-4 py-3 text-[#E8D5A3]">
                                <Zap className="h-5 w-5 shrink-0" />
                                <span className="text-sm font-extrabold">
                                  1. UPS
                                </span>
                              </div>

                              <div className="space-y-1 border-l border-white/20 pl-2">
                                {categoryItems
                                  .filter((item) =>
                                    ["onlineUPS", "lento", "solarPCU"].includes(
                                      item.id
                                    )
                                  )
                                  .map((item) => (
                                    <CategoryButton
                                      key={item.id}
                                      category={item.id}
                                      label={item.label}
                                      icon={item.icon}
                                    />
                                  ))}
                              </div>
                            </div>

                            {categoryItems
                              .filter((item) =>
                                ["batteries", "solar", "stabilizer"].includes(
                                  item.id
                                )
                              )
                              .map((item) => (
                                <CategoryButton
                                  key={item.id}
                                  category={item.id}
                                  label={item.label}
                                  icon={item.icon}
                                />
                              ))}
                          </div>

                          <div className="mt-8 border-t border-white/10 px-3 pt-5">
                            <p className="text-[11px] font-bold tracking-wider text-[#E8D5A3]">
                              SUSHEEN TECHNO
                            </p>
                            <p className="mt-1 text-[10px] text-white/50">
                              House of Power Devices
                            </p>
                          </div>
                        </div>

                        {/* RIGHT CONTENT AREA */}

                        <div className="min-w-0 flex-1 overflow-y-auto p-5 xl:p-7">

                          {/* ONLINE UPS */}

                          {activeProductCategory === "onlineUPS" && (
                            <div>
                              <div className="mb-5 flex items-center justify-between border-b border-[#B88A3B]/30 pb-4">
                                <div>
                                  <h3 className="text-lg font-extrabold text-[#101D32]">
                                    Numax Online UPS
                                  </h3>
                                  <p className="mt-1 text-xs text-gray-500">
                                    Reliable Power Protection Solutions
                                  </p>
                                </div>
                                <Zap className="h-8 w-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-2 gap-x-3 gap-y-2 xl:gap-x-5">
                                {onlineUPS.map((product) => (
                                  <a
                                    key={product.url}
                                    href={product.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-2 rounded-lg p-3 text-xs font-semibold leading-relaxed text-[#192B46] transition-all hover:bg-[#101D32]/[0.05] hover:text-[#B88A3B]"
                                  >
                                    <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#B88A3B]" />
                                    <span>{product.label}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* LENTO UPS */}

                          {activeProductCategory === "lento" && (
                            <div>
                              <div className="mb-5 flex items-center justify-between border-b border-[#B88A3B]/30 pb-4">
                                <div>
                                  <h3 className="text-lg font-extrabold text-[#101D32]">
                                    Lento Online UPS
                                  </h3>
                                  <p className="mt-1 text-xs text-gray-500">
                                    Lento Power Backup Solutions
                                  </p>
                                </div>
                                <Zap className="h-8 w-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-1 gap-3">
                                {lentoProducts.map((product) => (
                                  <button
                                    type="button"
                                    key={product.url}
                                    onClick={() => go(product.url)}
                                    className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/60 hover:bg-[#101D32]/[0.04]"
                                  >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3]">
                                      <Zap className="h-5 w-5" />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                      <span className="block text-sm font-extrabold text-[#192B46] transition-colors group-hover:text-[#B88A3B]">
                                        {product.label}
                                      </span>
                                      <span className="mt-1 block text-[11px] text-gray-500">
                                        View Product Details
                                      </span>
                                    </span>

                                    <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* UTL SOLAR PCU */}

                          {activeProductCategory === "solarPCU" && (
                            <div>
                              <div className="mb-5 flex items-center justify-between border-b border-[#B88A3B]/30 pb-4">
                                <div>
                                  <h3 className="text-lg font-extrabold text-[#101D32]">
                                    UTL Online Solar PCU
                                  </h3>
                                  <p className="mt-1 text-xs text-gray-500">
                                    Advanced Solar Power Conditioning Units
                                  </p>
                                </div>
                                <Sun className="h-8 w-8 text-[#B88A3B]" />
                              </div>

                              <div className="space-y-4">
                                {solarPCU.map((product) => (
                                  <div
                                    key={product.label}
                                    className="rounded-xl border border-[#101D32]/10 p-4 transition-all hover:border-[#B88A3B]/50"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                      <div className="min-w-0">
                                        <h4 className="text-sm font-extrabold text-[#192B46]">
                                          {product.label}
                                        </h4>
                                        <p className="mt-1 text-[11px] text-gray-500">
                                          UTL Solar Power Solutions
                                        </p>
                                      </div>

                                      <button
                                        type="button"
                                        onClick={() => go(product.url)}
                                        className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#B88A3B] transition-colors hover:text-[#101D32]"
                                      >
                                        View Product
                                        <ArrowRight className="h-4 w-4" />
                                      </button>
                                    </div>

                                    {product.variations && (
                                      <div className="mt-4">
                                        <p className="mb-2 text-[10px] font-extrabold tracking-wider text-gray-500">
                                          AVAILABLE CAPACITIES (KVA)
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                          {product.variations.map(
                                            (variation) => (
                                              <button
                                                type="button"
                                                key={variation}
                                                onClick={() =>
                                                  go(
                                                    `${product.url}/${variation}`
                                                  )
                                                }
                                                className="min-w-[48px] rounded-lg border border-[#B88A3B]/40 px-3 py-2 text-xs font-extrabold text-[#192B46] transition-all hover:bg-[#B88A3B] hover:text-white"
                                              >
                                                {variation}
                                              </button>
                                            )
                                          )}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* BATTERIES */}

                          {activeProductCategory === "batteries" && (
                            <div>
                              <div className="mb-5 flex items-center justify-between border-b border-[#B88A3B]/30 pb-4">
                                <div>
                                  <h3 className="text-lg font-extrabold text-[#101D32]">
                                    Batteries
                                  </h3>
                                  <p className="mt-1 text-xs text-gray-500">
                                    Industrial and UPS Battery Solutions
                                  </p>
                                </div>
                                <BatteryCharging className="h-8 w-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-2 gap-3">
                                {batteries.map((battery) => (
                                  <button
                                    type="button"
                                    key={battery.url}
                                    onClick={() => go(battery.url)}
                                    className="group/battery flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/60 hover:bg-[#101D32]/[0.04]"
                                  >
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3]">
                                      <BatteryCharging className="h-5 w-5" />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                      <span className="block text-sm font-extrabold text-[#192B46] transition-colors group-hover/battery:text-[#B88A3B]">
                                        {battery.label}
                                      </span>
                                      <span className="mt-1 block text-[11px] text-gray-500">
                                        View Product Details
                                      </span>
                                    </span>

                                    <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* SOLAR */}

                          {activeProductCategory === "solar" && (
                            <div>
                              <div className="mb-6 flex items-center justify-between border-b border-[#B88A3B]/30 pb-5">
                                <div>
                                  <h3 className="text-xl font-extrabold text-[#101D32]">
                                    Solar Energy Solutions
                                  </h3>
                                  <p className="mt-1 text-sm text-gray-500">
                                    Explore our complete range of solar products and solutions.
                                  </p>
                                </div>

                                <Sun className="h-10 w-10 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-1 gap-4">
                                <button
                                  type="button"
                                  onClick={() => go("/products/solar-modules")}
                                  className="group flex items-center gap-4 rounded-xl border border-[#101D32]/10 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B] hover:bg-[#B88A3B]/[0.04] hover:shadow-lg"
                                >
                                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3] transition-colors group-hover:bg-[#B88A3B]">
                                    <Sun className="h-6 w-6" />
                                  </span>

                                  <span className="min-w-0 flex-1">
                                    <span className="block text-base font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                      1. Solar Modules
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-gray-500">
                                      Explore high-efficiency solar panels from leading manufacturers.
                                    </span>
                                  </span>

                                  <ChevronRight className="h-5 w-5 shrink-0 text-[#B88A3B] transition-transform group-hover:translate-x-1" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => go("/products/solar-inverters")}
                                  className="group flex items-center gap-4 rounded-xl border border-[#101D32]/10 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B] hover:bg-[#B88A3B]/[0.04] hover:shadow-lg"
                                >
                                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3] transition-colors group-hover:bg-[#B88A3B]">
                                    <Zap className="h-6 w-6" />
                                  </span>

                                  <span className="min-w-0 flex-1">
                                    <span className="block text-base font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                      2. Solar Inverters
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-gray-500">
                                      Discover grid-tie, hybrid and off-grid solar inverter solutions.
                                    </span>
                                  </span>

                                  <ChevronRight className="h-5 w-5 shrink-0 text-[#B88A3B] transition-transform group-hover:translate-x-1" />
                                </button>

                                <button
                                  type="button"
                                  onClick={() => go("/solar-calculator")}
                                  className="group flex items-center gap-4 rounded-xl border border-[#101D32]/10 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B] hover:bg-[#B88A3B]/[0.04] hover:shadow-lg"
                                >
                                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3] transition-colors group-hover:bg-[#B88A3B]">
                                    <ShieldCheck className="h-6 w-6" />
                                  </span>

                                  <span className="min-w-0 flex-1">
                                    <span className="block text-base font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                      3. Solar Calculation
                                    </span>
                                    <span className="mt-1 block text-xs leading-5 text-gray-500">
                                      Calculate your estimated solar savings using your electricity bill.
                                    </span>
                                  </span>

                                  <ChevronRight className="h-5 w-5 shrink-0 text-[#B88A3B] transition-transform group-hover:translate-x-1" />
                                </button>
                              </div>
                            </div>
                          )}

                          {/* STABILIZERS */}

                          {activeProductCategory === "stabilizer" && (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                              <button
                                onClick={() => go("/products/servo-stabilizers")}
                                className="group rounded-2xl border border-gray-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-[#D5A64B] hover:shadow-xl"
                              >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#101D32] text-[#D5A64B]">
                                  <Settings size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-[#101D32]">
                                  Servo Stabilizers
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                  Residential, air-cooled, oil-cooled and single-phase stabilizer solutions.
                                </p>
                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#B88A3B]">
                                  Explore Products <ArrowRight size={16} />
                                </span>
                              </button>

                              <button
                                onClick={() => go("/products/transformers")}
                                className="group rounded-2xl border border-gray-200 bg-white p-6 text-left transition hover:-translate-y-1 hover:border-[#D5A64B] hover:shadow-xl"
                              >
                                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#101D32] text-[#D5A64B]">
                                  <Zap size={24} />
                                </div>
                                <h3 className="text-lg font-bold text-[#101D32]">
                                  Transformers
                                </h3>
                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                  Isolation transformers, control transformers and power conditioners.
                                </p>
                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#B88A3B]">
                                  Explore Products <ArrowRight size={16} />
                                </span>
                              </button>
                            </div>
                          )}

                          {/* VIEW ALL PRODUCTS */}

                          <button
                            type="button"
                            onClick={() => go("/products")}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#101D32] px-5 py-3.5 text-sm font-extrabold text-[#E8D5A3] transition-all hover:bg-[#B88A3B] hover:text-white"
                          >
                            View All Products
                            <ArrowRight className="h-4 w-4" />
                          </button>

                          {/* FOOTER */}

                          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#101D32]/10 pt-4">
                            <p className="text-xs font-medium text-[#192B46]/65">
                              Complete Power Backup & Energy Solutions
                            </p>

                            <span className="text-[10px] font-extrabold tracking-wide text-[#B88A3B]">
                              SUSHEEN TECHNO POWER SYSTEMS
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <button
                type="button"
                key={link.path}
                onClick={() => go(link.path)}
                className={`relative px-3 py-4 text-[13px] font-bold tracking-wide transition-colors duration-200 xl:px-4 xl:text-sm ${
                  isActive(link.path)
                    ? "text-[#B88A3B]"
                    : "text-[#192B46] hover:text-[#B88A3B]"
                }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-2 left-4 right-4 h-[2px] origin-left rounded-full bg-[#B88A3B] transition-transform duration-300 ${
                    isActive(link.path) ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* CART AND MOBILE MENU BUTTONS */}

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[#B88A3B]/40 bg-[#101D32] text-[#E8D5A3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#192B46] hover:shadow-lg sm:h-12 sm:w-12"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5" />

            {totalQuantity > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-[#B88A3B] px-1 text-[10px] font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#B88A3B]/40 bg-white text-[#101D32] transition-all duration-300 hover:bg-[#101D32] hover:text-[#E8D5A3] sm:h-12 sm:w-12 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}

      <div
        className={`overflow-y-auto border-t border-[#B88A3B]/20 bg-white transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible max-h-[calc(100dvh-76px)] opacity-100 shadow-xl sm:max-h-[calc(100dvh-82px)]"
            : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6 sm:py-5">

          {/* MOBILE MAIN LINKS */}

          {navLinks.map((link) => {
            if (link.label.toLowerCase() === "products") {
              return (
                <div key={link.path}>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileProductsOpen((previous) => !previous)
                    }
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-extrabold transition-all ${
                      mobileProductsOpen || isProductPage
                        ? "bg-[#101D32]/[0.06] text-[#B88A3B]"
                        : "text-[#192B46] hover:bg-[#101D32]/[0.04]"
                    }`}
                    aria-expanded={mobileProductsOpen}
                  >
                    Products

                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        mobileProductsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* MOBILE PRODUCT SUBMENU */}

                  {mobileProductsOpen && (
                    <div className="space-y-5 px-2 pb-4 pt-4">

                      {/* VIEW ALL PRODUCTS */}

                      <button
                        type="button"
                        onClick={() => go("/products")}
                        className="flex w-full items-center justify-between rounded-xl bg-[#101D32] px-4 py-3.5 text-sm font-extrabold text-[#E8D5A3] transition-all hover:bg-[#B88A3B]"
                      >
                        View All Products
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      {/* 1. UPS */}

                      <div>
                        <div className="mb-3 flex items-center gap-2 px-3">
                          <Zap className="h-4 w-4 text-[#B88A3B]" />
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#192B46]">
                            1. UPS
                          </h3>
                        </div>

                        {/* NUMAX ONLINE UPS */}

                        <div className="mb-4">
                          <h4 className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#B88A3B]">
                            1.1 Numax Online UPS
                          </h4>

                          {onlineUPS.map((product) => (
                            <a
                              key={product.url}
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => setMenuOpen(false)}
                              className="flex items-start gap-2 rounded-lg px-3 py-2.5 text-xs font-semibold leading-5 text-[#192B46] transition-colors hover:bg-[#101D32]/[0.04] hover:text-[#B88A3B]"
                            >
                              <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88A3B]" />
                              <span>{product.label}</span>
                            </a>
                          ))}
                        </div>

                        {/* LENTO UPS */}

                        <div className="mb-4">
                          <h4 className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#B88A3B]">
                            1.2 Lento UPS
                          </h4>

                          {lentoProducts.map((product) => (
                            <button
                              type="button"
                              key={product.url}
                              onClick={() => go(product.url)}
                              className="group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors hover:bg-[#101D32]/[0.04]"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                                <Zap className="h-4 w-4" />
                              </span>

                              <span className="min-w-0 flex-1 text-xs font-bold leading-5 text-[#192B46] group-hover:text-[#B88A3B]">
                                {product.label}
                              </span>

                              <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                            </button>
                          ))}
                        </div>

                        {/* UTL ONLINE SOLAR PCU */}

                        <div>
                          <h4 className="px-3 py-2 text-[11px] font-extrabold uppercase tracking-wider text-[#B88A3B]">
                            1.3 UTL Online Solar PCU
                          </h4>

                          {solarPCU.map((product) => (
                            <div key={product.label} className="mb-2">
                              <div className="flex items-center gap-2 rounded-xl bg-[#101D32]/[0.04] p-3">
                                <button
                                  type="button"
                                  onClick={() => go(product.url)}
                                  className="min-w-0 flex-1 text-left text-xs font-bold text-[#192B46] transition-colors hover:text-[#B88A3B]"
                                >
                                  {product.label}
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setMobileSolarOpen(
                                      mobileSolarOpen === product.label
                                        ? null
                                        : product.label
                                    )
                                  }
                                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#192B46] hover:bg-white"
                                  aria-label={`Show ${product.label} capacities`}
                                  aria-expanded={
                                    mobileSolarOpen === product.label
                                  }
                                >
                                  <ChevronDown
                                    className={`h-4 w-4 transition-transform ${
                                      mobileSolarOpen === product.label
                                        ? "rotate-180"
                                        : ""
                                    }`}
                                  />
                                </button>
                              </div>

                              {mobileSolarOpen === product.label && (
                                <div className="space-y-1 pl-4 pt-2">
                                  {product.variations ? (
                                    <>
                                      <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-gray-500">
                                        Available capacities (KVA)
                                      </p>

                                      <div className="flex flex-wrap gap-2 px-2">
                                        {product.variations.map(
                                          (variation) => (
                                            <button
                                              type="button"
                                              key={variation}
                                              onClick={() =>
                                                go(
                                                  `${product.url}/${variation}`
                                                )
                                              }
                                              className="rounded-lg border border-[#B88A3B]/40 px-3 py-2 text-xs font-bold text-[#192B46] transition-all hover:bg-[#B88A3B] hover:text-white"
                                            >
                                              {variation} KVA
                                            </button>
                                          )
                                        )}
                                      </div>
                                    </>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => go(product.url)}
                                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#192B46] hover:bg-[#101D32]/[0.04]"
                                    >
                                      View {product.label}
                                      <ArrowRight className="h-3.5 w-3.5 text-[#B88A3B]" />
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 2. BATTERIES */}

                      <div>
                        <div className="mb-3 flex items-center gap-2 px-3">
                          <BatteryCharging className="h-4 w-4 text-[#B88A3B]" />
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#192B46]">
                            2. Batteries
                          </h3>
                        </div>

                        {batteries.map((battery) => (
                          <button
                            type="button"
                            key={battery.url}
                            onClick={() => go(battery.url)}
                            className="group mb-2 flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 px-3 py-3 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <BatteryCharging className="h-4 w-4" />
                            </span>

                            <span className="min-w-0 flex-1 text-xs font-bold leading-5 text-[#192B46] group-hover:text-[#B88A3B]">
                              {battery.label}
                            </span>

                            <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                          </button>
                        ))}
                      </div>

                      {/* 3. SOLAR */}

                      <div>
                        <div className="mb-3 flex items-center gap-2 px-3">
                          <Sun className="h-4 w-4 text-[#B88A3B]" />

                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#192B46]">
                            3. Solar
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => go("/products/solar-modules")}
                            className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <Sun className="h-5 w-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                1. Solar Modules
                              </span>
                              <span className="mt-1 block text-xs text-gray-500">
                                High-efficiency solar panels
                              </span>
                            </span>

                            <ChevronRight className="h-4 w-4 text-[#B88A3B]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => go("/products/solar-inverters")}
                            className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <Zap className="h-5 w-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                2. Solar Inverters
                              </span>
                              <span className="mt-1 block text-xs text-gray-500">
                                Grid-tie, hybrid and off-grid inverters
                              </span>
                            </span>

                            <ChevronRight className="h-4 w-4 text-[#B88A3B]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => go("/solar-calculator")}
                            className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <ShieldCheck className="h-5 w-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                3. Solar Calculation
                              </span>
                              <span className="mt-1 block text-xs text-gray-500">
                                Estimate your solar savings
                              </span>
                            </span>

                            <ChevronRight className="h-4 w-4 text-[#B88A3B]" />
                          </button>
                        </div>
                      </div>

                      {/* 4. STABILIZER */}

                      <div>
                        <div className="mb-3 flex items-center gap-2 px-3">
                          <ShieldCheck className="h-4 w-4 text-[#B88A3B]" />
                          <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#192B46]">
                            4. Stabilizer & Transformers
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <button
                            type="button"
                            onClick={() => go("/products/servo-stabilizers")}
                            className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <Settings className="h-5 w-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                Servo Stabilizers
                              </span>
                              <span className="mt-1 block text-xs text-gray-500">
                                Residential, air-cooled and oil-cooled stabilizers
                              </span>
                            </span>

                            <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                          </button>

                          <button
                            type="button"
                            onClick={() => go("/products/transformers")}
                            className="group flex w-full items-center gap-3 rounded-xl border border-[#101D32]/10 p-4 text-left transition-all hover:border-[#B88A3B]/50 hover:bg-[#101D32]/[0.04]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                              <Zap className="h-5 w-5" />
                            </span>

                            <span className="min-w-0 flex-1">
                              <span className="block text-sm font-extrabold text-[#192B46] group-hover:text-[#B88A3B]">
                                Transformers
                              </span>
                              <span className="mt-1 block text-xs text-gray-500">
                                Isolation, control and power transformers
                              </span>
                            </span>

                            <ChevronRight className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                type="button"
                key={link.path}
                onClick={() => go(link.path)}
                className={`rounded-xl px-4 py-3.5 text-left text-sm font-bold transition-all ${
                  isActive(link.path)
                    ? "border-l-[3px] border-[#B88A3B] bg-[#101D32]/[0.06] text-[#B88A3B]"
                    : "text-[#192B46] hover:bg-[#101D32]/[0.04]"
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* MOBILE CONTACT DETAILS */}

          <div className="mt-3 flex flex-col gap-3 border-t border-[#101D32]/10 pt-4 text-xs text-[#192B46]/75">

            {/* MOBILE 1 */}

            <a
              href={`tel:${site.Mobile1}`}
              className="flex items-center gap-3 transition-colors hover:text-[#B88A3B]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-semibold">{site.Mobile1}</span>
            </a>

            {/* MOBILE 2 */}

            <a
              href={`tel:${site.Mobile2}`}
              className="flex items-center gap-3 transition-colors hover:text-[#B88A3B]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                <Phone className="h-4 w-4" />
              </span>
              <span className="font-semibold">{site.Mobile2}</span>
            </a>

            {/* WHATSAPP CONTACT */}

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                WHATSAPP_MESSAGE
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl bg-[#168B55] px-4 py-3 text-white transition-all hover:bg-[#117344]"
              aria-label="Chat with Susheen Techno Power Systems on WhatsApp"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <MessageCircle className="h-5 w-5" />
              </span>

              <span className="font-bold">
                Chat with us on WhatsApp
              </span>

              <ArrowRight className="ml-auto h-4 w-4" />
            </a>

            {/* EMAIL ADDRESSES */}

            {site.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="flex min-w-0 items-center gap-3 transition-colors hover:text-[#B88A3B]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] text-[#E8D5A3]">
                  <ArrowRight className="h-4 w-4" />
                </span>
                <span className="break-all font-semibold">{email}</span>
              </a>
            ))}

            {/* WEBSITE */}

            <p className="pb-2 pl-1 text-[10px] font-semibold text-[#B88A3B]">
              {site.website}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
