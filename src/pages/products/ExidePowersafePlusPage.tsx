import {
  ArrowRight,
  Download,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Leaf,
  BatteryCharging,
} from "lucide-react";

import { useRouter } from "@/lib/router";

const catalogueUrl =
  "https://docs.exideindustries.com/pdf/industrial-batteries/exide-powersafe-plus-range.pdf";

const enquiryUrl = "/contact";

const features = [
  "New Improved Sealed Maintenance Free",
  "Free from Orientation Constraints",
  "Eco-Friendly",
  "Easy Handling and No Installation Constraints",
  "Ready to Use",
  "Long Service Life",
  "Low Self-Discharge",
  "Excellent Charge Retention and Recovering Ability",
  "Superior High-Rate Discharge",
  "Wide Range",
];

export function ExidePowersafePlusPage() {
  const { navigate } = useRouter();

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* =========================================
          HERO SECTION
      ========================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-[#101D32] via-[#192B46] to-[#263B58] pt-[125px]">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border-[40px] border-[#B88A3B]/10" />

        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#B88A3B]/10 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#B88A3B] to-transparent" />

        <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          {/* Breadcrumb */}

          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60 sm:text-sm">

            <button
              onClick={() => navigate("/")}
              className="transition hover:text-[#E8D5A3]"
            >
              Home
            </button>

            <ArrowRight className="h-4 w-4" />

            <button
              onClick={() => navigate("/products")}
              className="transition hover:text-[#E8D5A3]"
            >
              Products
            </button>

            <ArrowRight className="h-4 w-4" />

            <span>Batteries</span>

            <ArrowRight className="h-4 w-4" />

            <span className="font-bold text-[#E8D5A3]">
              EXIDE Powersafe Plus Range
            </span>

          </div>

          <div className="max-w-4xl">

            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#B88A3B]/40 bg-[#B88A3B]/10 px-4 py-2">

              <BatteryCharging className="h-4 w-4 text-[#E8D5A3]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#E8D5A3] sm:text-sm">
                Industrial Battery Solutions
              </span>

            </div>

            <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
              EXIDE
              <span className="block text-[#E8D5A3]">
                POWERSAFE PLUS
              </span>
            </h1>

            <p className="mt-5 text-lg font-bold uppercase tracking-[0.15em] text-white/75 sm:text-xl">
              VRLA Battery Range
            </p>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Reliable sealed maintenance-free battery solutions designed
              to deliver dependable power for critical UPS applications
              and institutional requirements.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              {[
                "Sealed Maintenance Free",
                "Institutional UPS",
                "VRLA Technology",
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

              <button
                onClick={() => navigate(enquiryUrl)}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 sm:w-auto sm:text-base"
              >
                <Download className="h-5 w-5 text-[#E8D5A3]" />
                Download Catalogue
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          BREADCRUMB
      ========================================= */}

      <div className="border-b border-[#101D32]/10 bg-[#F7F5F0]">

        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-5 py-4 text-xs font-semibold text-gray-500 sm:px-8 sm:text-sm lg:px-12">

          <button
            onClick={() => navigate("/")}
            className="transition hover:text-[#B88A3B]"
          >
            Home
          </button>

          <span>/</span>

          <button
            onClick={() => navigate("/products")}
            className="transition hover:text-[#B88A3B]"
          >
            Products
          </button>

          <span>/</span>

          <span>Batteries</span>

          <span>/</span>

          <span className="font-bold text-[#101D32]">
            EXIDE Powersafe Plus Range
          </span>

        </div>

      </div>

      {/* =========================================
          PRODUCT INTRODUCTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-10">

          <span className="inline-flex items-center gap-2 rounded-r-lg border-l-4 border-[#B88A3B] bg-[#101D32] px-6 py-3 text-white">

            <BatteryCharging className="h-5 w-5 text-[#E8D5A3]" />

            <span className="text-lg font-extrabold tracking-wide">
              EXIDE Battery Solutions
            </span>

          </span>

        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* PRODUCT IMAGE */}

          <div className="relative min-w-0">

            <div className="absolute inset-5 rounded-3xl bg-[#B88A3B]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[#101D32]/10 bg-[#F7F8FA] p-4 shadow-[0_15px_55px_rgba(16,29,50,0.08)] sm:p-7">

              <div className="flex min-h-[260px] items-center justify-center sm:min-h-[370px]">

                <img
                  src="https://docs.exideindustries.com/images/exide-powersafe-plus-desk.jpg"
                  alt="EXIDE Powersafe Plus Battery"
                  className="h-auto max-h-[420px] w-full rounded-xl object-contain"
                />

              </div>

              <div className="mt-5 border-t border-[#101D32]/10 pt-5">

                <p className="text-2xl font-black text-[#101D32] sm:text-3xl">
                  EXIDE Powersafe Plus
                </p>

                <p className="mt-2 text-sm font-bold uppercase tracking-[0.15em] text-[#B88A3B]">
                  Institutional UPS Battery Range
                </p>

                <a
                  href={catalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#192B46] transition hover:text-[#B88A3B]"
                >
                  <Download className="h-4 w-4" />
                  View Product Catalogue
                  <ArrowRight className="h-4 w-4" />
                </a>

              </div>

            </div>
          </div>

          {/* PRODUCT DESCRIPTION */}

          <div className="min-w-0">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Reliable Power. Trusted Performance.
            </span>

            <h2 className="mt-4 text-3xl font-black leading-tight text-[#101D32] sm:text-4xl lg:text-5xl">
              EXIDE
              <span className="block text-[#B88A3B]">
                Powersafe Plus
              </span>
            </h2>

            <div className="mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <p className="mt-7 text-justify text-base leading-8 text-[#475569] sm:text-[17px]">
              Presenting improved EXIDE Powersafe Plus Range for uninterrupted
              power for all your critical needs. It is Sealed, Maintenance-free
              VRLA, with enhanced design features which provides you with a
              higher performance and reliability.
            </p>

            <p className="mt-5 text-justify text-base leading-8 text-[#475569] sm:text-[17px]">
              It goes without saying that EXIDE Powersafe Plus is suited for
              Indian application conditions evolved over 20+ years technology
              revolution. No wonder it is approved by all major OEMs and
              Institutional customers and is considered to be the Power Pack
              of present &amp; future.
            </p>

            {/* HIGHLIGHTS */}

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">

              {[
                {
                  icon: ShieldCheck,
                  label: "Sealed Maintenance Free",
                },
                {
                  icon: Zap,
                  label: "Reliable Power Performance",
                },
                {
                  icon: Leaf,
                  label: "Eco-Friendly Design",
                },
                {
                  icon: BatteryCharging,
                  label: "UPS Battery Solutions",
                },
              ].map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="flex min-w-0 items-center gap-3 rounded-xl border border-[#101D32]/10 bg-[#F7F8FA] p-4 transition hover:border-[#B88A3B]/50"
                  >

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#101D32]">
                      <Icon className="h-5 w-5 text-[#E8D5A3]" />
                    </span>

                    <span className="text-sm font-bold text-[#192B46]">
                      {item.label}
                    </span>

                  </div>
                );
              })}

            </div>

            <button
              onClick={() => navigate(enquiryUrl)}
              className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#101D32] px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#192B46] sm:w-auto sm:text-base"
            >
              Enquiry About This Battery
              <ArrowRight className="h-5 w-5 text-[#E8D5A3]" />
            </button>

          </div>

        </div>
      </section>

      {/* =========================================
          PRODUCT FEATURES
      ========================================= */}

      <section className="bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-12 text-center">

            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">
              Product Advantages
            </span>

            <h2 className="mt-4 text-3xl font-black text-[#101D32] sm:text-4xl lg:text-5xl">
              Features &amp;
              <span className="text-[#B88A3B]"> Benefits</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#B88A3B]" />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
              Discover the features that make EXIDE Powersafe Plus a
              dependable choice for critical power backup applications.
            </p>

          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">

            {/* FEATURES LIST */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3 rounded-xl border border-[#101D32]/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B]/50 hover:shadow-lg"
                >

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10 transition-colors group-hover:bg-[#101D32]">

                    <CheckCircle2 className="h-5 w-5 text-[#B88A3B] group-hover:text-[#E8D5A3]" />

                  </span>

                  <p className="text-sm font-bold leading-6 text-[#192B46]">
                    {feature}
                  </p>

                </div>
              ))}

            </div>

            {/* FEATURE IMAGE */}

            <div className="relative min-w-0">

              <div className="absolute inset-5 rounded-3xl bg-[#B88A3B]/10 blur-2xl" />

              <div className="relative flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-3xl border border-[#101D32]/10 bg-white p-4 shadow-[0_15px_55px_rgba(16,29,50,0.08)] sm:min-h-[450px] sm:p-7">

                <img
                  src="https://docs.exideindustries.com/images/exide-powersafe-plus-body.jpg"
                  alt="EXIDE Powersafe Plus Battery Features"
                  className="h-auto max-h-[500px] w-full rounded-xl object-contain"
                />

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =========================================
          FINAL CALL TO ACTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">

        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#101D32] to-[#263B58] p-7 sm:p-10 lg:p-14">

          <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border-[35px] border-[#B88A3B]/10" />

          <div className="absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-[#B88A3B]/10 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="max-w-2xl text-center lg:text-left">

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8D5A3]">
                Powering Your Critical Applications
              </span>

              <h2 className="mt-4 text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
                Looking for EXIDE Powersafe Plus Batteries?
              </h2>

              <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                Get in touch with Susheen Techno Power Systems for
                product details, pricing and assistance with your
                battery requirements.
              </p>

            </div>

            <div className="relative flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row">

              <button
                onClick={() => navigate(enquiryUrl)}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg border border-white/25 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/15 sm:w-auto sm:text-base"
              >
                <Download className="h-5 w-5 text-[#E8D5A3]" />
                Download Catalogue
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
   );
}

export default ExidePowersafePlusPage;