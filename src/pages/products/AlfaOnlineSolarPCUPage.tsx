
import {
  ChevronRight,
  Sun,
  Zap,
  ShieldCheck,
  BatteryCharging,
  Gauge,
  Download,
  CheckCircle2,
  Radio,
  Settings,
  Activity,
  Phone,
  Mail,
} from "lucide-react";

import { site } from "@/lib/site";

const models = [
  {
    name: "Alfa 5KVA 96V Online Solar PCU",
    mrp: "₹99,209.00",
    price: "₹92,716.00",
  },
  {
    name: "Alfa 7.5KVA 120V Online Solar PCU",
    mrp: "₹1,38,720.00",
    price: "₹1,24,655.00",
  },
  {
    name: "Alfa 10KVA 180V Online Solar PCU",
    mrp: "₹2,00,167.00",
    price: "₹1,86,788.00",
  },
];

const commonSpecifications = [
  ["Switching Element", "IGBT"],
  ["Controller", "DSP"],
  ["Type of Charger", "MPPT"],
  ["Priority", "Solar / Grid / Battery"],
  ["Efficiency", "95%"],
  ["Battery Low Buzzer", "Battery Low Cut + 0.2 V"],
  ["Battery Low Cut", "10–11.7 V"],
  ["Battery High Cut", "15–17 V"],
  ["Battery Charging Voltage by SPV", "13.5–16 V"],
  ["Battery Charging Current by SPV", "12–50 Amp"],
  ["Battery Charging Voltage by Grid", "12.8–14.5 V"],
  ["Battery Charging Current by Grid", "5–15 Amp"],
  ["Grid Low Cut Voltage", "160 V"],
  ["Grid High Cut Voltage", "280 V"],
  ["Output Voltage Low", "170–190 V"],
  ["Output Voltage High", "250–260 V"],
  ["Battery Temperature Compensation", "@ 3mV/cell; 18mV/Battery"],
  ["Inverter Control", "PWM"],
  ["Nominal Output Voltage", "220 VAC"],
  ["Output Supply Phase", "1 Phase, 3 Wire"],
  ["Nominal Frequency", "50.0 Hz"],
  ["Voltage Regulation", "1.00%"],
  [
    "Output Voltage Distortion with 100% Linear Load",
    "<3%",
  ],
  [
    "Overload Capacity",
    "100–110%: 10 Minutes; 110–120%: 2 Minutes; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 msec",
  ],
  ["Peak Efficiency", "86%"],
  ["Noise @ 1 meter", "55 dB"],
  ["Cooling", "Temperature Controlled Fan"],
  [
    "Protections",
    "Overload, Battery Low, Battery High, Output Low, Output High, Output Short Circuit, Under Frequency, Over Frequency, Solar Panel Reverse",
  ],
  [
    "Switches",
    "Reset for System ON/OFF, UP, Down, Back, Enter (for LCD Configuration)",
  ],
  [
    "Indications",
    "System ON, Inverter ON, SPV Charging, Grid Charging, Battery Low/High, Overload, Overheat, Mains Low, Mains High, Under Frequency, Over Frequency",
  ],
  ["Operating Temperature", "0–50°C"],
  ["Maximum Relative Humidity @ 25°C", "95% (Non-condensing)"],
  ["Degree of Protection", "IP21"],
  ["Data Logging", "30 Days Data Storage"],
];

