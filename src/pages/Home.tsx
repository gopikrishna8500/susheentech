
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Headset,
  Zap,
  Battery,
  Power,
  Gauge,
  TrendingUp,
  Star,
  Quote,
  Plus,
  Minus,
  Building2,
  Hospital,
  Server,
  Factory,
  Cpu,
  Wifi,
  CheckCircle2,
  Award,
  Sun,
} from "lucide-react";

import { supabase, type Product } from "@/lib/supabase";
import { useRouter } from "@/lib/router";
import { ProductCard } from "@/components/ProductCard";
import { site } from "@/lib/site";
import { Reveal, AnimatedCounter } from "@/lib/useReveal";

const popularPowerProducts = [
  {
    name: "DOU Series Online UPS",
    category: "Online UPS",
    capacity: "1kVA – 3kVA",
    description:
      "Reliable online power protection for critical equipment and business applications.",
    icon: Power,
    image:
      "https://5.imimg.com/data5/SELLER/Default/2023/11/361560621/LP/HT/LI/2528267/whatsapp-image-2023-11-18-at-2-26-27-pm-500x500.jpeg",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)LI%20(1kVA-3kVA)/69aa7e3645a6df5f838829ba",
    external: true,
  },
  {
    name: "NX890 A Online UPS",
    category: "Online UPS",
    capacity: "10kVA – 120kVA",
    description:
      "High-capacity online UPS solutions for demanding commercial and industrial applications.",
    icon: Server,
    image:
      "https://5.imimg.com/data5/SELLER/PDFImage/2024/1/374640765/CC/JW/SC/2528267/igbt-online-ups-1000x1000.png",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20A(10kVA-120kVA)(3%3A3)/67d7e94be01be48a01cedc94",
    external: true,
  },
  {
    name: "Alfa Online Solar PCU",
    category: "Solar PCU",
    capacity: "Solar Power Solution",
    description:
      "Solar power conversion solutions designed for dependable backup and energy management.",
    icon: Zap,
    image:
      "https://d3nut88kxhmnud.cloudfront.net/2023/12/Alfa-3.75VA-TO-5VA-800x800.jpeg",
    href: "/products/alfa-online-solar-pcu",
    external: false,
  },
  {
    name: "Mars Online Solar PCU",
    category: "Solar PCU",
    capacity: "5kVA – 20kVA",
    description:
      "Solar PCU range for residential and commercial power requirements.",
    icon: Sun,
    image:
      "https://5.imimg.com/data5/SELLER/Default/2024/7/437401275/ZZ/ZS/VO/75301453/mars-online-solar-pcu-3ph-in-1ph-out-15-240-500x500.jpg",
    href: "/products/mars-online-solar-pcu",
    external: false,
  },
  {
    name: "HBL VRLA 12V",
    category: "Battery",
    capacity: "12V VRLA Battery",
    description:
      "Sealed maintenance-free battery solutions for UPS and backup applications.",
    icon: Battery,
    image:
      "https://static1.industrybuying.com/products/electrical/stabilizers-inverters-ups-and-batteries/inverter-battery/ELE.INV.520869563_1692253134366.webp",
    href: "/products/hbl-vrla-12v",
    external: false,
  },
  {
    name: "Exide Powersafe Plus",
    category: "Battery",
    capacity: "12V VRLA Battery",
    description:
      "Maintenance-free VRLA battery solutions for institutional UPS applications.",
    icon: Battery,
    image:
      "https://nice-power.com/catalog-media/products/product-exide-powersafe-plus-vrla-ups-battery.jpg",
    href: "/products/exide-powersafe-plus",
    external: false,
  },
  {
    name: "Amaron Quanta",
    category: "Battery",
    capacity: "12V VRLA Battery",
    description:
      "Industrial SMF battery solutions designed for UPS and high-performance applications.",
    icon: Battery,
    image:
      "https://prasa-pl.com/wp-content/uploads/2022/06/HWS_product.png",
    href: "/products/amaron-quanta",
    external: false,
  },
];

