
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
} from "lucide-react";

import { navLinks, site } from "@/lib/site";
import { useRouter } from "@/lib/router";
import { useCart } from "@/lib/cart";

// ============================================
// ONLINE UPS PRODUCTS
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
// LENTO PRODUCTS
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
// NAVBAR COMPONENT
// ============================================

export function Navbar() {
  const { path, navigate } = useRouter();
  const { totalQuantity, setOpen } = useCart();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileSolarOpen, setMobileSolarOpen] = useState<string | null>(null);
  const [activeProductCategory, setActiveProductCategory] = useState<
    "onlineUPS" | "solarPCU" | "batteries" | "lento" | "solar" | "stabilizer"
  >("onlineUPS");
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-[0_8px_30px_rgba(16,29,50,0.12)]"
        : "bg-white shadow-[0_3px_15px_rgba(16,29,50,0.05)]"
        }`}
    >
      {/* TOP CONTACT BAR */}

      <div className="hidden md:block bg-[#101D32] text-[#F7F5F0]">
        <div className="max-w-[1440px] mx-auto px-8 h-10 flex items-center justify-between text-xs tracking-wide">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-2 text-[#E8D5A3] font-semibold">
              <Phone className="w-3.5 h-3.5" />
              {site.Mobile1}
            </span>

            <span className="text-white/25">|</span>

            <span className="text-white/75">
              {site.Mobile2}
            </span>
          </div>



          <div className="flex items-center gap-4 text-white/75">
            {site.emails.map((email, index) => (
              <span key={email} className="flex items-center gap-4">
                {index > 0 && (
                  <span className="text-white/25">|</span>
                )}

                <a
                  href={`mailto:${email}`}
                  className="hover:text-[#E8D5A3] transition-colors"
                >
                  {email}
                </a>
              </span>
            ))}

            <span className="text-white/25">|</span>

            <span className="text-[#E8D5A3] font-medium">
              {site.website}
            </span>
          </div>


        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <nav className="max-w-[1440px] mx-auto px-5 sm:px-7 lg:px-10 h-[88px] flex items-center justify-between gap-5">

        {/* LOGO */}

        <button
          onClick={() => go("/")}
          className="flex items-center gap-4 group shrink-0 text-left"
          aria-label="Go to homepage"
        >
          <span className="relative w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] flex items-center justify-center shrink-0 rounded-full overflow-hidden bg-white group-hover:scale-105 transition-transform duration-300">
            <img
              src="/stps-logo.png"
              alt="Susheen Techno Power Systems Logo"
              className="w-[118%] h-[118%] max-w-none object-cover rounded-full"
            />
          </span>

          <span className="flex flex-col items-start justify-center leading-tight">
            <span className="text-[#ee0707] font-extrabold text-lg sm:text-xl lg:text-[22px] tracking-tight">
              Susheen Techno
            </span>

            <span className="text-[#ee0707] text-[11px] sm:text-xs font-bold tracking-[0.20em] uppercase mt-1">
              Power Systems
            </span>

            <span className="text-[#192B46]/65 text-[9px] sm:text-[10px] font-semibold tracking-[0.17em] uppercase mt-1.5">
              House of Power Devices
            </span>
          </span>
        </button>


        {/* DESKTOP NAVIGATION */}

        <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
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
                    onClick={() => go("/products")}
                    onMouseEnter={() => setDesktopProductsOpen(true)}
                    className={`flex items-center gap-1 px-3 xl:px-4 py-4 text-sm font-bold tracking-wide transition-colors ${isActive("/products") || isBatteryActive
                      ? "text-[#B88A3B]"
                      : "text-[#192B46] hover:text-[#B88A3B]"
                      }`}
                  >
                    {link.label}

                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${desktopProductsOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {/* PRODUCTS MEGA MENU */}

                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[1080px] max-w-[95vw] transition-all duration-300 z-50 ${desktopProductsOpen
                      ? "opacity-100 visible"
                      : "opacity-0 invisible"
                      }`}
                  >
                    <div className="bg-white rounded-2xl shadow-[0_20px_60px_rgba(16,29,50,0.18)] border border-[#B88A3B]/25 overflow-hidden">
                      <div className="flex min-h-[440px]">

                        {/* LEFT SIDEBAR */}




                        <div className="w-[245px] shrink-0 bg-[#101D32] p-5">
                          <h3 className="text-[#E8D5A3] text-xs font-extrabold tracking-[0.18em] uppercase mb-5 px-3">
                            Product Categories
                          </h3>

                          <div className="space-y-2">

                            {/* 1. UPS */}
                            <div>
                              <div className="flex items-center gap-3 px-4 py-3 text-[#E8D5A3]">
                                <Zap className="w-5 h-5 shrink-0" />
                                <span className="text-sm font-extrabold">1. UPS</span>
                              </div>

                              <div className="ml-5 pl-3 border-l border-white/20 space-y-1">

                                <button
                                  onClick={() => setActiveProductCategory("onlineUPS")}
                                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-all ${activeProductCategory === "onlineUPS"
                                    ? "bg-[#B88A3B] text-white"
                                    : "text-white/75 hover:bg-white/10 hover:text-[#E8D5A3]"
                                    }`}
                                >
                                  <span className="text-xs font-bold">1.1 Numax Online UPS</span>
                                  <ChevronRight className="w-4 h-4" />
                                </button>

                                <button
                                  onClick={() => setActiveProductCategory("lento")}
                                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-all ${activeProductCategory === "lento"
                                    ? "bg-[#B88A3B] text-white"
                                    : "text-white/75 hover:bg-white/10 hover:text-[#E8D5A3]"
                                    }`}
                                >
                                  <span className="text-xs font-bold">1.2 Lento UPS</span>
                                  <ChevronRight className="w-4 h-4" />
                                </button>

                                <button
                                  onClick={() => setActiveProductCategory("solarPCU")}
                                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-left transition-all ${activeProductCategory === "solarPCU"
                                    ? "bg-[#B88A3B] text-white"
                                    : "text-white/75 hover:bg-white/10 hover:text-[#E8D5A3]"
                                    }`}
                                >
                                  <span className="text-xs font-bold">1.3 UTL Online Solar PCU</span>
                                  <ChevronRight className="w-4 h-4 shrink-0" />
                                </button>

                              </div>
                            </div>

                            {/* 2. BATTERIES */}
                            <button
                              onClick={() => setActiveProductCategory("batteries")}
                              className={`w-full flex items-center justify-between gap-3 px-4 py-4 rounded-xl text-left transition-all ${activeProductCategory === "batteries"
                                ? "bg-[#B88A3B] text-white shadow-lg"
                                : "text-white/80 hover:bg-white/10 hover:text-[#E8D5A3]"
                                }`}
                            >
                              <span className="flex items-center gap-3">
                                <BatteryCharging className="w-5 h-5 shrink-0" />
                                <span className="text-sm font-bold">2. Batteries</span>
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>


                            {/* 3. SOLAR */}
                            <button
                              onClick={() => setActiveProductCategory("solar")}
                              className={`w-full flex items-center justify-between gap-3 px-4 py-4 rounded-xl text-left transition-all ${activeProductCategory === "solar"
                                ? "bg-[#B88A3B] text-white shadow-lg"
                                : "text-white/80 hover:bg-white/10 hover:text-[#E8D5A3]"
                                }`}
                            >
                              <span className="flex items-center gap-3">
                                <Sun className="w-5 h-5 shrink-0" />
                                <span className="text-sm font-bold">3. Solar</span>
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                            {/* 4. STABILIZER */}
                            <button
                              onClick={() => setActiveProductCategory("stabilizer")}
                              className={`w-full flex items-center justify-between gap-3 px-4 py-4 rounded-xl text-left transition-all ${activeProductCategory === "stabilizer"
                                ? "bg-[#B88A3B] text-white shadow-lg"
                                : "text-white/80 hover:bg-white/10 hover:text-[#E8D5A3]"
                                }`}
                            >
                              <span className="flex items-center gap-3">
                                <Zap className="w-5 h-5 shrink-0" />
                                <span className="text-sm font-bold">4. Stabilizer</span>
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>


                          </div>

                          <div className="mt-10 px-3">
                            <p className="text-[#E8D5A3] text-[11px] font-bold tracking-wider">
                              SUSHEEN TECHNO
                            </p>
                            <p className="text-white/50 text-[10px] mt-1">
                              House of Power Devices
                            </p>
                          </div>
                        </div>


                        {/* RIGHT CONTENT AREA */}

                        <div className="flex-1 p-7 min-w-0">

                          {/* ONLINE UPS CONTENT */}

                          {activeProductCategory === "onlineUPS" && (
                            <div>
                              <div className="flex items-center justify-between border-b border-[#B88A3B]/30 pb-4 mb-5">
                                <div>
                                  <h3 className="text-[#101D32] text-lg font-extrabold">
                                    Online UPS
                                  </h3>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Reliable Power Protection Solutions
                                  </p>
                                </div>
                                <Zap className="w-8 h-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-2 gap-x-5 gap-y-2">
                                {onlineUPS.map((product) => (
                                  <a
                                    key={product.url}
                                    href={product.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-start gap-2 p-3 rounded-lg text-[12px] leading-relaxed font-semibold text-[#192B46] hover:bg-[#101D32]/[0.05] hover:text-[#B88A3B] transition-all"
                                  >
                                    <ChevronRight className="w-4 h-4 mt-0.5 shrink-0 text-[#B88A3B]" />
                                    <span>{product.label}</span>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* SOLAR PCU CONTENT */}

                          {activeProductCategory === "solarPCU" && (
                            <div>
                              <div className="flex items-center justify-between border-b border-[#B88A3B]/30 pb-4 mb-5">
                                <div>
                                  <h3 className="text-[#101D32] text-lg font-extrabold">
                                    UTL Online Solar PCU
                                  </h3>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Advanced Solar Power Conditioning Units
                                  </p>
                                </div>
                                <Sun className="w-8 h-8 text-[#B88A3B]" />
                              </div>

                              <div className="space-y-4">
                                {solarPCU.map((product) => (
                                  <div
                                    key={product.label}
                                    className="p-4 rounded-xl border border-[#101D32]/10 hover:border-[#B88A3B]/50 transition-all"
                                  >
                                    <div className="flex items-center justify-between gap-3">
                                      <div>
                                        <h4 className="text-sm font-extrabold text-[#192B46]">
                                          {product.label}
                                        </h4>
                                        <p className="text-[11px] text-gray-500 mt-1">
                                          UTL Solar Power Solutions
                                        </p>
                                      </div>

                                      <button
                                        onClick={() => go(product.url)}
                                        className="shrink-0 flex items-center gap-1 text-xs font-bold text-[#B88A3B] hover:text-[#101D32]"
                                      >
                                        View Product
                                        <ArrowRight className="w-4 h-4" />
                                      </button>
                                    </div>

                                    {product.variations && (
                                      <div className="mt-4">
                                        <p className="text-[10px] text-gray-500 font-extrabold tracking-wider mb-2">
                                          AVAILABLE CAPACITIES (KVA)
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                          {product.variations.map((variation) => (
                                            <button
                                              key={variation}
                                              onClick={() =>
                                                go(`${product.url}/${variation}`)
                                              }
                                              className="min-w-[48px] px-3 py-2 rounded-lg border border-[#B88A3B]/40 text-xs font-extrabold text-[#192B46] hover:bg-[#B88A3B] hover:text-white transition-all"
                                            >
                                              {variation}
                                            </button>
                                          ))}
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* BATTERIES CONTENT */}

                          {activeProductCategory === "batteries" && (
                            <div>
                              <div className="flex items-center justify-between border-b border-[#B88A3B]/30 pb-4 mb-5">
                                <div>
                                  <h3 className="text-[#101D32] text-lg font-extrabold">
                                    Batteries
                                  </h3>
                                  <p className="text-xs text-gray-500 mt-1">
                                    Industrial and UPS Battery Solutions
                                  </p>
                                </div>
                                <BatteryCharging className="w-8 h-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                {batteries.map((battery) => (
                                  <button
                                    key={battery.url}
                                    onClick={() => go(battery.url)}
                                    className="group/battery w-full text-left flex items-center gap-3 p-4 rounded-xl border border-[#101D32]/10 hover:border-[#B88A3B]/60 hover:bg-[#101D32]/[0.04] transition-all"
                                  >
                                    <span className="w-11 h-11 shrink-0 rounded-xl bg-[#101D32] flex items-center justify-center text-[#E8D5A3]">
                                      <BatteryCharging className="w-5 h-5" />
                                    </span>

                                    <span className="flex-1 min-w-0">
                                      <span className="block text-sm font-extrabold text-[#192B46] group-hover/battery:text-[#B88A3B] transition-colors">
                                        {battery.label}
                                      </span>
                                      <span className="block text-[11px] text-gray-500 mt-1">
                                        View Product Details
                                      </span>
                                    </span>

                                    <ChevronRight className="w-4 h-4 shrink-0 text-[#B88A3B] group-hover/battery:translate-x-1 transition-transform" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                          {/* LENTO CONTENT */}

                          {activeProductCategory === "lento" && (
                            <div>
                              <div className="flex items-center justify-between border-b border-[#B88A3B]/30 pb-4 mb-5">
                                <div>
                                  <h3 className="text-[#101D32] text-lg font-extrabold">
                                    Lento Online UPS
                                  </h3>

                                  <p className="text-xs text-gray-500 mt-1">
                                    Lento Power Backup Solutions
                                  </p>
                                </div>

                                <Zap className="w-8 h-8 text-[#B88A3B]" />
                              </div>

                              <div className="grid grid-cols-1 gap-4">
                                {lentoProducts.map((product) => (
                                  <button
                                    key={product.url}
                                    onClick={() => go(product.url)}
                                    className="group/lento w-full text-left flex items-center gap-3 p-5 rounded-xl border border-[#101D32]/10 hover:border-[#B88A3B]/60 hover:bg-[#101D32]/[0.04] transition-all"
                                  >
                                    <span className="w-11 h-11 shrink-0 rounded-xl bg-[#101D32] flex items-center justify-center text-[#E8D5A3]">
                                      <Zap className="w-5 h-5" />
                                    </span>

                                    <span className="flex-1 min-w-0">
                                      <span className="block text-sm font-extrabold text-[#192B46] group-hover/lento:text-[#B88A3B]">
                                        {product.label}
                                      </span>

                                      <span className="block text-[11px] text-gray-500 mt-1">
                                        View Product Details
                                      </span>
                                    </span>

                                    <ChevronRight className="w-4 h-4 shrink-0 text-[#B88A3B]" />
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                          {/* LENTO CONTENT */}

                          {activeProductCategory === "lento" && (
                            <div>
                              {/* Keep your existing Lento content here */}
                            </div>
                          )}

                          {/* STABILIZER CONTENT */}

                          {activeProductCategory === "stabilizer" && (
                            <div className="py-10 text-center">
                              <Zap className="w-12 h-12 text-[#B88A3B] mx-auto mb-4" />
                              <h3 className="text-[#101D32] text-xl font-extrabold">
                                Stabilizer
                              </h3>
                              <p className="text-sm text-gray-500 mt-2">
                                Voltage Stabilizer Solutions
                              </p>
                            </div>
                          )}

                          {/* SOLAR CONTENT */}

                          {activeProductCategory === "solar" && (
                            <div className="py-10 text-center">
                              <Sun className="w-12 h-12 text-[#B88A3B] mx-auto mb-4" />
                              <h3 className="text-[#101D32] text-xl font-extrabold">
                                Solar Solutions
                              </h3>
                              <p className="text-sm text-gray-500 mt-2">
                                Solar Power Solutions
                              </p>
                            </div>
                          )}


                          {/* BOTTOM FOOTER */}
                          {/* VIEW ALL PRODUCTS */}

                          <button
                            onClick={() => go("/products")}
                            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#101D32] px-5 py-3.5 text-sm font-extrabold text-[#E8D5A3] transition-all hover:bg-[#B88A3B] hover:text-white"
                          >
                            View All Products
                            <ArrowRight className="w-4 h-4" />
                          </button>

                          <div className="mt-7 pt-4 border-t border-[#101D32]/10 flex items-center justify-between gap-3">
                            <p className="text-xs text-[#192B46]/65 font-medium">
                              Complete Power Backup & Energy Solutions
                            </p>
                            <span className="text-[10px] font-extrabold text-[#B88A3B] tracking-wide">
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
                key={link.path}
                onClick={() => go(link.path)}
                className={`relative px-3 xl:px-4 py-4 text-[13px] xl:text-sm font-bold tracking-wide transition-colors duration-200 ${isActive(link.path)
                  ? "text-[#B88A3B]"
                  : "text-[#192B46] hover:text-[#B88A3B]"
                  }`}
              >
                {link.label}

                <span
                  className={`absolute bottom-2 left-4 right-4 h-[2px] rounded-full bg-[#B88A3B] transition-transform duration-300 origin-left ${isActive(link.path) ? "scale-x-100" : "scale-x-0"
                    }`}
                />
              </button>
            );
          })}
        </div>


        {/* CART AND MOBILE MENU */}

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setOpen(true)}
            className="relative w-12 h-12 rounded-xl bg-[#101D32] text-[#E8D5A3] border border-[#B88A3B]/40 flex items-center justify-center hover:bg-[#192B46] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
            aria-label="Open cart"
          >
            <ShoppingCart className="w-5 h-5" />

            {totalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#B88A3B] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#F7F5F0]">
                {totalQuantity}
              </span>
            )}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden w-12 h-12 rounded-xl border border-[#B88A3B]/40 bg-white text-[#101D32] flex items-center justify-center hover:bg-[#101D32] hover:text-[#E8D5A3] transition-all duration-300"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION */}

      <div
        className={`lg:hidden overflow-y-auto transition-all duration-300 bg-white ${menuOpen
          ? "max-h-[75vh] border-t border-[#B88A3B]/25 shadow-xl"
          : "max-h-0"
          }`}
      >
        <div className="px-5 py-5 flex flex-col gap-1 max-w-7xl mx-auto">

          {navLinks.map((link) => {
            if (link.label.toLowerCase() === "products") {
              return (
                <div key={link.path}>
                  <button
                    onClick={() =>
                      setMobileProductsOpen(!mobileProductsOpen)
                    }
                    className={`w-full flex items-center justify-between text-left px-4 py-3.5 rounded-lg text-sm font-extrabold transition-all ${mobileProductsOpen || isBatteryActive
                      ? "text-[#B88A3B] bg-[#101D32]/[0.06]"
                      : "text-[#192B46] hover:bg-[#101D32]/[0.04]"
                      }`}
                  >
                    Products

                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileProductsOpen ? "rotate-180" : ""
                        }`}
                    />
                  </button>

                  {mobileProductsOpen && (
                    <div className="pl-3 pr-1 py-3 space-y-5">

                      {/* MOBILE ONLINE UPS */}
                      <button
                        onClick={() => go("/products")}
                        className="flex w-full items-center justify-between rounded-xl bg-[#101D32] px-4 py-3.5 text-sm font-extrabold text-[#E8D5A3]"
                      >
                        View All Products
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      <div>
                        <h3 className="px-3 py-2 text-xs font-extrabold tracking-widest text-[#B88A3B] uppercase">
                          Online UPS
                        </h3>

                        {onlineUPS.map((product) => (
                          <a
                            key={product.url}
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="flex items-start gap-2 px-3 py-2.5 text-xs font-semibold text-[#192B46] hover:bg-[#101D32]/[0.04] hover:text-[#B88A3B] rounded-lg"
                          >
                            <ChevronRight className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B88A3B]" />
                            {product.label}
                          </a>
                        ))}
                      </div>

                      {/* MOBILE SOLAR PCU */}

                      <div>
                        <h3 className="px-3 py-2 text-xs font-extrabold tracking-widest text-[#B88A3B] uppercase">
                          UTL Online Solar PCU
                        </h3>

                        {solarPCU.map((product) => (
                          <div key={product.label} className="mb-2">
                            <button
                              onClick={() =>
                                setMobileSolarOpen(
                                  mobileSolarOpen === product.label
                                    ? null
                                    : product.label
                                )
                              }
                              className="w-full flex items-center justify-between px-3 py-3 rounded-lg bg-[#101D32]/[0.04] text-[#192B46] text-xs font-bold"
                            >
                              {product.label}

                              <ChevronDown
                                className={`w-4 h-4 transition-transform ${mobileSolarOpen === product.label
                                  ? "rotate-180"
                                  : ""
                                  }`}
                              />
                            </button>

                            {mobileSolarOpen === product.label && (
                              <div className="pl-4 pt-2 space-y-1">
                                {product.variations ? (
                                  product.variations.map((variation) => (
                                    <button
                                      key={variation}
                                      onClick={() =>
                                        go(`${product.url}/${variation}`)
                                      }
                                      className="block w-full text-left px-3 py-2 text-xs font-semibold text-[#192B46] hover:text-[#B88A3B] rounded-md"
                                    >
                                      Star Online Solar PCU - {variation}
                                    </button>
                                  ))
                                ) : (
                                  <button
                                    onClick={() => go(product.url)}
                                    className="block w-full text-left px-3 py-2 text-xs font-semibold text-[#192B46] hover:text-[#B88A3B]"
                                  >
                                    View {product.label}
                                  </button>
                                )}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* MOBILE BATTERIES */}

                      <div>
                        <h3 className="px-3 py-2 text-xs font-extrabold tracking-widest text-[#B88A3B] uppercase">
                          Batteries
                        </h3>

                        {batteries.map((battery) => (
                          <button
                            key={battery.url}
                            onClick={() => go(battery.url)}
                            className="w-full flex items-center gap-3 px-3 py-3 mb-2 rounded-lg border border-[#101D32]/10 text-[#192B46] hover:bg-[#101D32]/[0.04] hover:text-[#B88A3B] transition-all text-left"
                          >
                            <BatteryCharging className="w-4 h-4 text-[#B88A3B]" />

                            <span className="text-xs font-bold flex-1">
                              {battery.label}
                            </span>

                            <ChevronRight className="w-4 h-4 ml-auto text-[#B88A3B]" />
                          </button>
                        ))}
                      </div>

                    </div>
                  )}
                </div>
              );
            }

            return (
              <button
                key={link.path}
                onClick={() => go(link.path)}
                className={`text-left px-4 py-3.5 rounded-lg text-sm font-bold transition-all ${isActive(link.path)
                  ? "text-[#B88A3B] bg-[#101D32]/[0.06] border-l-[3px] border-[#B88A3B]"
                  : "text-[#192B46] hover:bg-[#101D32]/[0.04]"
                  }`}
              >
                {link.label}
              </button>
            );
          })}

          {/* MOBILE CONTACT DETAILS */}

          <div className="mt-3 pt-4 border-t border-[#101D32]/10 flex flex-col gap-3 text-xs text-[#192B46]/75">

            <a
              href={`tel:${site.Mobile1}`}
              className="flex items-center gap-3 hover:text-[#B88A3B] transition-colors"
            >
              <span className="w-8 h-8 rounded-lg bg-[#101D32] flex items-center justify-center text-[#E8D5A3]">
                <Phone className="w-3.5 h-3.5" />
              </span>
              {site.Mobile1}
            </a>


            {site.emails.map((email) => (
              <a
                key={email}
                href={`mailto:${email}`}
                className="flex items-center gap-3 hover:text-[#B88A3B] transition-colors"
              >
                <span className="w-8 h-8 rounded-lg bg-[#101D32] flex items-center justify-center text-[#E8D5A3]">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                {email}
              </a>
            ))}


          </div>
        </div>
      </div>
    </header>
  );
}