const modelSpecifications = [
  {
    title: "5KVA 96V Alfa Online Solar PCU",
    specs: [
      ["Online Solar PCU", "5KVA 96V"],
      ["Input Voltage Range (Min-Max)", "144–360 VOC"],
      ["Maximum PV Power Recommended", "5KW"],
      ["Load Current", "18A"],
      ["Grid Disconnect (Solar Available)", "13–14.5V & 20%–90% of Solar Charging Current"],
      ["Grid Reconnect", "10.2–12.5V"],
      ["Dimension (L × W × H)", "609 × 330 × 584 mm"],
      ["Weight", "65 kg"],
    ],
  },
  {
    title: "7.5KVA 120V Alfa Online Solar PCU",
    specs: [
      ["Online Solar PCU", "7.5KVA 120V"],
      ["Input Voltage Range (Min-Max)", "180–450 VOC"],
      ["Maximum PV Power Recommended", "7.5KW"],
      ["Load Current", "27.2A"],
      ["Grid Disconnect (Solar Available)", "13–14.5V & 20%–90% of Solar Charging Current"],
      ["Grid Reconnect", "10.2–12.5V"],
      ["Dimension (L × W × H)", "609 × 330 × 584 mm"],
      ["Weight", "80 kg"],
    ],
  },
  {
    title: "10KVA 180V Alfa Online Solar PCU",
    specs: [
      ["Online Solar PCU", "10KVA 180V"],
      ["Input Voltage Range (Min-Max)", "270–660 VOC"],
      ["Maximum PV Power Recommended", "10KW"],
      ["Load Current", "36.3A"],
      ["Grid Disconnect (Solar Available)", "13.5V & 50%"],
      ["Grid Reconnect", "11.5V"],
      ["Dimension (L × W × H)", "660 × 330 × 660 mm"],
      ["Weight", "96 kg"],
    ],
  },
];

const uniqueFeatures = [
  "Up to 30% more efficient because of rMPPT charge controller",
  "Advanced DSP-based design with pure sine wave output",
  "NLSD and grid charging – enable or disable through LCD",
  "USB-based monitoring with 30 days data storage",
  "DC and AC energy meter",
  "User-configurable parameters",
  "Lightning surge protection",
  "Short circuit protection",
  "Intelligent charge sharing",
  "Digital LCD (20 × 4)",
];