export function HomePage() {
  const whatsappNumber = site.whatsapp.replace(/\D/g, "");

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Susheen Techno Power Systems, I would like to know more about your products and services. Please share the details."
)}`;
  const { navigate } = useRouter();
  const [topSelling, setTopSelling] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadTopSellingProducts = async () => {
      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .in("slug", [
            "tall-tubular-batteries",
            "dhu-series-1kva-1-5kva",
            "nxhi-solar-off-grid-inverter",
          ])
          .order("display_order", { ascending: true });

        if (!active) return;

        if (error) {
          console.error("Unable to load top selling products:", error);
        } else {
          setTopSelling((data as Product[]) ?? []);
        }
      } catch (error) {
        console.error("Home page products error:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadTopSellingProducts();

    return () => {
      active = false;
    };
  }, []);

  const categories = [
    {
      icon: Power,
      name: "On-Line UPS",
      desc: "Reliable double-conversion power protection for critical equipment.",
      img: "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
    {
      icon: Battery,
      name: "Batteries",
      desc: "Dependable battery solutions for backup and power storage.",
      img: "https://images.pexels.com/photos/698485/pexels-photo-698485.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
    {
      icon: Zap,
      name: "Inverters",
      desc: "Efficient power backup solutions for homes and businesses.",
      img: "https://images.pexels.com/photos/38171130/pexels-photo-38171130.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
    {
      icon: ShieldCheck,
      name: "Off-Line UPS",
      desc: "Practical backup protection for computers and electronics.",
      img: "https://images.pexels.com/photos/33174696/pexels-photo-33174696.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
    {
      icon: Gauge,
      name: "Stabilizers",
      desc: "Voltage regulation solutions for sensitive electrical equipment.",
      img: "https://images.pexels.com/photos/7867332/pexels-photo-7867332.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
    {
      icon: Headset,
      name: "Service & AMCs",
      desc: "Installation, maintenance and ongoing technical assistance.",
      img: "https://images.pexels.com/photos/19841116/pexels-photo-19841116.jpeg?auto=compress&cs=tinysrgb&h=700&w=900",
    },
  ];

  return (
    <main className="w-full overflow-x-hidden bg-white text-[#101D32]">

      {/* =====================================================
          HERO SECTION 1 - SHOWROOM
      ===================================================== */}
      <section className="relative flex min-h-[620px] sm:min-h-[680px] lg:min-h-[740px] w-full items-center justify-center overflow-hidden bg-[#101D32]">

        <img
          src="/stps-showroom.jpg"
          alt="Susheen Techno Power Systems showroom"
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,29,50,0.90)_0%,rgba(16,29,50,0.68)_50%,rgba(16,29,50,0.25)_100%)]" />

        {/* LOGO */}
        <div className="absolute left-4 top-5 z-20 sm:left-8 sm:top-8 lg:left-10">
          <div className="h-14 w-14 rounded-full border-2 border-[#E8D5A3] bg-white p-1.5 shadow-xl sm:h-20 sm:w-20">
            <img
              src="/stps-logo.png"
              alt="STPS Logo"
              className="h-full w-full rounded-full object-contain"
            />
          </div>
        </div>

        <div className="absolute left-1/2 top-0 h-20 w-px -translate-x-1/2 bg-gradient-to-b from-[#E8D5A3] to-transparent sm:h-28" />

        {/* HERO CONTENT */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-28 text-center sm:px-8 sm:py-32">

          <Reveal variant="up">
            <div className="mb-6 flex items-center justify-center gap-2 sm:mb-7 sm:gap-4">
              <span className="h-px w-6 bg-[#E8D5A3] sm:w-20" />

              <span className="text-xs font-semibold tracking-[0.12em] text-[#E8D5A3] sm:text-sm sm:tracking-[0.16em] md:text-lg">
                House of Power Devices
              </span>

              <span className="h-px w-6 bg-[#E8D5A3] sm:w-20" />
            </div>

            <h1 className="mx-auto max-w-5xl text-3xl font-extrabold leading-tight tracking-tight text-white min-[375px]:text-4xl sm:text-5xl md:text-6xl lg:text-[76px] lg:leading-[1.12]">
              Powering Your World
              <br />
              With <span className="text-[#E8D5A3]">Confidence.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-4xl text-sm font-medium leading-7 text-white sm:mt-7 sm:text-base sm:leading-9 md:text-xl">
              Dependable power protection for homes, businesses and industries.
              <br className="hidden sm:block" />
              Discover quality UPS systems, batteries, inverters and voltage
              stabilizers from Susheen Techno Power Systems.
            </p>

            <div className="mx-auto mt-8 flex w-full max-w-md flex-col items-center justify-center gap-3 sm:mt-10 sm:max-w-none sm:flex-row sm:gap-4">
              <button
                onClick={() => navigate("/services")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#E8D5A3] px-6 py-3.5 text-sm font-bold text-[#101D32] shadow-lg transition-all duration-300 hover:bg-white sm:w-auto sm:min-w-[210px] sm:px-8 sm:py-4 sm:text-base"
              >
                <ShieldCheck className="h-5 w-5" />
                Our Services
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                onClick={() => navigate("/contact")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full border border-white/80 bg-[#101D32]/60 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#101D32] sm:w-auto sm:min-w-[210px] sm:px-8 sm:py-4 sm:text-base"
              >
                <Headset className="h-5 w-5" />
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            {/* PRODUCT SHORTCUTS */}
            <div className="mx-auto mt-9 max-w-4xl border-t border-white/30 pt-6 sm:mt-12 sm:pt-7">
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-7 sm:gap-y-5">
                {[
                  "Solar Inverters",
                  "Online UPS",
                  "Battery Systems",
                  "Inverters",
                  "Voltage Stabilizers",
                ].map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-2 whitespace-nowrap text-[11px] font-medium text-white sm:gap-3 sm:text-sm md:text-base"
                  >
                    <span className="text-sm text-[#E8D5A3] sm:text-base">◆</span>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />
      </section>

      {/* =====================================================
          SERVICE HIGHLIGHTS
      ===================================================== */}
      <section className="border-y border-[#EAE5DA] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-9">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "Quality Products",
                desc: "Power equipment selected for dependable performance.",
              },
              {
                icon: Clock,
                title: "Prompt Assistance",
                desc: "Support to help you find the right power solution.",
              },
              {
                icon: Headset,
                title: "Expert Guidance",
                desc: "Technical assistance before and after your purchase.",
              },
              {
                icon: TrendingUp,
                title: "Value & Reliability",
                desc: "Solutions designed around your power requirements.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={`delay-${index + 1}`}>
                <div className="group flex items-start gap-4">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-sm border border-[#B88A3B]/50 bg-[#101D32] transition-all duration-300 group-hover:bg-[#F5F0E5] sm:h-12 sm:w-12">
                    <item.icon className="h-5 w-5 text-[#E8D5A3] transition-colors duration-300 group-hover:text-[#101D32]" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#101D32]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          HERO SECTION 2 - SPLIT SCREEN
      ===================================================== */}
      <section className="overflow-hidden bg-[#101D32]">
        <div className="grid min-h-0 lg:min-h-[620px] lg:grid-cols-2">

          {/* LEFT CONTENT */}
          <div className="flex items-center px-5 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-20">
            <div className="mx-auto w-full max-w-xl lg:mx-0">
              <Reveal variant="up">
                <div className="mb-6 flex items-center gap-3 sm:mb-7">
                  <span className="h-px w-8 bg-[#E8D5A3] sm:w-10" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#E8D5A3] sm:text-xs sm:tracking-[0.22em]">
                    SUSHEEN TECHNO POWER SYSTEMS
                  </span>
                </div>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white min-[375px]:text-4xl sm:text-5xl xl:text-6xl">
                  Power That
                  <br />
                  Keeps You
                  <br />
                  <span className="text-[#E8D5A3]">Moving Forward.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:mt-7 sm:text-base sm:leading-8">
                  Protect what matters with dependable power backup and
                  voltage protection solutions. Explore UPS systems,
                  batteries, inverters and stabilizers for homes,
                  businesses and industrial environments.
                </p>

                {/* ACTION BUTTONS */}
                <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
                  <button
                    onClick={() => navigate("/products")}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#E8D5A3] px-6 py-3.5 text-sm font-bold text-[#101D32] transition-all duration-300 hover:bg-white sm:w-auto sm:px-7 sm:py-4"
                  >
                    Explore Our Products
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => navigate("/contact")}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#101D32] sm:w-auto sm:px-7 sm:py-4"
                  >
                    Talk to Our Team
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {/* PRODUCT SPECIALITIES */}
                <div className="mt-7 flex flex-wrap justify-center gap-2.5 sm:mt-9 sm:justify-start sm:gap-3">
                  {[
                    "On-Line UPS",
                    "Batteries",
                    "Inverters",
                    "Stabilizers",
                  ].map((category) => (
                    <button
                      key={category}
                      onClick={() =>
                        navigate(
                          `/products?category=${encodeURIComponent(category)}`
                        )
                      }
                      className="rounded-md border border-white/30 bg-[#101D32]/40 px-3 py-2 text-[11px] font-medium text-white transition-all duration-300 hover:border-[#E8D5A3] hover:text-[#E8D5A3] sm:px-4 sm:text-sm"
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative min-h-[280px] overflow-hidden bg-[#192B46] sm:min-h-[400px] lg:min-h-full">
            <img
              src="/ups-server-room.png"
              alt="Online UPS power protection system in a server room"
              className="absolute inset-0 h-full w-full object-cover object-center"
              loading="eager"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#101D32]/20 via-transparent to-transparent" />

            <div className="pointer-events-none absolute inset-3 border border-[#E8D5A3]/40 sm:inset-7" />

            <div className="absolute bottom-7 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm sm:tracking-[0.18em]">
                Reliable Power Protection
              </p>
              <div className="mt-3 h-0.5 w-12 bg-[#E8D5A3]" />
            </div>
          </div>
        </div>

        <div className="h-1 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />
      </section>

      {/* =====================================================
          STATS BAND
      ===================================================== */}
      <StatsBand />

      {/* =====================================================
          TOP SELLING PRODUCTS
      ===================================================== */}
      <section className="relative overflow-hidden bg-white py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Customer Favourites"
              title="Top Selling Products"
              subtitle="Explore popular power backup and energy solutions selected for residential and commercial requirements."
            />
          </Reveal>

          {loading ? (
            <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-80 animate-pulse border border-[#E9E3D8] bg-white"
                />
              ))}
            </div>
          ) : topSelling.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
              {topSelling.map((product, index) => (
                <Reveal
                  key={product.id}
                  delay={`delay-${index + 1}`}
                  variant="up"
                >
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-9 border border-[#E9E3D8] bg-white px-5 py-10 text-center sm:mt-12 sm:px-6 sm:py-12">
              <Battery className="mx-auto mb-4 h-10 w-10 text-[#B88A3B]" />
              <h3 className="text-lg font-bold text-[#101D32]">
                Products Coming Soon
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Please visit our product catalogue or contact our team.
              </p>
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="mt-5 inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#101D32] px-6 py-3 text-sm font-bold text-[#E8D5A3] hover:bg-[#192B46]"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <Reveal variant="up">
            <div className="mt-9 text-center sm:mt-12">
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-[#101D32] px-5 py-3.5 text-xs font-bold text-[#101D32] transition-all duration-300 hover:bg-[#101D32] hover:text-[#E8D5A3] sm:w-auto sm:px-8 sm:py-4 sm:text-sm"
              >
                View Complete Product Catalogue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          CATEGORIES
      ===================================================== */}
      <section className="bg-white py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Product Range"
              title="Power Solutions for Every Need"
              subtitle="Explore our range of power backup and protection products for residential, commercial and industrial applications."
            />
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {categories.map((cat, index) => (
              <Reveal
                key={cat.name}
                delay={`delay-${(index % 3) + 1}`}
                variant="up"
              >
                <button
                  onClick={() =>
                    navigate(
                      cat.name === "Service & AMCs"
                        ? "/services"
                        : `/products?category=${encodeURIComponent(cat.name)}`
                    )
                  }
                  className="group w-full overflow-hidden rounded-sm border border-[#E9E3D8] bg-white text-left transition-all duration-500 hover:border-[#B88A3B]/60 hover:shadow-xl hover:shadow-[#101D32]/8"
                >
                  <div className="relative h-48 overflow-hidden bg-[#EEEAE1] sm:h-60">
                    <img
                      src={cat.img}
                      alt={cat.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center border border-[#B88A3B]/50 bg-[#101D32] shadow-md transition-all duration-300 group-hover:bg-[#F5F0E5] sm:h-11 sm:w-11">
                      <cat.icon className="h-5 w-5 text-[#E8D5A3] transition-colors duration-300 group-hover:text-[#101D32]" />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-[#101D32] sm:text-xl">
                      {cat.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:leading-7">
                      {cat.desc}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EEEAE1] pt-4 sm:mt-5">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[#A47B36] sm:text-xs">
                        Explore Range
                      </span>

                      <span className="flex h-8 w-8 items-center justify-center border border-[#E8D5A3] transition-colors group-hover:border-[#101D32] group-hover:bg-[#101D32]">
                        <ArrowRight className="h-4 w-4 text-[#B88A3B] transition-colors group-hover:text-white" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          POPULAR POWER PRODUCTS
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#F7F5F0] py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <Reveal>
            <SectionHeading
              eyebrow="Our Product Collection"
              title="Popular Power Products"
              subtitle="Explore our range of trusted UPS systems, solar power solutions and industrial batteries for residential, commercial and industrial applications."
            />
          </Reveal>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
            {popularPowerProducts.map((product, index) => (
              <Reveal
                key={product.name}
                delay={`delay-${(index % 3) + 1}`}
                variant="up"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (product.external) {
                      window.open(
                        product.href,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    } else {
                      navigate(product.href);
                    }
                  }}
                  className="group h-full w-full overflow-hidden border border-[#E8E1D5] bg-white text-left shadow-sm transition-all duration-500 hover:border-[#B88A3B] hover:shadow-xl hover:shadow-[#101D32]/10"
                >
                  {/* PRODUCT IMAGE */}
                  <div className="relative flex h-52 items-center justify-center overflow-hidden bg-white sm:h-56">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105 sm:p-5"
                    />

                    <span className="absolute left-3 top-3 max-w-[65%] bg-[#E8D5A3] px-2.5 py-1.5 text-[9px] font-extrabold uppercase tracking-wider text-[#101D32] sm:left-5 sm:top-5 sm:px-3 sm:py-2 sm:text-[10px]">
                      {product.category}
                    </span>

                    <span className="absolute bottom-3 right-3 max-w-[75%] bg-[#101D32] px-2.5 py-1.5 text-[10px] font-semibold text-[#E8D5A3] sm:bottom-4 sm:right-4 sm:px-3 sm:py-2 sm:text-xs">
                      {product.capacity}
                    </span>
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-base font-bold text-[#101D32] transition-colors group-hover:text-[#A47B36] sm:text-lg">
                      {product.name}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500 sm:mt-3 sm:min-h-[84px] sm:leading-7">
                      {product.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#EEEAE1] pt-4 sm:mt-5 sm:pt-5">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#A47B36] sm:text-xs">
                        View Product
                      </span>

                      <span className="flex h-9 w-9 items-center justify-center bg-[#101D32] text-[#E8D5A3] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#B88A3B] group-hover:text-white">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal variant="up">
            <div className="mt-9 text-center sm:mt-14">
              <button
                type="button"
                onClick={() => navigate("/products")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#101D32] px-5 py-3.5 text-xs font-bold text-[#E8D5A3] shadow-lg transition-all duration-300 hover:bg-[#B88A3B] hover:text-white sm:w-auto sm:px-9 sm:py-4 sm:text-sm"
              >
                Explore Complete Product Catalogue
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =====================================================
          INDUSTRIES
      ===================================================== */}
      <IndustriesStrip />

      {/* =====================================================
          WHY CHOOSE US
      ===================================================== */}
      <section className="bg-white py-14 sm:py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">

            <Reveal variant="left">
              <div className="relative mx-auto w-full max-w-xl pb-16 sm:pb-10">
                <img
                  src="https://images.pexels.com/photos/257700/pexels-photo-257700.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1100"
                  alt="Electrical engineering and power infrastructure"
                  loading="lazy"
                  className="h-[280px] w-full rounded-sm object-cover sm:h-[420px] lg:h-[470px]"
                />

                <div className="absolute -bottom-1 right-2 max-w-[210px] bg-[#101D32] p-4 text-white shadow-xl sm:-bottom-5 sm:-right-5 sm:max-w-[230px] sm:p-7">
                  <Award className="mb-2 h-7 w-7 text-[#E8D5A3] sm:mb-4 sm:h-8 sm:w-8" />
                  <p className="text-base font-semibold sm:text-lg">
                    Your Power Partner
                  </p>
                  <p className="mt-2 text-[11px] leading-5 text-slate-300 sm:text-xs sm:leading-6">
                    Solutions for homes, offices and industrial requirements.
                  </p>
                </div>

                <div className="absolute -left-2 -top-3 -z-0 h-20 w-20 border border-[#B88A3B]/50 sm:-left-4 sm:-top-4 sm:h-24 sm:w-24" />
              </div>
            </Reveal>

            <Reveal variant="right">
              <div className="lg:pl-8">
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B88A3B] sm:w-10" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A47B36] sm:text-xs sm:tracking-[0.2em]">
                    Why Susheen Techno Power Systems
                  </span>
                </div>

                <h2 className="text-3xl font-semibold leading-tight text-[#101D32] sm:text-4xl">
                  The Right Power
                  <br />
                  Solution Makes
                  <br />
                  <span className="text-[#B88A3B]">All the Difference.</span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base sm:leading-8">
                  Choosing the right power equipment is important for
                  protecting your systems and maintaining business
                  continuity. We help you identify suitable products
                  based on your equipment, capacity and backup requirements.
                </p>

                <div className="mt-7 space-y-5 sm:mt-8">
                  {[
                    {
                      title: "Solutions for Different Requirements",
                      desc: "Options for residential, commercial and industrial applications.",
                    },
                    {
                      title: "Product Selection Guidance",
                      desc: "Assistance in understanding capacity and product suitability.",
                    },
                    {
                      title: "Support & Service",
                      desc: "Help with product enquiries and ongoing requirements.",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-3 sm:gap-4">
                      <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center border border-[#E8D5A3] bg-white">
                        <CheckCircle2 className="h-4 w-4 text-[#B88A3B]" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#101D32]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-slate-500 sm:text-sm">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => navigate("/about")}
                  className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#101D32] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#192B46] sm:mt-9 sm:w-auto"
                >
                  Know More About Us
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =====================================================
          TESTIMONIALS
      ===================================================== */}
      <TestimonialsSection />

      {/* =====================================================
          FAQ
      ===================================================== */}
      <FAQSection />

      {/* =====================================================
          FINAL CTA
      ===================================================== */}
      <section className="relative overflow-hidden bg-[#101D32] py-14 sm:py-20 md:py-24">
        <div className="absolute right-0 top-0 h-[300px] w-[300px] translate-x-1/3 -translate-y-1/3 rounded-full border border-white/[0.06] sm:h-[450px] sm:w-[450px]" />
        <div className="absolute bottom-0 left-0 h-[250px] w-[250px] -translate-x-1/3 translate-y-1/3 rounded-full border border-white/[0.06] sm:h-[350px] sm:w-[350px]" />
        <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E8D5A3]/20 to-transparent" />

        <Reveal variant="scale">
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-8">
            <div className="mb-6 inline-flex items-center gap-2 sm:gap-3">
              <span className="h-px w-5 bg-[#E8D5A3] sm:w-8" />
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#E8D5A3] sm:text-xs sm:tracking-[0.22em]">
                Let's Discuss Your Requirements
              </span>
              <span className="h-px w-5 bg-[#E8D5A3] sm:w-8" />
            </div>

            <h2 className="text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              Looking for the Right
              <br />
              <span className="text-[#E8D5A3]">Power Solution?</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:mt-6 sm:text-base sm:leading-8">
              Tell us about your power requirements. Our team can help
              you explore suitable UPS systems, batteries, inverters
              and voltage stabilizers.
            </p>

            <div className="mx-auto mt-7 flex max-w-md flex-col justify-center gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:gap-4">
              <button
                onClick={() => navigate("/contact")}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 bg-[#E8D5A3] px-6 py-3.5 text-sm font-bold text-[#101D32] transition-colors hover:bg-[#DCC28A] sm:w-auto sm:px-8 sm:py-4"
              >
                Request a Consultation
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
               href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto sm:px-8 sm:py-4"
              >
                WhatsApp Us
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}

/* =========================================================
   STATS BAND
========================================================= */

function StatsBand() {
  const stats = [
    {
      value: 15,
      suffix: "+",
      label: "Years in Business",
      desc: "Serving since 2009",
    },
    {
      value: 5000,
      suffix: "+",
      label: "Units Delivered",
      desc: "Across Telangana & AP",
    },
    {
      value: 1200,
      suffix: "+",
      label: "Happy Clients",
      desc: "Homes, offices & industries",
    },
    {
      value: 99,
      suffix: "%",
      label: "On-Time Delivery",
      desc: "Committed to deadlines",
    },
  ];

  return (
    <section className="bg-[#101D32] py-10 sm:py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-2 gap-x-2 gap-y-8 sm:gap-y-10 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={`delay-${index + 1}`}>
              <div className="border-white/10 px-2 text-center lg:border-r lg:last:border-0">
                <p className="text-2xl font-semibold text-[#E8D5A3] min-[375px]:text-3xl sm:text-4xl md:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </p>

                <p className="mt-2 text-xs font-semibold text-white sm:mt-3 sm:text-sm">
                  {stat.label}
                </p>

                <p className="mt-1 text-[10px] text-slate-400 sm:mt-2 sm:text-xs">
                  {stat.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   INDUSTRIES
========================================================= */

function IndustriesStrip() {
  const industries = [
    { icon: Server, name: "Data Centers" },
    { icon: Hospital, name: "Healthcare" },
    { icon: Factory, name: "Manufacturing" },
    { icon: Building2, name: "Offices" },
    { icon: Cpu, name: "IT & Telecom" },
    { icon: Wifi, name: "Networking" },
  ];

  return (
    <section className="border-y border-[#EAE5DA] bg-white py-14 sm:py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Industries We Serve"
            title="Powering Different Sectors"
            subtitle="Power protection solutions for a wide range of professional environments."
          />
        </Reveal>

        <div className="mt-9 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {industries.map((industry, index) => (
            <Reveal
              key={industry.name}
              delay={`delay-${(index % 3) + 1}`}
              variant="up"
            >
              <div className="group h-full border border-[#EAE5DA] bg-white px-2 py-5 text-center transition-all duration-300 hover:border-[#101D32] hover:bg-[#101D32] sm:px-4 sm:py-7">
                <div className="mx-auto flex h-11 w-11 items-center justify-center border border-[#B88A3B]/50 bg-[#101D32] transition-all duration-300 group-hover:bg-[#F5F0E5] sm:h-14 sm:w-14">
                  <industry.icon className="h-5 w-5 text-[#E8D5A3] transition-colors group-hover:text-[#101D32] sm:h-6 sm:w-6" />
                </div>

                <h3 className="mt-3 text-[11px] font-semibold text-[#101D32] transition-colors group-hover:text-white sm:mt-4 sm:text-sm">
                  {industry.name}
                </h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   TESTIMONIALS
========================================================= */

function TestimonialsSection() {
  const testimonials = [
    {
      name: "R. Krishna Murthy",
      role: "IT Manager, Secunderabad",
      text: "Susheen Techno installed a 10 kVA on-line UPS for our server room. Zero downtime in two years. Their AMC service is prompt and professional.",
      rating: 5,
    },
    {
      name: "Dr. Anjali Reddy",
      role: "Clinic Owner, Hyderabad",
      text: "We needed clean power for our medical equipment. The team recommended the right stabilizer and UPS combo. Excellent guidance and fair pricing.",
      rating: 5,
    },
    {
      name: "Suresh Patel",
      role: "Factory Supervisor",
      text: "Their servo stabilizer handles our CNC machines perfectly. Voltage fluctuations are a thing of the past. Highly recommend for industrial use.",
      rating: 5,
    },
  ];

  return (
    <section className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Client Experiences"
            title="What Our Clients Say"
            subtitle="Feedback from customers who have chosen our power solutions."
          />
        </Reveal>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={`delay-${index + 1}`}
              variant="up"
            >
              <div className="h-full border border-[#E9E3D8] bg-white p-5 transition-all duration-300 hover:shadow-xl hover:shadow-[#101D32]/5 sm:p-7">
                <div className="flex items-start justify-between">
                  <Quote className="h-7 w-7 text-[#B88A3B]/50 sm:h-8 sm:w-8" />

                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-3.5 w-3.5 text-[#B88A3B]"
                        fill="currentColor"
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600 sm:mt-6">
                  "{testimonial.text}"
                </p>

                <div className="mt-6 flex items-center gap-3 border-t border-[#EEEAE1] pt-5 sm:mt-7">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-[#101D32] font-bold text-[#E8D5A3] sm:h-11 sm:w-11">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#101D32]">
                      {testimonial.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   FAQ
========================================================= */

function FAQSection() {
  const faqs = [
    {
      q: "Do you provide on-site installation?",
      a: "Yes. Please contact our team to confirm installation availability, site requirements and applicable charges for your location.",
    },
    {
      q: "What warranty do your products carry?",
      a: "Warranty terms vary depending on the product and manufacturer. Please check the specific product warranty details with our team before purchasing.",
    },
    {
      q: "Can you help me choose the right capacity?",
      a: "Absolutely. Share your connected load, required backup time and location. Our team can help you understand the suitable UPS, inverter or battery capacity.",
    },
    {
      q: "Do you offer Annual Maintenance Contracts?",
      a: "Please contact us to discuss maintenance and service requirements for your equipment and location.",
    },
    {
      q: "How can I enquire about product availability?",
      a: "You can contact us by phone, WhatsApp or through our enquiry page. Share the product name and required capacity so our team can assist you.",
    },
    {
      q: "Do you supply to other states?",
      a: "Contact us with your delivery location and product requirements. Our team can confirm availability and delivery possibilities.",
    },
  ];

  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-white py-14 sm:py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Helpful Information"
            title="Frequently Asked Questions"
            subtitle="Find answers to common questions about our products and services."
          />
        </Reveal>

        <div className="mt-9 space-y-3 sm:mt-12">
          {faqs.map((faq, index) => (
            <Reveal
              key={faq.q}
              delay={`delay-${(index % 3) + 1}`}
              variant="up"
            >
              <div
                className={`border transition-colors duration-300 ${
                  open === index
                    ? "border-[#B88A3B]/50 bg-white"
                    : "border-[#E9E3D8] bg-white"
                }`}
              >
                <button
                  onClick={() => setOpen(open === index ? null : index)}
                  aria-expanded={open === index}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-5 sm:px-6 sm:py-5"
                >
                  <span
                    className={`text-xs font-semibold leading-6 sm:text-sm ${
                      open === index
                        ? "text-[#A47B36]"
                        : "text-[#101D32]"
                    }`}
                  >
                    {faq.q}
                  </span>

                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-[#E8D5A3]">
                    {open === index ? (
                      <Minus className="h-4 w-4 text-[#B88A3B]" />
                    ) : (
                      <Plus className="h-4 w-4 text-[#B88A3B]" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    open === index
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-xs leading-7 text-slate-600 sm:px-6 sm:pb-5 sm:text-sm">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   REUSABLE SECTION HEADING
========================================================= */

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <div
        className={`mb-4 flex items-center gap-2.5 sm:mb-5 sm:gap-3 ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        <span className="h-px w-6 bg-[#B88A3B] sm:w-8" />
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#A47B36] sm:text-xs sm:tracking-[0.22em]">
          {eyebrow}
        </span>
        <span className="h-px w-6 bg-[#B88A3B] sm:w-8" />
      </div>

      <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[#101D32] min-[375px]:text-3xl sm:text-4xl md:text-[42px]">
        {title}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-slate-500 sm:mt-5 sm:text-sm md:text-base sm:leading-8">
          {subtitle}
        </p>
      )}
    </div>
  );
}
