import {
  Download,
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  Settings,
  Server,
  Building2,
  HeartPulse,
  Factory,
  Network,
  BatteryCharging,
} from "lucide-react";

import { site } from "@/lib/site";

// =========================================
// BROCHURE
// =========================================

const brochureUrl =
  "https://lentoindia.com/storage/products/Rector%20series%20(10kVA%20~%20120kVA)_compressed.pdf";

// =========================================
// AVAILABLE MODELS
// =========================================

const models = [
  {
    model: "Rector 10L",
    kva: "10 kVA",
    kw: "8 kW",
    net: "158 kg",
    gross: "200 kg",
  },
  {
    model: "Rector 15L",
    kva: "15 kVA",
    kw: "12 kW",
    net: "165 kg",
    gross: "207 kg",
  },
  {
    model: "Rector 20L",
    kva: "20 kVA",
    kw: "16 kW",
    net: "175 kg",
    gross: "217 kg",
  },
  {
    model: "Rector 30L",
    kva: "30 kVA",
    kw: "24 kW",
    net: "210 kg",
    gross: "252 kg",
  },
  {
    model: "Rector 40L",
    kva: "40 kVA",
    kw: "32 kW",
    net: "260 kg",
    gross: "302 kg",
  },
  {
    model: "Rector 60L",
    kva: "60 kVA",
    kw: "48 kW",
    net: "460 kg",
    gross: "480 kg",
  },
  {
    model: "Rector 80L",
    kva: "80 kVA",
    kw: "64 kW",
    net: "590 kg",
    gross: "620 kg",
  },
  {
    model: "Rector 100L",
    kva: "100 kVA",
    kw: "80 kW",
    net: "630 kg",
    gross: "660 kg",
  },
  {
    model: "Rector 120L",
    kva: "120 kVA",
    kw: "96 kW",
    net: "690 kg",
    gross: "720 kg",
  },
];

// =========================================
// KEY FEATURES
// =========================================

const features = [
  "Online double-conversion with full DSP control",
  "IGBT inverter with output isolation transformer",
  "100% unbalanced load capability",
  "Output power factor 0.9",
  "Generator compatible",
  "Supports auto-restart when mains power is restored",
  "ECO mode operation for energy saving",
  "Superior protection",
  "7-inch LCD touch screen with user-friendly human-machine interface",
  "Intelligent self-diagnosing function with fault protection and history records storage",
  "High MTBF (>200,000 hours)",
  "Low MTTR (<0.5 hours)",
  "Standard emergency power off function (EPO)",
  "Standard RS232, RS485 and dry contacts communication port",
  "Optional SNMP communication card",
  "Optional N+X redundancy parallel up to 6 units",
  "Optional input filter to improve input power factor",
];

// =========================================
// APPLICATIONS
// =========================================

const applications = [
  {
    title: "Data Centers",
    description:
      "Reliable backup for servers, data centers and IT infrastructure.",
    icon: Server,
  },
  {
    title: "Telecom & Networks",
    description:
      "Power protection for telecom exchanges and communication networks.",
    icon: Network,
  },
  {
    title: "Hospitals",
    description:
      "Backup power for hospitals, medical equipment and critical care units.",
    icon: HeartPulse,
  },
  {
    title: "Banking & Finance",
    description:
      "Power continuity for banking systems, financial institutions and ATM networks.",
    icon: Building2,
  },
  {
    title: "Industrial Plants",
    description:
      "Suitable for industrial plants, manufacturing and automation systems.",
    icon: Factory,
  },
  {
    title: "Critical Equipment",
    description:
      "Protection for sensitive electronic equipment and mission-critical loads.",
    icon: Activity,
  },
];

// =========================================
// TECHNICAL SPECIFICATIONS
// =========================================

