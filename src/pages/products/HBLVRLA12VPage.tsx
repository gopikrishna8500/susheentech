import {
  Download,
  ChevronRight,
  BatteryCharging,
  ShieldCheck,
  Zap,
  Building2,
  Radio,
  Sun,
  Server,
} from "lucide-react";

import { site } from "@/lib/site";

const brochureUrl =
  "https://hblbatteries.com/12V-smf-vrla-optimuz-series-product-leaflet.pdf";

const applications = [
  {
    title: "Telecom",
    description:
      "Reliable backup power for telecommunications infrastructure.",
    image: "/images/hbl-telecom.jpg",
    icon: Radio,
  },
  {
    title: "Renewable Energy",
    description:
      "Dependable energy storage for renewable power systems.",
    image: "/images/hbl-renewable-energy.jpg",
    icon: Sun,
  },
  {
    title: "Data Center",
    description:
      "Continuous backup power for critical data infrastructure.",
    image: "/images/hbl-data-center.jpg",
    icon: Server,
  },
  {
    title: "Industrial UPS",
    description:
      "Reliable battery backup for industrial UPS applications.",
    image: "/images/hbl-industrial-ups.jpg",
    icon: Building2,
  },
];

export function HBLVRLA12VPage() {
  const enquiryEmail = site.emails[0];

  const enquiryUrl = `mailto:${enquiryEmail}?subject=${encodeURIComponent(
    "HBL VRLA 12V Battery Enquiry"
  )}`;

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#101D32] via-[#192B46] to-[#263B58] pt-[125px]">

        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full border-[45px] border-[#B88A3B]/10" />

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

            <span>Batteries</span>

            <ChevronRight className="h-4 w-4" />

            <span className="font-bold text-[#E8D5A3]">
              HBL VRLA 12V
            </span>

          </div>

          <div className="max-w-4xl">

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#B88A3B]/40 bg-[#B88A3B]/10 px-4 py-2">

              <BatteryCharging className="h-4 w-4 text-[#E8D5A3]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E8D5A3] sm:text-sm">
                HBL Power Systems
              </span>

            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              VRLA
              <span className="block text-[#E8D5A3]">
                12V
              </span>
            </h1>

            <p className="mt-5 text-lg font-bold uppercase tracking-[0.12em] text-white/80 sm:text-xl">
              Optimuz Series
            </p>

            <p className="mt-5 max-w-3xl text-base leading-8 text-white/70 sm:text-lg">
              Valve Regulated Lead Acid Batteries for reliable and
              uninterrupted power solutions. Designed for dependable
              performance across critical power backup applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              {[
                "12V Battery",
                "AGM Technology",
                "UPS Applications",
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

          <span>Lead Acid</span>

          <ChevronRight className="h-3.5 w-3.5" />

          <span>Valve Regulated Lead Acid</span>

          <ChevronRight className="h-3.5 w-3.5" />

          <span className="font-bold text-[#101D32]">
            VRLA 12 V
          </span>

        </div>

      </div>

      {/* =========================================
          PRODUCT DETAILS
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-10">

          <span className="inline-flex items-center gap-2 rounded-r-lg border-l-4 border-[#B88A3B] bg-[#101D32] px-6 py-3 text-white">

            <BatteryCharging className="h-5 w-5 text-[#E8D5A3]" />

            <span className="text-lg font-extrabold tracking-wide">
              HBL Battery Solutions
            </span>

          </span>

        </div>

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT PRODUCT IMAGE */}

          <div className="relative min-w-0">

            <div className="absolute inset-5 rounded-3xl bg-[#B88A3B]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#101D32]/10 bg-[#F7F8FA] p-5 shadow-[0_15px_55px_rgba(16,29,50,0.08)] sm:p-8">

              <div className="flex min-h-[280px] items-center justify-center sm:min-h-[400px]">

                <img
                  src="/images/hbl-vrla-battery.webp"
                  alt="HBL Optimuz VRLA 12V Battery"
                  className="h-auto max-h-[450px] w-full object-contain"
                />

              </div>

              <div className="mt-5 border-t border-[#101D32]/10 pt-5">

                <h3 className="text-2xl font-black text-[#101D32] sm:text-3xl">
                  HBL OPTIMUZ
                </h3>

                <p className="mt-2 text-sm font-bold uppercase tracking-[0.12em] text-[#B88A3B]">
                  Valve Regulated Lead Acid Battery
                </p>

                <a
                  href={brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#101D32] px-6 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:bg-[#192B46] sm:w-auto"
                >
                  <Download className="h-5 w-5 text-[#E8D5A3]" />
                  Download Brochure
                </a>

              </div>

            </div>
          </div>

          {/* RIGHT PRODUCT DESCRIPTION */}

          <div className="min-w-0">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Reliable Battery Technology
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#101D32] sm:text-4xl lg:text-5xl">
              VRLA
              <span className="block text-[#B88A3B]">
                12V Battery
              </span>
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <div className="mt-7 space-y-5 text-justify text-base leading-8 text-[#475569] sm:text-[16px]">

              <p>
                HBL manufactures a complete range of general purpose VRLA
                monoblocs – the Optimuz range.
              </p>

              <p>
                You never have to be unprepared for power failures with this
                reliable battery system by your side. Lead acid is one of
                the most durable and dependable battery technologies
                available in the market today. It is the most trusted and
                time-tested fall-back plan for most critical industries.
                It is used in diverse applications across aviation,
                military, telecommunications, data centers, UPS, emergency
                power systems, street lighting and railways.
              </p>

              <p>
                The Optimuz batteries are designed using Absorbent Glass
                Mat (AGM) separators that render the batteries spill-proof.
                The sealed construction ensures that the battery does not
                leak and is safe in any position.
              </p>

              <p>
                With a long life expectancy, lead acid batteries are
                cost-effective and meet advanced safety standards.
              </p>

              <p>
                Uninterrupted Power Supplies (UPS) is an integral part of
                critical infrastructure today. Batteries are the single
                most important element of UPS system. HBL takes pride in
                positioning itself as the industry leader in manufacturing
                reliable, safe, high-quality Sealed Maintenance Free
                batteries for UPS applications.
              </p>

              <p>
                With faster re-charge and high discharge performance, the
                batteries have handles for ease of installation.
              </p>

            </div>

            {/* PRODUCT HIGHLIGHTS */}

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

              {[
                {
                  icon: ShieldCheck,
                  title: "Spill-Proof",
                  description: "AGM separator technology",
                },
                {
                  icon: Zap,
                  title: "High Discharge",
                  description: "High discharge performance",
                },
                {
                  icon: BatteryCharging,
                  title: "Easy Installation",
                  description: "Handles for convenient installation",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="rounded-xl border border-[#101D32]/10 bg-[#F7F8FA] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B]/50"
                  >

                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#101D32]">
                      <Icon className="h-5 w-5 text-[#E8D5A3]" />
                    </span>

                    <h3 className="mt-4 text-sm font-extrabold text-[#101D32]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-gray-500">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

            <a
              href={enquiryUrl}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#101D32] px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#192B46] sm:w-auto sm:text-base"
            >
              Enquire About HBL VRLA 12V
              <ChevronRight className="h-5 w-5 text-[#E8D5A3]" />
            </a>

          </div>

        </div>
      </section>

      {/* =========================================
          APPLICATIONS SECTION
      ========================================= */}

      <section className="bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-12 text-center">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Where It Works
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
              Product
              <span className="text-[#B88A3B]"> Applications</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              HBL Optimuz VRLA batteries provide dependable backup power
              across a wide range of critical industries and applications.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {applications.map((application, index) => {
              const Icon = application.icon;

              return (
                <div
                  key={index}
                  className="group min-w-0 overflow-hidden rounded-2xl border border-[#101D32]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#B88A3B]/50 hover:shadow-[0_15px_40px_rgba(16,29,50,0.12)]"
                >

                  {/* APPLICATION IMAGE */}

                  <div className="relative h-48 overflow-hidden bg-[#E8ECF1] sm:h-52">

                    <img
                      src={application.image}
                      alt={application.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/75 via-transparent to-transparent" />

                    <span className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#101D32]/90">
                      <Icon className="h-5 w-5 text-[#E8D5A3]" />
                    </span>

                  </div>

                  {/* APPLICATION DETAILS */}

                  <div className="p-5 sm:p-6">

                    <h3 className="text-lg font-extrabold text-[#101D32]">
                      {application.title}
                    </h3>

                    <div className="mt-3 h-1 w-10 rounded-full bg-[#B88A3B] transition-all duration-300 group-hover:w-16" />

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                      {application.description}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =========================================
          FINAL ENQUIRY SECTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101D32] to-[#263B58] p-7 sm:p-10 lg:p-14">

          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-[#B88A3B]/10" />

          <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-[#B88A3B]/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="max-w-2xl text-center lg:text-left">

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8D5A3]">
                HBL Power Systems
              </span>

              <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                Looking for HBL VRLA 12V Batteries?
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                Contact Susheen Techno Power Systems for product
                information, pricing and assistance with your battery
                requirements.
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
export default HBLVRLA12VPage;