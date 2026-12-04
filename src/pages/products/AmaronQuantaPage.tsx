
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
    <main className="min-h-screen bg-white">

      {/* ================================= */}
      {/* PRODUCT BANNER SECTION */}
      {/* ================================= */}

      <section className="relative overflow-hidden bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263B58] pt-[125px]">

        {/* DECORATIVE BACKGROUND */}

        <div className="absolute -right-24 -top-20 w-96 h-96 rounded-full border-[45px] border-[#B88A3B]/10" />

        <div className="absolute right-[20%] bottom-[-150px] w-80 h-80 rounded-full bg-[#B88A3B]/10 blur-3xl" />

        <div className="absolute left-0 bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-[#B88A3B] to-transparent" />

        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 lg:py-24">

          {/* BREADCRUMB */}

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-white/60 mb-8">

            <span>Home</span>

            <ChevronRight className="w-4 h-4" />

            <span>Products</span>

            <ChevronRight className="w-4 h-4" />

            <span>Batteries</span>

            <ChevronRight className="w-4 h-4" />

            <span className="text-[#E8D5A3]">
              AMARON QUANTA
            </span>

          </div>

          {/* BANNER CONTENT */}

          <div className="max-w-4xl">

            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#B88A3B]/40 bg-[#B88A3B]/10 mb-6">

              <BatteryCharging className="w-4 h-4 text-[#E8D5A3]" />

              <span className="text-[#E8D5A3] text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase">
                Industrial Battery Solutions
              </span>

            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight tracking-tight">
              AMARON
              <span className="block text-[#E8D5A3]">
                QUANTA
              </span>
            </h1>

            <div className="flex items-center gap-3 mt-5">

              <span className="w-14 h-[3px] bg-[#B88A3B] rounded-full" />

              <p className="text-white/75 text-sm sm:text-base font-bold tracking-[0.2em] uppercase">
                VRLA 12V Battery
              </p>

            </div>

            <p className="mt-7 max-w-2xl text-white/70 text-base sm:text-lg leading-8">
              High-performance industrial SMF battery solutions designed
              for dependable UPS applications, reliable power backup and
              consistent performance.
            </p>

            {/* BANNER TAGS */}

            <div className="flex flex-wrap gap-3 mt-8">

              <span className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                12V Battery
              </span>

              <span className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                VRLA Technology
              </span>

              <span className="px-5 py-2.5 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                UPS Applications
              </span>

            </div>

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* PRODUCT HERO SECTION */}
      {/* ================================= */}

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 lg:py-20">

        <div className="flex items-center gap-2 mb-8">
          <span className="w-10 h-1 bg-[#B88A3B] rounded-full" />
          <span className="text-xs sm:text-sm font-extrabold tracking-[0.22em] uppercase text-[#B88A3B]">
            Battery Solutions
          </span>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT CONTENT */}

          <div>

            <div className="mb-7">

              <h2 className="text-4xl sm:text-5xl lg:text-[58px] font-black tracking-tight text-[#101D32] leading-tight">
                AMARON
                <span className="block text-[#B88A3B]">
                  QUANTA
                </span>
              </h2>

              <div className="flex items-center gap-3 mt-3">
                <span className="h-[2px] w-12 bg-[#B88A3B]" />
                <p className="text-sm font-bold tracking-[0.18em] text-[#192B46]/65 uppercase">
                  Life Uninterrupted
                </p>
              </div>

            </div>

            <p className="text-[#334155] text-base sm:text-[17px] leading-8 font-medium text-justify">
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

            <div className="flex flex-wrap gap-3 mt-7">

              <span className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#101D32]/[0.05] text-[#192B46] text-sm font-bold">
                <BatteryCharging className="w-4 h-4 text-[#B88A3B]" />
                VRLA Battery
              </span>

              <span className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#101D32]/[0.05] text-[#192B46] text-sm font-bold">
                <Zap className="w-4 h-4 text-[#B88A3B]" />
                12V
              </span>

              <span className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#101D32]/[0.05] text-[#192B46] text-sm font-bold">
                <ShieldCheck className="w-4 h-4 text-[#B88A3B]" />
                UPS Applications
              </span>

            </div>

          </div>

          {/* RIGHT PRODUCT IMAGE */}

          <div className="relative">

            <div className="absolute inset-5 bg-[#B88A3B]/10 rounded-[35px] blur-2xl" />

            <div className="relative bg-white border border-[#B88A3B]/15 rounded-3xl p-5 sm:p-8 shadow-[0_15px_55px_rgba(16,29,50,0.10)]">

              <img
                src="/images/amaron-quanta-battery.webp"
                alt="Amaron Quanta VRLA Battery"
                className="w-full h-auto max-h-[470px] object-contain"
              />

              <div className="mt-5 pt-5 border-t border-[#101D32]/10 flex items-center justify-between gap-3">

                <div>
                  <p className="text-lg font-extrabold text-[#101D32]">
                    AMARON QUANTA
                  </p>

                  <p className="text-sm text-gray-500 font-medium mt-1">
                    Industrial SMF Battery
                  </p>
                </div>

                <span className="px-4 py-2 rounded-lg bg-[#101D32] text-[#E8D5A3] text-sm font-extrabold">
                  12V
                </span>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* PERFORMANCE EDGE SECTION */}
      {/* ================================= */}

      <section className="bg-[#F7F8FA] border-y border-[#101D32]/5">

        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">

          <div className="mb-10">

            <span className="inline-flex items-center gap-2 bg-[#101D32] text-white px-6 py-3 rounded-r-lg border-l-4 border-[#B88A3B]">

              <Zap className="w-5 h-5 text-[#E8D5A3]" />

              <h2 className="text-xl sm:text-2xl font-extrabold tracking-wide">
                Performance Edge
              </h2>

            </span>

            <p className="mt-6 text-[#334155] text-base sm:text-lg leading-8 font-semibold max-w-4xl">
              A clutch of design features ensures that AMARON QUANTA
              batteries perform predictably and reliably everytime.
            </p>

          </div>

          {/* FEATURES GRID */}

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {features.slice(1).map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl p-6 border border-[#101D32]/10 hover:border-[#B88A3B]/60 hover:shadow-[0_12px_35px_rgba(16,29,50,0.08)] transition-all duration-300"
              >

                <div className="flex items-start gap-4">

                  <span className="w-9 h-9 shrink-0 rounded-lg bg-[#B88A3B]/10 flex items-center justify-center group-hover:bg-[#101D32] transition-colors">
                    <CheckCircle2 className="w-5 h-5 text-[#B88A3B] group-hover:text-[#E8D5A3]" />
                  </span>

                  <p className="text-[#192B46] text-sm sm:text-[15px] leading-7 font-semibold">
                    {feature}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* ENQUIRY AND CATALOGUE SECTION */}
      {/* ================================= */}

      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16">

        <div className="relative overflow-hidden bg-[#101D32] rounded-2xl p-8 sm:p-12 lg:p-14">

          <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full border-[35px] border-[#B88A3B]/10" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

            <div className="text-center lg:text-left">

              <span className="text-[#E8D5A3] text-xs font-extrabold tracking-[0.25em] uppercase">
                Need More Information?
              </span>

              <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black mt-3">
                Interested in AMARON QUANTA?
              </h2>

              <p className="text-white/65 text-sm sm:text-base mt-3 leading-7">
                Contact our team for product information, pricing and
                battery requirements.
              </p>

            </div>

            {/* ACTION BUTTONS */}

            <div className="relative flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">

              <a
                href={`mailto:${enquiryEmail}?subject=${enquirySubject}&body=${enquiryBody}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-lg bg-[#0876A5] text-white font-extrabold text-sm sm:text-base shadow-lg hover:bg-[#09658D] hover:-translate-y-1 transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Enquiry
              </a>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-4 rounded-lg bg-[#B88A3B] text-white font-extrabold text-sm sm:text-base shadow-lg hover:bg-[#A4782E] hover:-translate-y-1 transition-all duration-300"
              >
                <Download className="w-5 h-5" />
                Download Catalogue
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
