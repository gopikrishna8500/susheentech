
import { useState, type ReactNode } from "react";
import type { Product } from "@/lib/supabase";
import { ProductCard } from "@/components/ProductCard";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Gauge,
  ShieldCheck,
  Sun,
  Zap,
  Settings,
} from "lucide-react";

import { useRouter } from "@/lib/router";

// =========================================
// TYPES
// =========================================

type ProductItem = {
  name: string;
  description: string;
  href: string;
  external?: boolean;
  capacities?: string[];
  icon: ReactNode;
  tag?: string;
  image?: string;
};

// =========================================
// PRODUCT IMAGE URLS
// =========================================

const PRODUCT_IMAGES = {
  numaxDOU:
    "https://5.imimg.com/data5/SELLER/Default/2023/11/361560621/LP/HT/LI/2528267/whatsapp-image-2023-11-18-at-2-26-27-pm-500x500.jpeg",

  numaxRTG4:
    "https://www.servershyderabad.in/upload/big/numax-dou-series-rt-g4-1kva-3kva-ups.webp",

  numaxDOU10:
    "https://pub-c8cd941c93a448729d74db28e92d0f8a.r2.dev/migrated-uKwJqsLN5AIlZ7_JSzXBX.png",

  numaxModular:
    "https://5.imimg.com/data5/SELLER/PDFImage/2024/1/374640765/CC/JW/SC/2528267/igbt-online-ups-1000x1000.png",

  numaxNX900:
    "https://5.imimg.com/data5/SELLER/Default/2025/1/478405315/HX/JN/UO/2528267/online-ups-manufacturers-pan-in-hyderabad-numax-1000x1000.jpg",

  numaxNX990:
    "https://5.imimg.com/data5/SELLER/PDFImage/2024/3/402458532/AH/GL/SL/2528267/numax-nx9940-40-kva-three-phase-online-ups-1000x1000.png",

  lentoZector:
    "https://lentoindia.com/storage/blogs/20KVA%20UPS%20Price%20in%20India%20Everything%20You%20Need%20to%20Know%20Before%20Buying.webp",

  lentoOnline:
    "https://lentoindia.com/storage/products/Online%20UPS.webp",

  lentoRector:
    "https://lentoindia.com/storage/products/Online%20UPS.webp",

  alfa:
    "https://d3nut88kxhmnud.cloudfront.net/2023/12/Alfa-3.75VA-TO-5VA-800x800.jpeg",

  mars:
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437401275/ZZ/ZS/VO/75301453/mars-online-solar-pcu-3ph-in-1ph-out-15-240-500x500.jpg",

  star:
    "https://d3nut88kxhmnud.cloudfront.net/2020/08/STAR-Online-Solar-PCU.jpg",

  hbl:
    "https://static1.industrybuying.com/products/electrical/stabilizers-inverters-ups-and-batteries/inverter-battery/ELE.INV.520869563_1692253134366.webp",

  exide:
    "https://nice-power.com/catalog-media/products/product-exide-powersafe-plus-vrla-ups-battery.jpg",

  amaron:
    "https://prasa-pl.com/wp-content/uploads/2022/06/HWS_product.png",

  solarModules:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",

  solarInverter:
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437401275/ZZ/ZS/VO/75301453/mars-online-solar-pcu-3ph-in-1ph-out-15-240-500x500.jpg",

  servoStabilizer:
    "https://www.servokon.com/images/servo-voltage-stabilizer-single-phase-img.png",

  transformer:
    "https://www.zbbtransformer.com/uploadfile/202504/10kVSG%28B%29-30~2500KVAseriesofnon-encapsulatedwindingenvironment-friendlydry-typetransformer.webp",
};

// =========================================
// NUMAX ONLINE UPS PRODUCTS
// =========================================

