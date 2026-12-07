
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
    description: "Reliable backup power for telecommunications infrastructure.",
    image: "/images/hbl-telecom.jpg",
    icon: Radio,
  },
  {
    title: "Renewable Energy",
    description: "Dependable energy storage for renewable power systems.",
    image: "/images/hbl-renewable-energy.jpg",
    icon: Sun,
  },
  {
    title: "Data Center",
    description: "Continuous backup power for critical data infrastructure.",
    image: "/images/hbl-data-center.jpg",
    icon: Server,
  },
  {
    title: "Industrial UPS",
    description: "Reliable battery backup for industrial UPS applications.",
    image: "/images/hbl-industrial-ups.jpg",
    icon: Building2,
  },
];

export default function HBLVRLA12VPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* TOP BANNER */}
      <section className="relative bg-[#101D32] overflow-hidden pt-[125px]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263C58]" />

        <div className="absolute -right-20 -top-28 w-96 h-96 rounded-full border-[45px] border-[#B88A3B]/10" />

        <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="max-w-3xl">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#E8D5A3]" />
              <span className="text-[#E8D5A3] text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em]">
                HBL Power Systems
              </span>
            </div>

            <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
              VRLA 12V
            </h1>

            <p className="text-white/75 text-base sm:text-lg font-medium mt-5 leading-8 max-w-2xl">
              Optimuz Series – Valve Regulated Lead Acid Batteries
              for reliable and uninterrupted power solutions.
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                12V Battery
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                AGM Technology
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                UPS Applications
              </span>
            </div>

          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="bg-[#F7F8FA] border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-5">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold">

            <a href="/products" className="text-[#B88A3B] hover:text-[#101D32]">
              Products
            </a>

            <ChevronRight className="w-4 h-4 text-gray-400" />

            <span className="text-gray-600">Lead Acid</span>

            <ChevronRight className="w-4 h-4 text-gray-400" />

            <span className="text-gray-600">
              Valve Regulated Lead Acid
            </span>

            <ChevronRight className="w-4 h-4 text-gray-400" />

            <span className="text-[#101D32] font-extrabold">VRLA 12 V</span>
          </div>
        </div>
      </div>

      {/* PRODUCT DETAILS */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-20">

        <div className="grid lg:grid-cols-[0.85fr_1.4fr] gap-10 lg:gap-16 items-start">

          {/* LEFT IMAGE AND BROCHURE */}
          <div className="lg:sticky lg:top-28">

            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_40px_rgba(16,29,50,0.08)] p-5 sm:p-7">

              <div className="flex items-center justify-center min-h-[280px] sm:min-h-[350px] bg-[#F8FAFC] rounded-xl p-5">
                <img
                  src="/images/hbl-vrla-battery.webp"
                  alt="HBL Optimuz VRLA 12V Battery"
                  className="w-full h-[300px] object-contain"
                />
              </div>

              <div className="mt-6">
                <h2 className="text-[#101D32] text-xl sm:text-2xl font-black">
                  HBL OPTIMUZ
                </h2>

                <p className="text-gray-500 text-sm font-semibold mt-2">
                  Valve Regulated Lead Acid Battery
                </p>
              </div>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full flex items-center justify-center gap-3 px-5 py-4 bg-[#101D32] text-[#E8D5A3] rounded-lg font-extrabold text-sm sm:text-base tracking-wide hover:bg-[#B88A3B] hover:text-white transition-all duration-300 shadow-md"
              >
                <Download className="w-5 h-5" />
                DOWNLOAD BROCHURE
              </a>

              <p className="text-center text-xs text-gray-400 mt-3 font-medium">
                Product brochure in PDF format
              </p>
            </div>
          </div>

          {/* RIGHT DESCRIPTION */}
          <div>

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#B88A3B]" />

              <span className="text-[#B88A3B] uppercase tracking-[0.2em] text-xs font-extrabold">
                HBL Battery Solutions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101D32] tracking-tight mb-7">
              VRLA 12V
            </h2>

            <div className="space-y-5 text-[#475569] text-[15px] sm:text-base leading-8 font-medium text-justify">

              <p>
                HBL manufactures a complete range of general purpose
                VRLA monoblocs – the Optimuz range.
              </p>

              <p>
                You never have to be unprepared for power failures with
                this reliable battery system by your side. Lead acid is
                one of the most durable and dependable battery
                technologies available in the market today. It is the
                most trusted and time-tested fall-back plan for most
                critical industries. It is used in diverse applications
                across aviation, military, telecommunications, data
                centers, UPS, emergency power systems, street lighting
                and railways.
              </p>

              <p>
                The Optimuz batteries are designed using Absorbent
                Glass Mat (AGM) separators that render the batteries
                spill-proof. The sealed construction ensures that the
                battery does not leak and is safe in any position.
              </p>

              <p>
                With a long life expectancy, lead acid batteries are
                cost-effective and meet advanced safety standards.
              </p>

              <p>
                Uninterrupted Power Supplies (UPS) is an integral part
                of critical infrastructure today. Batteries are the
                single most important element of UPS system. HBL takes
                pride in positioning itself as the industry leader in
                manufacturing reliable, safe, high-quality Sealed
                Maintenance Free batteries for UPS applications.
              </p>

              <p>
                With faster re-charge and high discharge performance,
                the batteries have handles for ease of installation.
              </p>

            </div>

            {/* PRODUCT HIGHLIGHTS */}
            <div className="grid sm:grid-cols-3 gap-4 mt-9">

              <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                <ShieldCheck className="w-7 h-7 text-[#B88A3B] mb-3" />
                <h3 className="text-[#101D32] font-extrabold text-sm">
                  Spill-Proof
                </h3>
                <p className="text-gray-500 text-xs leading-5 mt-2">
                  AGM separator technology.
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                <Zap className="w-7 h-7 text-[#B88A3B] mb-3" />
                <h3 className="text-[#101D32] font-extrabold text-sm">
                  High Discharge
                </h3>
                <p className="text-gray-500 text-xs leading-5 mt-2">
                  High discharge performance.
                </p>
              </div>

              <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                <BatteryCharging className="w-7 h-7 text-[#B88A3B] mb-3" />
                <h3 className="text-[#101D32] font-extrabold text-sm">
                  Easy Installation
                </h3>
                <p className="text-gray-500 text-xs leading-5 mt-2">
                  Handles for convenient installation.
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="bg-[#F7F8FA] border-y border-gray-200">

        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.25em]">
              Where It Works
            </span>

            <h2 className="text-[#101D32] text-3xl sm:text-4xl lg:text-5xl font-black mt-4">
              Applications
            </h2>

            <div className="w-16 h-1 bg-[#B88A3B] rounded-full mx-auto mt-5" />

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 font-medium">
              HBL VRLA batteries support dependable backup power
              across a wide range of critical applications.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {applications.map((application) => {
              const Icon = application.icon;

              return (
                <div
                  key={application.title}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-[0_15px_40px_rgba(16,29,50,0.12)] hover:-translate-y-2 transition-all duration-300"
                >

                  <div className="relative h-[210px] overflow-hidden bg-gray-100">

                    <img
                      src={application.image}
                      alt={application.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/75 to-transparent" />

                    <div className="absolute bottom-4 left-5">
                      <span className="w-10 h-10 rounded-lg bg-[#B88A3B] flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-[#101D32] group-hover:text-[#B88A3B] transition-colors">
                      {application.title}
                    </h3>

                    <p className="text-gray-500 text-sm leading-6 mt-2 font-medium">
                      {application.description}
                    </p>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-14">

        <div className="bg-[#101D32] rounded-2xl p-8 sm:p-12 text-center">

          <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black">
            Looking for Reliable Battery Solutions?
          </h2>

          <p className="text-white/65 text-sm sm:text-base mt-4 leading-7">
            Contact Susheen Techno Power Systems for HBL VRLA
            battery enquiries and product information.
          </p>

          <a
            href={`mailto:${site.emails[0]}?subject=${encodeURIComponent("HBL VRLA 12V Battery Enquiry")}`}
            className="inline-flex items-center justify-center gap-3 mt-7 px-8 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#A4782E] hover:-translate-y-1 transition-all duration-300"
          >
            Enquire Now
            <ChevronRight className="w-5 h-5" />
          </a>

        </div>
      </section>

    </main>
  );
}
