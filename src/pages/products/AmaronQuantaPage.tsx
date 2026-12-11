import {
  MessageCircle,
  Download,
  BatteryCharging,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";

import { site } from "@/lib/site";

const catalogueUrl =
  "https://www.amararajaeandm.com/Files/Products/QUANTA_SILVER(DIGITAL_VIEW)1.pdf";

const features = [
  "A clutch of design features ensures that AMARON QUANTA batteries perform predictably and reliably everytime",
  "A unique heavy-duty corrosion-resistant alloy for positive grids to increase cyclic life in tropical environments",
  "Radgrid profile provides lower internal resistance and superior high-discharge performance",
  "Instacharge a patented paste recipe for excellent charge acceptance",
  "Low self-discharge rates for extended storage periods",
  "Clean and sleek looks",
];

export default function AmaronQuantaPage() {
  const enquiryEmail = site.emails[0];

  const enquirySubject = encodeURIComponent(
    "Enquiry for AMARON QUANTA VRLA 12V Battery"
  );

  const enquiryBody = encodeURIComponent(
    "Hello,\n\nI am interested in AMARON QUANTA VRLA 12V batteries. Please share product details, specifications and pricing.\n\nThank you."
  );

  return (
    <main className="min-h-screen overflow-hidden bg-white">

      {/* =========================================
          PRODUCT BANNER
      ========================================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263B58] pt-[125px]">

        <div className="absolute -right-24 -top-20 h-96 w-96 rounded-full border-[45px] border-[#B88A3B]/10" />

        <div className="absolute -right-10 bottom-[-150px] h-80 w-80 rounded-full bg-[#B88A3B]/10 blur-3xl" />

        <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-[#B88A3B] to-transparent" />

        <div className="relative mx-auto max-w-[1400px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">

          {/* Breadcrumb */}

          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60 sm:text-sm">

            <a href="/" className="transition hover:text-[#E8D5A3]">
              Home
            </a>

            <ChevronRight className="h-4 w-4" />

            <a href="/products" className="transition hover:text-[#E8D5A3]">
              Products
            </a>

            <ChevronRight className="h-4 w-4" />

            <span>Batteries</span>

            <ChevronRight className="h-4 w-4" />

            <span className="font-bold text-[#E8D5A3]">
              AMARON QUANTA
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
              AMARON
              <span className="block text-[#E8D5A3]">
                QUANTA
              </span>
            </h1>

            <div className="mt-5 flex items-center gap-3">

              <span className="h-[3px] w-14 rounded-full bg-[#B88A3B]" />

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75 sm:text-base">
                VRLA 12V Battery
              </p>

            </div>

            <p className="mt-7 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              High-performance industrial SMF battery solutions designed
              for dependable UPS applications, reliable power backup and
              consistent performance.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              {["12V Battery", "VRLA Technology", "UPS Applications"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/15 bg-white/10 px-5 py-2.5 text-sm font-bold text-white"
                  >
                    {item}
                  </span>
                )
              )}

            </div>

          </div>
        </div>
      </section>

      {/* =========================================
          PRODUCT INTRODUCTION
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

        <div className="mb-8 flex items-center gap-2">

          <span className="h-1 w-10 rounded-full bg-[#B88A3B]" />

          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B] sm:text-sm">
            Battery Solutions
          </span>

        </div>

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT CONTENT */}

          <div>

            <div className="mb-7">

              <h2 className="text-4xl font-black leading-tight tracking-tight text-[#101D32] sm:text-5xl lg:text-[58px]">
                AMARON
                <span className="block text-[#B88A3B]">
                  QUANTA
                </span>
              </h2>

              <div className="mt-3 flex items-center gap-3">

                <span className="h-[2px] w-12 bg-[#B88A3B]" />

                <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#192B46]/65">
                  Life Uninterrupted
                </p>

              </div>

            </div>

            <p className="text-justify text-base font-medium leading-8 text-[#334155] sm:text-[17px]">
              AMARON QUANTA is the industrial segment SMF battery for UPS
              applications. This battery is built to perform. In short, the
              lifeline to your UPS applications. AMARON QUANTA is a product
              of fail-safe, fool-proof battery technology, produced and
              tested in our premier manufacturing facility. Built to the
              highest technical competence in its class, the AMARON QUANTA
              is an example of Amara Raja's commitment to bringing the best
              of technology to your table. It features several firsts for
              the battery industry like the unique Radgrid.
            </p>

            {/* PRODUCT DETAILS */}

            <div className="mt-7 flex flex-wrap gap-3">

              <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/[0.05] px-4 py-2.5 text-sm font-bold text-[#192B46]">
                <BatteryCharging className="h-4 w-4 text-[#B88A3B]" />
                VRLA Battery
              </span>

              <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/[0.05] px-4 py-2.5 text-sm font-bold text-[#192B46]">
                <Zap className="h-4 w-4 text-[#B88A3B]" />
                12V
              </span>

              <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/[0.05] px-4 py-2.5 text-sm font-bold text-[#192B46]">
                <ShieldCheck className="h-4 w-4 text-[#B88A3B]" />
                UPS Applications
              </span>

            </div>

          </div>

          {/* RIGHT PRODUCT IMAGE */}

          <div className="relative">

            <div className="absolute inset-5 rounded-[35px] bg-[#B88A3B]/10 blur-2xl" />

            <div className="relative rounded-3xl border border-[#B88A3B]/15 bg-white p-5 shadow-[0_15px_55px_rgba(16,29,50,0.10)] sm:p-8">

              <div className="flex min-h-[300px] items-center justify-center sm:min-h-[400px]">

                <img
                  src="/images/amaron-quanta-battery.webp"
                  alt="Amaron Quanta VRLA Battery"
                  className="h-auto max-h-[470px] w-full object-contain"
                />

              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#101D32]/10 pt-5">

                <div>
                  <p className="text-lg font-extrabold text-[#101D32]">
                    AMARON QUANTA
                  </p>

                  <p className="mt-1 text-sm font-medium text-gray-500">
                    Industrial SMF Battery
                  </p>
                </div>

                <span className="rounded-lg bg-[#101D32] px-4 py-2 text-sm font-extrabold text-[#E8D5A3]">
                  12V
                </span>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* =========================================
          PERFORMANCE EDGE
      ========================================= */}

      <section className="border-y border-[#101D32]/5 bg-[#F7F8FA]">

        <div className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">

          <div className="mb-10">

            <span className="inline-flex items-center gap-2 rounded-r-lg border-l-4 border-[#B88A3B] bg-[#101D32] px-6 py-3 text-white">

              <Zap className="h-5 w-5 text-[#E8D5A3]" />

              <h2 className="text-xl font-extrabold tracking-wide sm:text-2xl">
                Performance Edge
              </h2>

            </span>

            <p className="mt-6 max-w-4xl text-base font-semibold leading-8 text-[#334155] sm:text-lg">
              A clutch of design features ensures that AMARON QUANTA
              batteries perform predictably and reliably everytime.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {features.slice(1).map((feature, index) => (
              <div
                key={index}
                className="group rounded-xl border border-[#101D32]/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B88A3B]/60 hover:shadow-[0_12px_35px_rgba(16,29,50,0.08)]"
              >

                <div className="flex items-start gap-4">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10 transition-colors group-hover:bg-[#101D32]">

                    <CheckCircle2 className="h-5 w-5 text-[#B88A3B] group-hover:text-[#E8D5A3]" />

                  </span>

                  <p className="text-sm font-semibold leading-7 text-[#192B46] sm:text-[15px]">
                    {feature}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =========================================
          ENQUIRY AND CATALOGUE
      ========================================= */}

      <section className="mx-auto max-w-[1400px] px-5 py-14 sm:px-8 lg:px-12 lg:py-16">

        <div className="relative overflow-hidden rounded-2xl bg-[#101D32] p-7 sm:p-10 lg:p-14">

          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border-[35px] border-[#B88A3B]/10" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="text-center lg:text-left">

              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8D5A3]">
                Need More Information?
              </span>

              <h2 className="mt-3 text-2xl font-black text-white sm:text-3xl lg:text-4xl">
                Interested in AMARON QUANTA?
              </h2>

              <p className="mt-3 text-sm leading-7 text-white/65 sm:text-base">
                Contact our team for product information, pricing and
                battery requirements.
              </p>

            </div>

            <div className="relative flex w-full flex-col items-center gap-4 sm:w-auto sm:flex-row">

              <a
                href={`mailto:${enquiryEmail}?subject=${enquirySubject}&body=${enquiryBody}`}
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#0876A5] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#09658D] sm:w-auto sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                Enquiry
              </a>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A4782E] sm:w-auto sm:text-base"
              >
                <Download className="h-5 w-5" />
                Download Catalogue
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}