const onlineUPS: ProductItem[] = [
  {
    name: "DOU Series (RT)LI",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)LI%20(1kVA-3kVA)/69aa7e3645a6df5f838829ba",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU,
  },
  {
    name: "DOU Series",
    description: "1kVA – 10KVA (1:1)",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(1kVA-10KVA)(1%3A1)/67d55a54b7cc770b8b9b1116",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU10,
  },
  {
    name: "DOU Series RT G4",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20RT%20G4(1kVA-3kVA)/67e299aa5271ffb5062d4b45",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxRTG4,
  },
  {
    name: "DOU Series (RT) G4",
    description: "5kVA – 10kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)%20G4%20(5%20kVA~10%20KVA)/67e3b3c9fb768865acc2dc45",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU,
  },
  {
    name: "DOU Series G3",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20G3%20(1kva%20-3kva)/69b9290ce2b2e51a0a377dd3",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxRTG4,
  },
  {
    name: "Online UPS NX900RT G4",
    description: "10kVA – 20kVA (3:1 / 1:1)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20NX900RT%20G4(10-20kVA%20)(3%3A1%2F1%3A1)/67e3d00accaaa5e281341c15",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX900,
  },
  {
    name: "Online UPS 990 G5 RT",
    description: "10kVA – 60kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20990%20G5%20RT(10kVA-60kVA)(3%3A3)/67e4fce5a37d836f3cb5c5f0",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
  {
    name: "Online UPS Nx800",
    description: "10kVA – 30kVA (3:1)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx800%20(10kVA-30kVA)(3%3A1)/67d7caab074542eec10787f4",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx890 A",
    description: "10kVA – 120kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20A(10kVA-120kVA)(3%3A3)/67d7e94be01be48a01cedc94",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx890 B",
    description: "80kVA – 600kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20B(80kVA-600kVA)(3%3A3)/67d7d7d59a7e9062c1bcaac6",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx900 G5",
    description: "10kVA – 20kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx900%20G5(10%20kVA-20%20kVA)(3%3A1%2F1%3A1)%20/67e126a3ee56d2ad7164b75a",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX900,
  },
  {
    name: "Online UPS Nx990 G5",
    description: "10kVA – 60kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx990%20G5(10kVA-60kVA)(3%3A3%2F3%3A1)%20/67e136c2caca99dcb219dfca",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
  {
    name: "Online UPS Nx990 G4",
    description: "40kVA – 200kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20%20Nx990%20G4(40kVA-200%20kVA)(3%3A3)/67e25a7c3b3a83b8f4753b1a",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
];

// =========================================
// LENTO UPS PRODUCTS
// =========================================

const lentoProducts: ProductItem[] = [
  {
    name: "Lento Zector Series",
    description: "Online UPS – 1kVA to 3kVA",
    href: "/products/lento-zector-1-3kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoZector,
  },
  {
    name: "Lento Rector Series",
    description: "Online UPS – 10kVA to 120kVA",
    href: "/products/lento-rector-10-120kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoRector,
  },
  {
    name: "Lento Zector Series",
    description: "Online UPS – 6kVA to 10kVA",
    href: "/products/lento-zector-6-10kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoOnline,
  },
];

// =========================================
// UTL ONLINE SOLAR PCU PRODUCTS
// =========================================

const solarProducts: ProductItem[] = [
  {
    name: "Alfa Online Solar PCU",
    description: "Reliable solar power conversion solution",
    href: "/products/alfa-online-solar-pcu",
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.alfa,
  },
  {
    name: "Mars Online Solar PCU",
    description: "Available in multiple capacity options",
    href: "/products/mars-online-solar-pcu",
    capacities: ["5", "8", "10", "15", "20"],
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.mars,
  },
  {
    name: "Star Online Solar PCU",
    description: "High-capacity solar power solution",
    href: "/products/star-online-solar-pcu",
    capacities: ["30", "40", "50", "60", "80", "100", "120"],
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.star,
  },
];

// =========================================
// BATTERY PRODUCTS
// =========================================

const batteryProducts: ProductItem[] = [
  {
    name: "HBL – VRLA 12V",
    description: "Optimuz Range – Sealed Maintenance-Free Battery",
    href: "/products/hbl-vrla-12v",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.hbl,
  },
  {
    name: "EXIDE – Powersafe Plus",
    description: "VRLA 12V – Sealed Maintenance-Free Battery",
    href: "/products/exide-powersafe-plus",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.exide,
  },
  {
    name: "AMARON QUANTA",
    description: "VRLA 12V – Industrial SMF Battery",
    href: "/products/amaron-quanta",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.amaron,
  },
];

// =========================================
// GET PRODUCT IMAGE
// =========================================

function getProductImage(product: ProductItem): string {
  return product.image || PRODUCT_IMAGES.numaxDOU;
}

// =========================================
// ANIMATED POWER SHOWCASE
// =========================================

function ProductPowerVisual() {
  return (
    <div className="product-showcase relative mx-auto flex min-h-[300px] w-full max-w-[490px] items-center justify-center overflow-hidden rounded-2xl border border-[#E8D5A3]/20 bg-[#101D32] p-4 shadow-2xl sm:min-h-[390px] sm:rounded-[28px] sm:p-8">
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B88A3B]/15 blur-3xl sm:h-64 sm:w-64" />

      <div className="product-energy-ring absolute left-1/2 top-1/2 h-52 w-52 rounded-full border border-dashed border-[#E8D5A3]/30 sm:h-64 sm:w-64" />

      <div className="product-energy-ring-reverse absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-[#E8D5A3]/20 sm:h-48 sm:w-48" />

      <div className="product-power-core relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-[#E8D5A3]/40 bg-[#192B46] shadow-[0_0_55px_rgba(184,138,59,0.2)] sm:h-36 sm:w-36 sm:rounded-[30px]">
        <div className="absolute inset-2 rounded-[23px] border border-white/5" />

        <BatteryCharging className="product-charge-icon h-11 w-11 text-[#E8D5A3] sm:h-14 sm:w-14" />

        <span className="mt-2 text-[9px] font-black tracking-[0.2em] text-white/75 sm:text-[10px] sm:tracking-[0.25em]">
          STPS POWER
        </span>
      </div>

      <div className="product-node product-node-one">
        <Zap className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>UPS SYSTEMS</span>
      </div>

      <div className="product-node product-node-two">
        <BatteryCharging className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>BATTERIES</span>
      </div>

      <div className="product-node product-node-three">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>STABILIZERS</span>
      </div>

      <div className="product-energy-pulse absolute bottom-10 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />

      <div className="product-spark absolute left-[18%] top-[24%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

      <div className="product-spark product-spark-two absolute bottom-[23%] right-[18%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[8px] font-bold tracking-[0.15em] text-white/45 sm:bottom-5 sm:right-6 sm:gap-2 sm:text-[9px] sm:tracking-[0.2em]">
        <Activity className="h-3 w-3 text-[#E8D5A3] sm:h-3.5 sm:w-3.5" />
        POWERING PERFORMANCE
      </div>
    </div>
  );
}

// =========================================
// PRODUCT TILE WITH ENQUIRY AND CART
// =========================================

type ProductTileProps = {
  product: ProductItem;
  onNavigate: (url: string, external?: boolean) => void;
};

function ProductTile({ product, onNavigate }: ProductTileProps) {
  const cartProduct: Product = {
    id: `stps-${product.href}`,
    slug: product.href.startsWith("/products/")
      ? product.href.replace("/products/", "")
      : product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: product.name,
    category: product.tag || "Power Products",
    subcategory: null,
    short_description: product.description,
    long_description: product.description,
    capacity: product.capacities?.length
      ? product.capacities.map((capacity) => `${capacity} kVA`).join(", ")
      : product.description,
    capacity_options: (product.capacities || []).map(
      (capacity) => `${capacity} kVA`
    ),
    specs: [],
    image_url: getProductImage(product),
    featured: false,
    display_order: 0,
  };

  return (
    <ProductCard
      product={cartProduct}
      onViewProduct={() => onNavigate(product.href, product.external)}
    />
  );
}

// =========================================
// CATEGORY TILE WITH PRODUCT IMAGE
// =========================================

type CategoryTileProps = {
  title: string;
  description: string;
  href: string;
  icon: ReactNode;
  label: string;
  image?: string;
  onNavigate: (url: string, external?: boolean) => void;
};

function CategoryTile({
  title,
  description,
  href,
  icon,
  label,
  image,
  onNavigate,
}: CategoryTileProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-[#101D32]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#B88A3B]/50 hover:shadow-xl">
      <div className="relative h-52 overflow-hidden bg-[#101D32]">
        {image && !imageFailed ? (
          <img
            src={image}
            alt={`${title} product`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#E8D5A3]">
            <div className="flex h-24 w-24 items-center justify-center rounded-3xl border border-[#E8D5A3]/20 bg-white/5">
              {icon}
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/80 via-transparent to-transparent" />

        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/20 bg-[#101D32]/70 px-3 py-2 text-xs font-bold text-white backdrop-blur-sm">
          {icon}
          {label}
        </div>
      </div>

      <div className="relative p-5 sm:p-6">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#B88A3B]/10 transition-transform duration-500 group-hover:scale-150" />

        <div className="relative">
          <span className="inline-flex rounded-full bg-[#B88A3B]/10 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-[#9A702D]">
            {label}
          </span>

          <h3 className="mt-3 text-xl font-black text-[#101D32]">
            {title}
          </h3>

          <p className="mt-2 min-h-[72px] text-xs leading-6 text-[#192B46]/60 sm:text-sm">
            {description}
          </p>

          <button
            type="button"
            onClick={() => onNavigate(href)}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#101D32] px-4 py-3 text-xs font-extrabold text-[#E8D5A3] transition hover:bg-[#B88A3B]"
          >
            Explore Products
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

// =========================================
// SECTION HEADING
// =========================================

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
};

function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-7 sm:mb-9">
      <div className="mb-3 flex items-center gap-2 text-[#B88A3B]">
        {icon}

        <span className="text-[9px] font-black uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em]">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-2xl font-black tracking-tight text-[#101D32] sm:text-3xl md:text-4xl">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

// =========================================
// PRODUCTS PAGE
// =========================================

export function ProductsPage() {
  const { navigate } = useRouter();

  const [activeCategory, setActiveCategory] = useState("All");

  // STPS WHATSAPP NUMBER
  const WHATSAPP_NUMBER = "919701803035";

  // OPEN WHATSAPP WITH PREFILLED MESSAGE
  const openWhatsApp = (message: string) => {
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const go = (url: string, external = false) => {
    if (external || url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    navigate(url);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const categories = [
    "All",
    "UPS",
    "Batteries",
    "Solar",
    "Stabilizers & Transformers",
  ];

  const showUPS = activeCategory === "All" || activeCategory === "UPS";

  const showBatteries =
    activeCategory === "All" || activeCategory === "Batteries";

  const showSolar = activeCategory === "All" || activeCategory === "Solar";

  const showStabilizers =
    activeCategory === "All" ||
    activeCategory === "Stabilizers & Transformers";

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F7F5F0] pb-14 pt-24 sm:pb-20 sm:pt-28">
      {/* HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:py-20">
        <div className="grid min-w-0 items-center gap-9 sm:gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#B88A3B]/30 bg-white px-3 py-2 text-[9px] font-black tracking-[0.16em] text-[#B88A3B] shadow-sm sm:px-4 sm:text-[10px] sm:tracking-[0.22em]">
              <Zap className="h-3.5 w-3.5 shrink-0" />
              HOUSE OF POWER DEVICES
            </span>

            <h1 className="mt-5 text-3xl font-black leading-[1.12] tracking-tight text-[#101D32] min-[375px]:text-4xl sm:mt-7 sm:text-5xl lg:text-6xl">
              We Are Dealing With
              <span className="mt-2 block text-[#B88A3B]">
                Complete Power Solutions
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#192B46]/65 sm:mt-6 sm:text-base sm:leading-8">
              Explore our complete range of power solutions, including
              Numax Online UPS, Lento UPS, UTL Online Solar PCU,
              industrial batteries, solar modules, solar inverters,
              servo stabilizers and transformers. Find reliable
              solutions for your residential, commercial and
              industrial power requirements.
            </p>

            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("product-categories")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#101D32] px-5 py-3.5 text-sm font-extrabold text-[#E8D5A3] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88A3B] min-[420px]:w-auto sm:px-6 sm:py-4"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </button>

              {/* WHATSAPP ENQUIRY BUTTON */}
              <button
                type="button"
                onClick={() =>
                  openWhatsApp(
                    [
                      "Hello Susheen Techno Power Systems,",
                      "",
                      "I would like to know more about your products and power solutions.",
                      "",
                      "Please share the product details, pricing and available options.",
                      "",
                      "Thank you.",
                    ].join("\n")
                  )
                }
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#101D32]/15 bg-white px-5 py-3.5 text-sm font-extrabold text-[#101D32] transition-all duration-300 hover:border-[#B88A3B] hover:text-[#B88A3B] min-[420px]:w-auto sm:px-6 sm:py-4"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-10 sm:grid-cols-3 sm:gap-4">
              <div className="flex min-w-0 items-center gap-2">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Quality Products
                </span>
              </div>

              <div className="flex min-w-0 items-center gap-2">
                <Zap className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Reliable Power
                </span>
              </div>

              <div className="col-span-2 flex min-w-0 items-center gap-2 sm:col-span-1">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Expert Support
                </span>
              </div>
            </div>
          </div>

          <div className="w-full min-w-0">
            <ProductPowerVisual />
          </div>
        </div>
      </section>

      {/* PRODUCT CATEGORY FILTER */}
      <section
        id="product-categories"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:scroll-mt-28 sm:px-6 sm:py-10"
      >
        <div className="mb-8 text-center sm:mb-10">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#B88A3B] sm:text-[10px] sm:tracking-[0.22em]">
            Our Product Range
          </span>

          <h2 className="mt-3 text-2xl font-black text-[#101D32] min-[375px]:text-3xl sm:text-4xl">
            Explore Our Products
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:mt-4 sm:text-sm">
            Discover the right power solution for your home,
            business or industrial requirements.
          </p>
        </div>

        {/* CATEGORY BUTTONS */}
        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-14 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-10 rounded-xl px-3.5 py-2.5 text-[11px] font-extrabold transition-all duration-300 sm:px-5 sm:py-3 sm:text-xs ${
                activeCategory === category
                  ? "bg-[#101D32] text-[#E8D5A3] shadow-lg"
                  : "border border-[#101D32]/10 bg-white text-[#192B46] hover:border-[#B88A3B] hover:text-[#B88A3B]"
              }`}
            >
              {category === "All" ? "All Products" : category}
            </button>
          ))}
        </div>

        {/* 1. UPS SECTION */}
        {showUPS && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Power Backup Solutions"
              title="1. UPS Systems"
              description="Explore our complete range of UPS solutions, including Numax Online UPS, Lento UPS and UTL Online Solar PCU systems."
              icon={<Zap className="h-4 w-4" />}
            />

            <div className="mb-10">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-black text-[#101D32]">
                <span className="text-[#B88A3B]">1.1</span>
                Numax Online UPS
              </h3>

              <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {onlineUPS.map((product) => (
                  <ProductTile
                    key={product.href}
                    product={product}
                    onNavigate={go}
                  />
                ))}
              </div>
            </div>

            <div className="mb-10">
              <h3 className="mb-5 flex items-center gap-2 text-lg font-black text-[#101D32]">
                <span className="text-[#B88A3B]">1.2</span>
                Lento UPS
              </h3>

              <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {lentoProducts.map((product) => (
                  <ProductTile
                    key={product.href}
                    product={product}
                    onNavigate={go}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-5 flex items-center gap-2 text-lg font-black text-[#101D32]">
                <span className="text-[#B88A3B]">1.3</span>
                UTL Online Solar PCU
              </h3>

              <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {solarProducts.map((product) => (
                  <ProductTile
                    key={product.href}
                    product={product}
                    onNavigate={go}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 2. BATTERIES */}
        {showBatteries && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Energy Storage Solutions"
              title="2. Batteries"
              description="Explore our industrial battery range for UPS backup and dependable energy storage applications."
              icon={<BatteryCharging className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {batteryProducts.map((product) => (
                <ProductTile
                  key={product.href}
                  product={product}
                  onNavigate={go}
                />
              ))}
            </div>
          </section>
        )}

        {/* 3. SOLAR */}
        {showSolar && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Renewable Energy Solutions"
              title="3. Solar Products"
              description="Discover our solar modules and solar inverters for residential, commercial and industrial renewable energy applications."
              icon={<Sun className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <CategoryTile
                title="Solar Modules"
                description="Explore solar modules for renewable energy generation and solar power installations."
                href="/products/solar-modules"
                icon={<Sun className="h-6 w-6" />}
                label="Solar Energy"
                image={PRODUCT_IMAGES.solarModules}
                onNavigate={go}
              />

              <CategoryTile
                title="Solar Inverters"
                description="Explore solar inverter solutions for converting solar energy into usable electrical power."
                href="/products/solar-inverters"
                icon={<Zap className="h-6 w-6" />}
                label="Solar Inverters"
                image={PRODUCT_IMAGES.solarInverter}
                onNavigate={go}
              />
            </div>
          </section>
        )}

        {/* 4. STABILIZERS & TRANSFORMERS */}
        {showStabilizers && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Electrical Power Solutions"
              title="4. Stabilizers & Transformers"
              description="Explore voltage regulation and transformer solutions for residential, commercial and industrial applications."
              icon={<Settings className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <CategoryTile
                title="Servo Stabilizers"
                description="Explore residential, air-cooled and oil-cooled servo stabilizer solutions."
                href="/products/servo-stabilizers"
                icon={<Settings className="h-6 w-6" />}
                label="Voltage Protection"
                image={PRODUCT_IMAGES.servoStabilizer}
                onNavigate={go}
              />

              <CategoryTile
                title="Transformers"
                description="Explore isolation, control and power transformer solutions."
                href="/products/transformers"
                icon={<Activity className="h-6 w-6" />}
                label="Power Distribution"
                image={PRODUCT_IMAGES.transformer}
                onNavigate={go}
              />
            </div>
          </section>
        )}
      </section>

      {/* WHY CHOOSE US */}
      {activeCategory === "All" && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="overflow-hidden rounded-2xl bg-[#101D32] p-5 shadow-xl sm:rounded-[28px] sm:p-8 md:p-12">
            <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-2">
              <div className="min-w-0">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#B88A3B] sm:text-[10px] sm:tracking-[0.22em]">
                  Why Choose Us
                </span>

                <h2 className="mt-4 text-2xl font-black leading-tight text-white min-[375px]:text-3xl sm:text-4xl">
                  Your Trusted Partner for
                  <span className="block text-[#E8D5A3]">
                    Power Solutions
                  </span>
                </h2>

                <p className="mt-4 text-xs leading-7 text-white/60 sm:mt-5 sm:text-sm sm:leading-8">
                  Susheen Techno Power Systems provides power
                  protection and energy solutions for a wide range
                  of applications. We focus on dependable products,
                  suitable solutions and customer support.
                </p>

                <button
                  type="button"
                  onClick={() => go("/about")}
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-5 py-3.5 text-sm font-extrabold text-[#101D32] transition-all duration-300 hover:-translate-y-1 hover:bg-white min-[420px]:w-auto sm:mt-8 sm:px-6 sm:py-4"
                >
                  About Our Company
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <Zap className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Power Protection
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Solutions for reliable power continuity.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <BatteryCharging className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Battery Solutions
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Dependable energy storage options.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <Gauge className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Performance
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Products for different power requirements.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <ShieldCheck className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Customer Support
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Assistance in choosing suitable solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BOTTOM ENQUIRY CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-4">
        <div className="rounded-2xl border border-[#B88A3B]/20 bg-white px-5 py-9 text-center shadow-sm sm:rounded-[28px] sm:px-12 sm:py-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#101D32] text-[#E8D5A3] sm:h-14 sm:w-14">
            <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>

          <h2 className="mt-5 text-xl font-black leading-tight text-[#101D32] min-[375px]:text-2xl sm:mt-6 sm:text-3xl">
            Looking for the Right Power Solution?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:mt-4 sm:text-sm">
            Tell us about your requirements. Our team can help you find
            the right UPS, solar, servo stabilizer, transformer or
            battery solution for your application.
          </p>

          {/* WHATSAPP ENQUIRY BUTTON */}
          <button
            type="button"
            onClick={() =>
              openWhatsApp(
                [
                  "Hello Susheen Techno Power Systems,",
                  "",
                  "I am looking for a suitable power solution for my requirements.",
                  "",
                  "Please help me with product recommendations, pricing and quotations.",
                  "",
                  "Thank you.",
                ].join("\n")
              )
            }
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#101D32] px-6 py-3.5 text-sm font-extrabold text-[#E8D5A3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88A3B] min-[420px]:w-auto sm:mt-8 sm:px-7 sm:py-4"
          >
            Send An Enquiry
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ANIMATION STYLES */}
      <style>{`
        .product-energy-ring {
          animation: productRingRotate 18s linear infinite;
          transform-origin: center;
        }

        .product-energy-ring-reverse {
          animation: productRingRotateReverse 13s linear infinite;
          transform-origin: center;
        }

        .product-power-core {
          animation: productCoreFloat 4s ease-in-out infinite;
        }

        .product-charge-icon {
          animation: productChargePulse 2s ease-in-out infinite;
        }

        .product-node {
          position: absolute;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 10px;
          border: 1px solid rgba(232, 213, 163, 0.3);
          border-radius: 12px;
          background: rgba(25, 43, 70, 0.94);
          color: white;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.1em;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
          white-space: nowrap;
          animation: productNodeFloat 4s ease-in-out infinite;
        }

        .product-node-one {
          top: 16%;
          left: 3%;
        }

        .product-node-two {
          right: 3%;
          top: 43%;
          animation-delay: 0.8s;
        }

        .product-node-three {
          bottom: 15%;
          left: 5%;
          animation-delay: 1.5s;
        }

        .product-energy-pulse {
          animation: productEnergyPulse 2.5s ease-in-out infinite;
        }

        .product-spark {
          animation: productSpark 2s ease-in-out infinite;
        }

        .product-spark-two {
          animation-delay: 1s;
        }

        @keyframes productRingRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes productRingRotateReverse {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(-360deg);
          }
        }

        @keyframes productCoreFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes productChargePulse {
          0%, 100% {
            opacity: 0.8;
            filter: drop-shadow(0 0 2px rgba(232, 213, 163, 0.2));
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 12px rgba(232, 213, 163, 0.9));
          }
        }

        @keyframes productNodeFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes productEnergyPulse {
          0%, 100% {
            opacity: 0.2;
            transform: translateX(-50%) scaleX(0.7);
          }
          50% {
            opacity: 0.9;
            transform: translateX(-50%) scaleX(1);
          }
        }

        @keyframes productSpark {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.7);
            box-shadow: 0 0 0 rgba(232, 213, 163, 0);
          }
          50% {
            opacity: 1;
            transform: scale(1.4);
            box-shadow: 0 0 15px rgba(232, 213, 163, 0.9);
          }
        }

        @media (min-width: 481px) {
          .product-node {
            gap: 9px;
            padding: 12px 15px;
            font-size: 9px;
            letter-spacing: 0.12em;
          }

          .product-node-one {
            left: 5%;
          }

          .product-node-two {
            right: 4%;
          }

          .product-node-three {
            left: 9%;
          }
        }

        @media (max-width: 360px) {
          .product-node {
            gap: 5px;
            padding: 7px 8px;
            font-size: 7px;
          }

          .product-node svg {
            width: 13px;
            height: 13px;
          }

          .product-showcase {
            min-height: 280px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-energy-ring,
          .product-energy-ring-reverse,
          .product-power-core,
          .product-charge-icon,
          .product-node,
          .product-energy-pulse,
          .product-spark {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}