const specifications = [
  {
    category: "INPUT",
    icon: Zap,
    rows: [
      ["Input wiring", "Three-phase five-wire (3 Φ + N + PE)"],
      ["Rated voltage", "380 / 400 / 415 Vac"],
      ["Voltage range", "285 ~ 475V"],
      ["Rated frequency", "50 / 60 Hz"],
      ["Frequency range", "(50 / 60) ± 5 Hz"],
      ["Power factor", "≥ 0.95 (with filter)"],
      [
        "Delayed start of rectifier",
        "10 seconds (1 ~ 300 seconds settable)",
      ],
      ["Bypass voltage range", "±20% (settable)"],
    ],
  },
  {
    category: "OUTPUT",
    icon: Activity,
    rows: [
      ["Output wiring", "Three-phase five-wire (3 Φ + N + PE)"],
      ["Rated voltage", "380 / 400 / 415 Vac"],
      ["Output voltage regulation", "±1%"],
      [
        "Output frequency regulation",
        "50 / 60 Hz ± 0.1% in battery mode",
      ],
      ["Waveform", "Sinusoidal"],
      ["Output power factor", "0.9"],
      [
        "Voltage distortion (THDv)",
        "≤ 1% (linear load), ≤ 5% (non-linear load)",
      ],
      ["Crest factor", "3:1"],
      [
        "Overload",
        "105% ~ 110% for 60 min; 110% ~ 125% for 10 min",
      ],
    ],
  },
  {
    category: "BATTERIES",
    icon: BatteryCharging,
    rows: [
      [
        "DC voltage",
        "Lead acid battery: 360 Vdc; Lithium iron phosphate battery: 384 Vdc",
      ],
      [
        "Lead acid battery configuration 1",
        "12 V × 30 pcs (supports 28 ~ 32 pcs)",
      ],
      [
        "Lead acid battery configuration 2",
        "2 V × 180 pcs (supports 168 ~ 192 pcs)",
      ],
      [
        "Lithium battery configuration",
        "3.2 V × 120 pcs (supports 112 / 120 pcs)",
      ],
      [
        "Charging current",
        "Charging rate × battery capacity × number of battery groups (settable)",
      ],
    ],
  },
  {
    category: "SYSTEM",
    icon: Settings,
    rows: [
      [
        "Efficiency",
        "Online mode: Max. 93%; ECO mode: ≥ 98%",
      ],
      ["Maximum parallel connections", "6"],
      [
        "Protections",
        "Short-circuit, overload, overvoltage, undervoltage, low battery, overtemperature and fan failure",
      ],
      [
        "Communications",
        "RS232 / RS485 / dry contacts (standard); SNMP (optional)",
      ],
      ["EMI", "EN62040-2"],
      [
        "EMS",
        "IEC61000-4-2 (ESD), IEC61000-4-3 (RS), IEC61000-4-4 (EFT), IEC61000-4-5 (surge)",
      ],
    ],
  },
  {
    category: "OTHERS",
    icon: ShieldCheck,
    rows: [
      ["Operating temperature", "0 ~ 40°C"],
      ["Storage temperature", "-25°C ~ 55°C (without batteries)"],
      ["Relative humidity", "0 ~ 95% (non-condensing)"],
      [
        "Altitude",
        "≤ 1000 m (derating 1% for each additional 100 m)",
      ],
      ["IP rating", "IP20"],
      ["Noise level at 1 m", "65 dB"],
    ],
  },
];

// =========================================
// MAIN COMPONENT
// =========================================