function SpecificationTable({
  rows,
}: {
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-[#101D32] text-white">
          <tr>
            <th className="w-[42%] px-4 py-4 font-extrabold sm:w-[45%] sm:px-5">
              Particulars
            </th>
            <th className="px-4 py-4 font-extrabold sm:px-5">
              Description
            </th>
          </tr>
        </thead>

        <tbody>
          {rows.map(([label, value], index) => (
            <tr
              key={label}
              className={
                index % 2 === 0
                  ? "bg-white"
                  : "bg-[#F7F8FA]"
              }
            >
              <td className="border-b border-gray-200 px-4 py-3.5 align-top font-bold leading-6 text-[#192B46] sm:px-5">
                {label}
              </td>

              <td className="break-words border-b border-gray-200 px-4 py-3.5 align-top leading-6 text-gray-600 sm:px-5">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AlfaOnlineSolarPCUPage() {
  const enquiryEmail = site.emails[0];

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">

      <style>{`
        .alfa-feature-card {
          transition:
            transform .3s ease,
            border-color .3s ease,
            box-shadow .3s ease;
        }

        .alfa-feature-card:hover {
          transform: translateY(-4px);
          border-color: rgba(184,138,59,.5);
          box-shadow: 0 12px 28px rgba(16,29,50,.07);
        }

        .alfa-product-image {
          transition: transform .7s ease;
        }

        .alfa-product-image:hover {
          transform: scale(1.04);
        }

        @media (prefers-reduced-motion: reduce) {
          .alfa-feature-card,
          .alfa-product-image {
            transition: none !important;
          }
        }
      `}</style>

      {/* ================================= */}
      {/* TOP BANNER */}
      {/* ================================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263C58] pt-24 sm:pt-28">

        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[35px] border-[#B88A3B]/10 sm:h-96 sm:w-96 sm:border-[45px]" />

        <div className="pointer-events-none absolute -right-10 bottom-[-120px] h-64 w-64 rounded-full bg-[#B88A3B]/10 blur-3xl sm:right-[20%] sm:h-80 sm:w-80" />

        <div className="relative mx-auto max-w-[1400px] px-4 py-12 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          {/* Breadcrumb */}

          <div className="mb-7 flex flex-wrap items-center gap-x-2 gap-y-2 text-[10px] font-semibold text-white/60 sm:mb-8 sm:text-sm">

            <a href="/" className="transition-colors hover:text-[#E8D5A3]">
              Home
            </a>

            <ChevronRight className="h-3.5 w-3.5 shrink-0" />

            <a href="/products" className="transition-colors hover:text-[#E8D5A3]">
              Products
            </a>

            <ChevronRight className="h-3.5 w-3.5 shrink-0" />

            <span>UTL Online Solar PCU</span>

            <ChevronRight className="h-3.5 w-3.5 shrink-0" />

            <span className="font-extrabold text-[#E8D5A3]">
              Alfa Online Solar PCU
            </span>

          </div>

          <div className="max-w-4xl">

            <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#B88A3B]/40 bg-[#B88A3B]/10 px-3 py-2 sm:mb-6 sm:px-4">

              <Sun className="h-4 w-4 shrink-0 text-[#E8D5A3]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#E8D5A3] sm:text-sm sm:tracking-[0.18em]">
                UTL Solar Power Solutions
              </span>

            </div>

            <h1 className="text-4xl font-black leading-[1.08] tracking-tight text-white min-[400px]:text-5xl sm:text-6xl lg:text-7xl">

              ALFA

              <span className="mt-2 block text-[#E8D5A3]">
                Online Solar PCU
              </span>

            </h1>

            <p className="mt-6 max-w-3xl text-sm leading-7 text-white/75 sm:mt-7 sm:text-lg sm:leading-8">
              Zero changeover solar power solution designed for banks,
              IT companies and other critical applications. Available in
              5KVA to 10KVA models with advanced rMPPT charge controller
              technology.
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5 sm:mt-8 sm:gap-3">

              {[
                "5KVA to 10KVA",
                "rMPPT Technology",
                "Single Phase",
                "Double Conversion",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold text-white sm:px-4 sm:py-2.5 sm:text-sm"
                >
                  {item}
                </span>
              ))}

            </div>

          </div>

        </div>
      </section>

      {/* ================================= */}
      {/* ABOUT ALFA */}
      {/* ================================= */}

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

        <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-14 xl:gap-16">

          <div className="min-w-0">

            <div className="mb-5 flex items-center gap-3">

              <span className="h-[3px] w-8 shrink-0 bg-[#B88A3B] sm:w-10" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#B88A3B] sm:text-sm sm:tracking-[0.2em]">
                About Alfa Online Solar PCU
              </span>

            </div>

            <h2 className="mb-6 text-2xl font-black leading-tight tracking-tight text-[#101D32] sm:mb-7 sm:text-4xl lg:text-5xl">
              Reliable Solar Power for Critical Applications
            </h2>

            <div className="space-y-5 text-justify text-sm font-medium leading-7 text-[#475569] sm:text-base sm:leading-8">

              <p>
                In this solar PCU, zero changeovers are suitable for banks
                and IT companies. Alfa Online Solar PCU is available in
                5KVA to 10KVA. It is more efficient because of its rMPPT
                charge controller and latest technology rectifier, an
                auto float cum boost charger, battery-backed inverter,
                and short-circuit protection for consistent power supply.
              </p>

              <p>
                Alfa Online Solar PCU is basically a single-phase,
                small-size and single-card-based solar PCU with
                double-conversion technology.
              </p>

              <p>
                The system automatically transfers the load to grid power
                when battery voltage goes below the set level. It
                simultaneously charges the battery. Once the battery is
                charged to the preset level, the solar PCU cuts off grid
                power and restores the load to solar battery power while
                continuing to charge the battery using available solar
                energy.
              </p>

            </div>

            <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">

              {[
                { icon: Sun, label: "Solar Power" },
                { icon: BatteryCharging, label: "Battery Backup" },
                { icon: ShieldCheck, label: "Power Protection" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="alfa-feature-card rounded-xl border border-gray-200 bg-[#F7F8FA] p-3.5 sm:p-4"
                  >
                    <Icon className="mb-3 h-6 w-6 text-[#B88A3B] sm:h-7 sm:w-7" />

                    <p className="text-xs font-extrabold leading-5 text-[#101D32] sm:text-sm">
                      {item.label}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>

          {/* PRODUCT IMAGE */}

          <div className="relative min-w-0">

            <div className="absolute inset-5 rounded-[35px] bg-[#B88A3B]/10 blur-2xl" />

            <div className="relative rounded-2xl border border-[#B88A3B]/20 bg-white p-3 shadow-[0_15px_55px_rgba(16,29,50,0.12)] sm:rounded-3xl sm:p-6">

              <div className="flex min-h-[270px] items-center justify-center overflow-hidden rounded-xl bg-[#F7F8FA] p-4 sm:min-h-[430px] sm:rounded-2xl sm:p-5">

                <img
                  src="/images/alfa-online-solar-pcu.webp"
                  alt="UTL Alfa Online Solar PCU"
                  className="alfa-product-image max-h-[420px] w-full object-contain"
                />

              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 sm:mt-5 sm:pt-5">

                <div className="min-w-0">

                  <h3 className="text-base font-black text-[#101D32] sm:text-xl">
                    ALFA Online Solar PCU
                  </h3>

                  <p className="mt-1 text-xs font-medium text-gray-500 sm:text-sm">
                    rMPPT Online Solar PCU
                  </p>

                </div>

                <span className="shrink-0 rounded-lg bg-[#101D32] px-3 py-2 text-xs font-extrabold text-[#E8D5A3] sm:px-4 sm:text-sm">
                  5–10 KVA
                </span>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================================= */}
      {/* PRICE TABLE */}
      {/* ================================= */}

      <section className="border-y border-gray-200 bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

          <div className="mb-8 sm:mb-10">

            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B88A3B] sm:text-sm sm:tracking-[0.22em]">
              Models and Pricing
            </span>

            <h2 className="mt-3 text-2xl font-black text-[#101D32] sm:text-4xl">
              Price of Alfa Online Solar PCU
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Available in 5KVA to 10KVA models with the latest MPPT
              charge controller. The prices below are the prices you
              supplied, inclusive of all taxes.
            </p>

          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm sm:rounded-2xl">

            <table className="w-full min-w-[650px] text-left">

              <thead className="bg-[#101D32] text-white">

                <tr>
                  <th className="px-5 py-4 text-xs font-extrabold sm:px-6 sm:py-5 sm:text-sm">
                    Model
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold sm:px-6 sm:py-5 sm:text-sm">
                    MRP (Inclusive of All Taxes)
                  </th>

                  <th className="px-5 py-4 text-xs font-extrabold sm:px-6 sm:py-5 sm:text-sm">
                    Discounted Price
                  </th>
                </tr>

              </thead>

              <tbody>

                {models.map((model, index) => (
                  <tr
                    key={model.name}
                    className={
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-[#F7F8FA]"
                    }
                  >

                    <td className="border-b border-gray-100 px-5 py-5 text-sm font-bold text-[#192B46] sm:px-6">
                      {model.name}
                    </td>

                    <td className="border-b border-gray-100 px-5 py-5 text-sm text-gray-500 line-through sm:px-6">
                      {model.mrp}
                    </td>

                    <td className="border-b border-gray-100 px-5 py-5 text-base font-black text-[#B88A3B] sm:px-6 sm:text-lg">
                      {model.price}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <p className="mt-4 text-[10px] font-medium leading-5 text-gray-400 sm:text-xs">
            Prices are displayed as provided. Please confirm current pricing and availability before purchase.
          </p>

        </div>

      </section>

      {/* ================================= */}
      {/* TECHNICAL SPECIFICATIONS */}
      {/* ================================= */}

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

        <div className="mb-9 max-w-3xl sm:mb-12">

          <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B88A3B] sm:text-sm sm:tracking-[0.22em]">
            Product Specifications
          </span>

          <h2 className="mt-3 text-2xl font-black text-[#101D32] sm:text-4xl">
            Technical Details
          </h2>

          <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
            Technical details for each Alfa Online Solar PCU model.
            Model-specific values are shown separately, followed by
            the common technical specifications.
          </p>

        </div>

        <div className="space-y-10 sm:space-y-12">

          {modelSpecifications.map((model) => (
            <div key={model.title}>

              <div className="mb-5 flex items-start gap-3">

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101D32] sm:h-10 sm:w-10">
                  <Zap className="h-5 w-5 text-[#E8D5A3]" />
                </span>

                <div className="min-w-0">

                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#B88A3B]">
                    Model Specifications
                  </p>

                  <h3 className="text-base font-black leading-6 text-[#101D32] sm:text-xl sm:leading-7">
                    Technical Details of {model.title}
                  </h3>

                </div>

              </div>

              <SpecificationTable
                rows={[...model.specs, ...commonSpecifications]}
              />

            </div>
          ))}

        </div>

      </section>

      {/* ================================= */}
      {/* UNIQUE FEATURES */}
      {/* ================================= */}

      <section className="border-y border-gray-200 bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

          <div className="mb-8 max-w-3xl sm:mb-10">

            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#B88A3B] sm:text-sm sm:tracking-[0.22em]">
              Designed for Performance
            </span>

            <h2 className="mt-3 text-2xl font-black text-[#101D32] sm:text-4xl">
              Unique Features of Alfa Online Solar PCU
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-3 min-[560px]:grid-cols-2 lg:grid-cols-3 sm:gap-5">

            {uniqueFeatures.map((feature) => (
              <div
                key={feature}
                className="alfa-feature-card group flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4 sm:gap-4 sm:p-6"
              >

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10 transition-colors group-hover:bg-[#101D32] sm:h-10 sm:w-10">

                  <CheckCircle2 className="h-5 w-5 text-[#B88A3B] group-hover:text-[#E8D5A3]" />

                </span>

                <p className="text-xs font-bold leading-6 text-[#192B46] sm:text-sm sm:leading-7">
                  {feature}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* DEALER ENQUIRY FORM */}
      {/* ================================= */}

      <section className="mx-auto max-w-[1400px] px-4 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">

        <div className="grid min-w-0 gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 xl:gap-16">

          {/* Enquiry information */}

          <div className="rounded-2xl bg-gradient-to-br from-[#101D32] to-[#263C58] p-6 sm:rounded-3xl sm:p-10">

            <span className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#E8D5A3] sm:text-xs sm:tracking-[0.22em]">
              Get Product Assistance
            </span>

            <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-4xl">
              Find the Right Alfa Solar PCU for Your Needs
            </h2>

            <p className="mt-5 text-sm leading-7 text-white/70 sm:text-base">
              Share your requirements to enquire about the Alfa Online
              Solar PCU. Provide your load details and preferred buying
              timeline to help identify a suitable model.
            </p>

            <div className="mt-7 space-y-4 sm:mt-8 sm:space-y-5">

              <div className="flex items-center gap-3 text-white/85">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Sun className="h-5 w-5 text-[#E8D5A3]" />
                </span>

                <span className="text-xs font-bold sm:text-sm">
                  Solar PCU product enquiries
                </span>

              </div>

              <div className="flex items-center gap-3 text-white/85">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Gauge className="h-5 w-5 text-[#E8D5A3]" />
                </span>

                <span className="text-xs font-bold sm:text-sm">
                  5KVA, 7.5KVA and 10KVA models
                </span>

              </div>

              <div className="flex items-center gap-3 text-white/85">

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Phone className="h-5 w-5 text-[#E8D5A3]" />
                </span>

                <span className="text-xs font-bold sm:text-sm">
                  Enquiry and dealer assistance
                </span>

              </div>

            </div>

          </div>

          {/* Enquiry form */}

          <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 shadow-[0_12px_40px_rgba(16,29,50,0.07)] sm:rounded-3xl sm:p-8 lg:p-10">

            <div className="mb-7 sm:mb-8">

              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88A3B]">
                Product Enquiry
              </span>

              <h3 className="mt-2 text-2xl font-black text-[#101D32] sm:text-3xl">
                Get UTL Dealer Details
              </h3>

              <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm sm:leading-7">
                Fill in the details below to enquire about the product
                and dealer information.
              </p>

            </div>

            <form
              action={`mailto:${enquiryEmail}`}
              method="POST"
              encType="text/plain"
              className="space-y-5"
            >

              <input
                type="hidden"
                name="Product"
                value="Alfa Online Solar PCU"
              />

              <div>

                <label
                  htmlFor="alfa-name"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  Name *
                </label>

                <input
                  id="alfa-name"
                  name="Name"
                  type="text"
                  required
                  placeholder="Enter your name"
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                />

              </div>

              <div>

                <label
                  htmlFor="alfa-country"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  Select Country *
                </label>

                <select
                  id="alfa-country"
                  name="Country"
                  required
                  defaultValue="India"
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                >
                  <option value="India">India</option>
                  <option value="Other">Other</option>
                </select>

              </div>

              <div>

                <label
                  htmlFor="alfa-whatsapp"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  WhatsApp Number *
                </label>

                <input
                  id="alfa-whatsapp"
                  name="WhatsApp Number"
                  type="tel"
                  required
                  placeholder="Enter WhatsApp number"
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                />

              </div>

              <div>

                <label
                  htmlFor="alfa-pincode"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  Pincode *
                </label>

                <input
                  id="alfa-pincode"
                  name="Pincode"
                  type="text"
                  required
                  placeholder="Enter your pincode"
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                />

              </div>

              <div>

                <label
                  htmlFor="alfa-buying-time"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  When do you want to buy? *
                </label>

                <select
                  id="alfa-buying-time"
                  name="Buying Timeline"
                  required
                  defaultValue=""
                  className="w-full min-w-0 rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                >
                  <option value="" disabled>
                    Select buying timeline
                  </option>

                  <option value="Immediately">
                    Immediately
                  </option>

                  <option value="Within 15 days">
                    Within 15 days
                  </option>

                  <option value="Within one month">
                    Within one month
                  </option>

                  <option value="Within three months">
                    Within three months
                  </option>

                  <option value="Just exploring">
                    Just exploring
                  </option>

                </select>

              </div>

              <div>

                <label
                  htmlFor="alfa-load"
                  className="mb-2 block text-xs font-bold text-[#192B46] sm:text-sm"
                >
                  Describe the load you want to run and backup duration
                </label>

                <textarea
                  id="alfa-load"
                  name="Load Details"
                  rows={5}
                  placeholder="Describe the equipment/load and how long you need backup..."
                  className="w-full min-w-0 resize-y rounded-lg border border-gray-300 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15"
                />

              </div>

              <label className="flex items-start gap-3 text-xs leading-6 text-gray-500">

                <input
                  type="checkbox"
                  name="Consent"
                  value="I authorize Susheen Techno Power Systems to contact me regarding this enquiry."
                  required
                  className="mt-1 h-4 w-4 shrink-0 accent-[#B88A3B]"
                />

                <span>
                  By submitting these details, I agree to be contacted
                  regarding my product enquiry and related information.
                </span>

              </label>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-6 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:text-base"
              >
                Submit Enquiry

                <ChevronRight className="h-5 w-5" />
              </button>

            </form>

            <p className="mt-4 text-[10px] leading-5 text-gray-400 sm:text-xs">
              This form currently uses your device's email application.
              For direct website submissions, connect it to your backend
              enquiry API.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