export function LentoRector10To120KVA() {
  const enquiryEmail = site.emails[0];

  const enquiryUrl = `mailto:${enquiryEmail}?subject=${encodeURIComponent(
    "Enquiry for Lento Rector Series Online UPS 10 kVA - 120 kVA"
  )}&body=${encodeURIComponent(
    "Hello,\n\nI am interested in the Lento Rector Series Online UPS (10 kVA - 120 kVA). Please share product details, specifications and pricing.\n\nThank you."
  )}`;

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#101D32] via-[#192B46] to-[#263B58] pt-[125px]">

        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full border-[45px] border-[#B88A3B]/10" />

        <div className="absolute -bottom-28 left-1/3 h-72 w-72 rounded-full bg-[#B88A3B]/10 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#B88A3B] to-transparent" />

        <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          {/* Breadcrumb */}

          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60 sm:text-sm">

            <a href="/" className="transition hover:text-[#E8D5A3]">
              Home
            </a>

            <ChevronRight className="h-4 w-4" />

            <a
              href="/products"
              className="transition hover:text-[#E8D5A3]"
            >
              Products
            </a>

            <ChevronRight className="h-4 w-4" />

            <span>UPS</span>

            <ChevronRight className="h-4 w-4" />

            <span className="font-bold text-[#E8D5A3]">
              Lento Rector Series
            </span>

          </div>

          <div className="max-w-5xl">

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#B88A3B]/40 bg-[#B88A3B]/10 px-4 py-2">

              <Zap className="h-4 w-4 text-[#E8D5A3]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E8D5A3] sm:text-sm">
                Lento Online UPS
              </span>

            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              RECTOR
              <span className="block text-[#E8D5A3]">
                SERIES
              </span>
            </h1>

            <p className="mt-5 text-lg font-bold uppercase tracking-[0.12em] text-white/80 sm:text-xl">
              Online UPS (10 kVA - 120 kVA)
            </p>

            <p className="mt-6 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
              Advanced three-phase online double-conversion UPS systems
              engineered for critical power protection, high reliability
              and demanding industrial applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              {[
                "10 kVA - 120 kVA",
                "Online Double Conversion",
                "Three Phase",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-bold text-white"
                >
                  {item}
                </span>
              ))}

            </div>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <a
                href={enquiryUrl}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:w-auto sm:text-base"
              >
                <BatteryCharging className="h-5 w-5" />
                Enquire Now
              </a>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 sm:w-auto sm:text-base"
              >
                <Download className="h-5 w-5 text-[#E8D5A3]" />
                Download Brochure
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          BREADCRUMB BAR
      ========================================= */}

      <div className="border-b border-[#101D32]/10 bg-[#F7F5F0]">

        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-5 py-4 text-xs font-semibold text-gray-500 sm:px-8 sm:text-sm lg:px-12">

          <a href="/" className="transition hover:text-[#B88A3B]">
            Home
          </a>

          <ChevronRight className="h-3.5 w-3.5" />

          <a
            href="/products"
            className="transition hover:text-[#B88A3B]"
          >
            Products
          </a>

          <ChevronRight className="h-3.5 w-3.5" />

          <span className="font-bold text-[#101D32]">
            Lento Rector Series
          </span>

        </div>

      </div>

      {/* =========================================
          PRODUCT INTRODUCTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-10">

          <span className="inline-flex items-center gap-2 rounded-r-lg border-l-4 border-[#B88A3B] bg-[#101D32] px-6 py-3 text-white">

            <Zap className="h-5 w-5 text-[#E8D5A3]" />

            <span className="text-lg font-extrabold tracking-wide">
              Lento Rector Series
            </span>

          </span>

        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* PRODUCT IMAGE */}

          <div className="relative min-w-0">

            <div className="absolute inset-5 rounded-3xl bg-[#B88A3B]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#101D32]/10 bg-[#F7F8FA] p-5 shadow-[0_15px_55px_rgba(16,29,50,0.08)] sm:p-8">

              <div className="flex min-h-[280px] items-center justify-center sm:min-h-[420px]">

                <img
                  src="/images/lento-rector-10-120kva.webp"
                  alt="Lento Rector Series Online UPS 10 kVA to 120 kVA"
                  className="h-auto max-h-[470px] w-full object-contain"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />

              </div>

              <div className="mt-5 border-t border-[#101D32]/10 pt-5">

                <h3 className="text-2xl font-black text-[#101D32] sm:text-3xl">
                  LENTO RECTOR
                </h3>

                <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-[#B88A3B]">
                  Three Phase Online UPS
                </p>

                <a
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#101D32] px-6 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:bg-[#192B46] sm:w-auto"
                >
                  <Download className="h-5 w-5 text-[#E8D5A3]" />
                  Download Product Brochure
                </a>

              </div>

            </div>
          </div>

          {/* PRODUCT DESCRIPTION */}

          <div className="min-w-0">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Advanced Power Protection
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#101D32] sm:text-4xl lg:text-5xl">
              LENTO
              <span className="block text-[#B88A3B]">
                RECTOR SERIES
              </span>
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <div className="mt-7 space-y-5 text-justify text-base leading-8 text-[#475569] sm:text-[17px]">

              <p>
                RECTOR series UPS is an intelligent three-phase in
                three-phase out uninterruptible power supply. It adopts
                double-transform high-frequency PWM and high-performance
                digital control technique (DSP), with perfect protection,
                superior network management function, reasonable
                man-machine interface and a series of precision design.
              </p>

              <p>
                Designed to meet the high reliability requirements of
                uninterruptible power supply systems, the Rector Series
                integrates reliability, safety and maintainability
                characteristics for demanding power backup applications.
              </p>

            </div>

            {/* METRIC CARDS */}

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">

              {[
                {
                  icon: Zap,
                  value: "10-120 kVA",
                  label: "Capacity",
                },
                {
                  icon: Activity,
                  value: "0.9",
                  label: "Output Power Factor",
                },
                {
                  icon: Settings,
                  value: "6 Units",
                  label: "Maximum Parallel",
                },
                {
                  icon: ShieldCheck,
                  value: "3 Phase",
                  label: "Input & Output",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="rounded-xl border border-[#101D32]/10 bg-[#F7F8FA] p-4 transition-all duration-300 hover:border-[#B88A3B]/50 sm:p-5"
                  >

                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#101D32]">
                      <Icon className="h-5 w-5 text-[#E8D5A3]" />
                    </span>

                    <h3 className="mt-4 text-lg font-black text-[#101D32] sm:text-xl">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-xs font-semibold leading-5 text-gray-500 sm:text-sm">
                      {item.label}
                    </p>

                  </div>
                );
              })}

            </div>

            <a
              href={enquiryUrl}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#101D32] px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#192B46] sm:w-auto sm:text-base"
            >
              Enquire About This UPS
              <ChevronRight className="h-5 w-5 text-[#E8D5A3]" />
            </a>

          </div>

        </div>
      </section>

      {/* =========================================
          KEY FEATURES
      ========================================= */}

      <section className="bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-12 text-center">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Technology & Performance
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
              Key
              <span className="text-[#B88A3B]"> Features</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Designed with advanced power conversion technology and
              intelligent control features for dependable operation.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature, index) => (
              <div
                key={index}
                className="group flex min-w-0 items-start gap-4 rounded-xl border border-[#101D32]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B]/50 hover:shadow-lg"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10 transition-colors group-hover:bg-[#101D32]">

                  <ShieldCheck className="h-5 w-5 text-[#B88A3B] group-hover:text-[#E8D5A3]" />

                </span>

                <p className="text-sm font-semibold leading-7 text-[#192B46]">
                  {feature}
                </p>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =========================================
          AVAILABLE MODELS
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-10">

          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
            Model Selection
          </span>

          <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
            Available
            <span className="text-[#B88A3B]"> Models</span>
          </h2>

          <div className="mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            Explore the Lento Rector Series models available across
            different power capacities.
          </p>

        </div>

        <div className="overflow-hidden rounded-2xl border border-[#101D32]/10 shadow-sm">

          <div className="flex items-center justify-between gap-3 bg-[#101D32] px-5 py-5 sm:px-7">

            <div>
              <h3 className="text-lg font-extrabold text-white sm:text-xl">
                Rector Series Model Details
              </h3>

              <p className="mt-1 text-xs text-white/60 sm:text-sm">
                10 kVA to 120 kVA
              </p>
            </div>

            <span className="hidden rounded-lg bg-[#B88A3B]/20 px-4 py-2 text-xs font-bold text-[#E8D5A3] sm:inline-block">
              9 Models
            </span>

          </div>

          {/* Desktop / Tablet Table */}

          <div className="hidden overflow-x-auto md:block">

            <table className="w-full min-w-[750px] border-collapse text-left">

              <thead className="bg-[#F7F5F0]">

                <tr>
                  {[
                    "Model",
                    "Capacity",
                    "Rated Power",
                    "Net Weight",
                    "Gross Weight",
                  ].map((heading) => (
                    <th
                      key={heading}
                      className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#101D32]"
                    >
                      {heading}
                    </th>
                  ))}
                </tr>

              </thead>

              <tbody>

                {models.map((model, index) => (
                  <tr
                    key={model.model}
                    className={`border-t border-[#101D32]/10 transition hover:bg-[#B88A3B]/[0.06] ${
                      index % 2 === 0 ? "bg-white" : "bg-[#F9FAFB]"
                    }`}
                  >

                    <td className="whitespace-nowrap px-6 py-5 text-sm font-extrabold text-[#101D32]">
                      {model.model}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-sm font-bold text-[#B88A3B]">
                      {model.kva}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-sm font-semibold text-[#475569]">
                      {model.kw}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-sm font-semibold text-[#475569]">
                      {model.net}
                    </td>

                    <td className="whitespace-nowrap px-6 py-5 text-sm font-semibold text-[#475569]">
                      {model.gross}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          {/* Mobile Model Cards */}

          <div className="grid grid-cols-1 gap-3 bg-[#F7F8FA] p-4 md:hidden">

            {models.map((model) => (
              <div
                key={model.model}
                className="rounded-xl border border-[#101D32]/10 bg-white p-5"
              >

                <div className="flex items-center justify-between gap-3 border-b border-[#101D32]/10 pb-4">

                  <h4 className="text-base font-extrabold text-[#101D32]">
                    {model.model}
                  </h4>

                  <span className="rounded-lg bg-[#B88A3B]/10 px-3 py-2 text-sm font-extrabold text-[#A4782E]">
                    {model.kva}
                  </span>

                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      Rated Power
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#192B46]">
                      {model.kw}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      Net Weight
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#192B46]">
                      {model.net}
                    </p>
                  </div>

                  <div className="col-span-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                      Gross Weight
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#192B46]">
                      {model.gross}
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

        <p className="mt-5 text-xs leading-6 text-gray-500">
          Weights are as specified in the supplied Lento Rector Series brochure.
        </p>

      </section>

      {/* =========================================
          TECHNICAL SPECIFICATIONS
      ========================================= */}

      <section className="bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-12 text-center">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Technical Information
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
              Technical
              <span className="text-[#B88A3B]"> Specifications</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Detailed input, output, battery, system and environmental
              specifications of the Lento Rector Series.
            </p>

          </div>

          <div className="space-y-6">

            {specifications.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.category}
                  className="overflow-hidden rounded-2xl border border-[#101D32]/10 bg-white shadow-sm"
                >

                  {/* CATEGORY HEADER */}

                  <div className="flex items-center gap-4 bg-[#101D32] px-5 py-5 sm:px-7">

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B88A3B]/20">
                      <Icon className="h-5 w-5 text-[#E8D5A3]" />
                    </span>

                    <div>
                      <h3 className="text-lg font-extrabold tracking-wide text-white">
                        {section.category}
                      </h3>

                      <p className="mt-1 text-xs text-white/50">
                        Technical specifications
                      </p>
                    </div>

                  </div>

                  {/* RESPONSIVE SPECIFICATION ROWS */}

                  <div className="divide-y divide-[#101D32]/10">

                    {section.rows.map(([label, value]) => (
                      <div
                        key={label}
                        className="grid grid-cols-1 gap-2 px-5 py-4 sm:grid-cols-[minmax(190px,0.8fr)_minmax(0,1.5fr)] sm:gap-6 sm:px-7"
                      >

                        <p className="text-xs font-extrabold uppercase tracking-wide text-[#B88A3B] sm:text-sm">
                          {label}
                        </p>

                        <p className="min-w-0 break-words text-sm font-medium leading-7 text-[#334155]">
                          {value}
                        </p>

                      </div>
                    ))}

                  </div>

                </div>
              );
            })}

          </div>

          <div className="mt-8 rounded-xl border border-[#B88A3B]/30 bg-white p-5 sm:p-6">

            <div className="flex items-start gap-3">

              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#B88A3B]" />

              <p className="text-xs leading-7 text-gray-500 sm:text-sm">
                Specifications are reproduced from the supplied Rector
                Series brochure. Please confirm the final model
                configuration with the manufacturer before ordering.
                All specifications are subject to change without notice.
              </p>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================
          APPLICATIONS
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-12 text-center">

          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
            Industry Solutions
          </span>

          <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
            Product
            <span className="text-[#B88A3B]"> Applications</span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
            The Rector Series provides reliable power protection for
            critical operations across multiple industries.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {applications.map((application, index) => {
            const Icon = application.icon;

            return (
              <div
                key={index}
                className="group rounded-2xl border border-[#101D32]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B]/50 hover:shadow-[0_15px_40px_rgba(16,29,50,0.08)] sm:p-7"
              >

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#101D32] transition-colors group-hover:bg-[#B88A3B]">

                  <Icon className="h-6 w-6 text-[#E8D5A3] transition-colors group-hover:text-white" />

                </div>

                <h3 className="mt-5 text-lg font-extrabold text-[#101D32]">
                  {application.title}
                </h3>

                <div className="mt-3 h-1 w-10 rounded-full bg-[#B88A3B] transition-all duration-300 group-hover:w-16" />

                <p className="mt-4 text-sm leading-7 text-gray-500">
                  {application.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* =========================================
          FINAL ENQUIRY SECTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 pb-14 sm:px-8 lg:px-12 lg:pb-20">

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101D32] to-[#263B58] p-7 sm:p-10 lg:p-14">

          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-[#B88A3B]/10" />

          <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-[#B88A3B]/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="max-w-2xl text-center lg:text-left">

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8D5A3]">
                Lento Online UPS
              </span>

              <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                Looking for the Right UPS Solution?
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                Contact Susheen Techno Power Systems for Lento Rector
                Series product details, model selection, pricing and
                technical assistance.
              </p>

            </div>

            <div className="relative flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row">

              <a
                href={enquiryUrl}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:w-auto sm:text-base"
              >
                <BatteryCharging className="h-5 w-5" />
                Send Enquiry
              </a>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 sm:w-auto sm:text-base"
              >
                <Download className="h-5 w-5 text-[#E8D5A3]" />
                Download Brochure
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
export default LentoRector10To120KVA;