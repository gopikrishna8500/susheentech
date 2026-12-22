
import { useState } from "react";

import {
  Download,
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  Settings,
  Server,
  Building2,
  Wifi,
  HeartPulse,
  MessageCircle,
} from "lucide-react";

const brochureUrl =
  "https://lentoindia.com/storage/products/Lento%20zector%20series%20%281Kva%20~%203Kva%29_compressed.pdf?utm_source=chatgpt.com";

const phoneNumber = "919701803035";

const handleEnquiry = () => {
  const message = `Hello Susheen Techno Power Systems,

I am interested in the Lento Zector Series Online UPS (1 kVA - 3 kVA).

Please share the following details:

- Available models (Zector 901, 902 and 903)
- Latest pricing and discounts
- Technical specifications
- Battery backup and configuration details
- Warranty details
- Availability and delivery
- Quotation

Application:
Data Center / Healthcare / IT and Networking / Industrial

Please contact me with the product details and quotation.

Thank you.`;

  const enquiryUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  window.open(enquiryUrl, "_blank", "noopener,noreferrer");
};

const applications = [
  {
    title: "Data Centers",
    description:
      "Reliable power protection for servers and critical data infrastructure.",
    icon: Server,
  },
  {
    title: "Healthcare",
    description:
      "Continuous power protection for sensitive medical equipment.",
    icon: HeartPulse,
  },
  {
    title: "IT and Networking",
    description:
      "Stable backup power for networking and communication systems.",
    icon: Wifi,
  },
  {
    title: "Industrial",
    description:
      "Power protection for essential industrial equipment and operations.",
    icon: Building2,
  },
];

const specifications = [
  ["Models", "Zector 901, 902, 903"],
  ["Capacity", "1 kVA / 1 kW, 2 kVA / 2 kW, 3 kVA / 3 kW"],
  ["Technology", "Online Double Conversion with DSP Control"],
  ["Transfer Time", "0 ms (Mains to Battery Mode)"],
  ["Display", "LCD + LED"],
  ["Communication", "RS232 Standard"],
  ["Optional Connectivity", "USB / RS485 / Dry Contacts / SNMP"],
];

export default function LentoZector1To3KVA() {
  const [imageError, setImageError] = useState(false);

  return (
    <main className="min-h-screen bg-white overflow-hidden">

      {/* HERO BANNER */}

      <section className="relative bg-[#101D32] overflow-hidden pt-[125px]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263C58]" />

        <div className="absolute -right-20 -top-28 w-72 h-72 sm:w-96 sm:h-96 rounded-full border-[35px] sm:border-[45px] border-[#B88A3B]/10" />

        <div className="absolute -right-10 bottom-[-100px] w-64 h-64 rounded-full border border-[#E8D5A3]/10" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-20">
          <div className="max-w-3xl">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#E8D5A3]" />

              <span className="text-[#E8D5A3] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.25em]">
                Lento Power Solutions
              </span>
            </div>

            <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight break-words">
              Zector Series
            </h1>

            <p className="text-[#E8D5A3] text-lg sm:text-2xl font-bold mt-3">
              Online UPS (1 kVA - 3 kVA)
            </p>

            <p className="text-white/75 text-sm sm:text-lg font-medium mt-5 leading-7 sm:leading-8 max-w-2xl">
              Lento Zector Series Online UPS – 1 kVA to 3 kVA.
              Advanced power protection designed for critical
              equipment and uninterrupted operations.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3 mt-7">
              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                1–3 kVA
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                Online Double Conversion
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                DSP Control
              </span>
            </div>

            <button
              onClick={handleEnquiry}
              className="inline-flex items-center justify-center gap-3 mt-8 px-7 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#A4782E] hover:-translate-y-1 transition-all duration-300 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp
            </button>

          </div>
        </div>
      </section>

      {/* BREADCRUMB */}

      <div className="bg-[#F7F5F0] border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-5">

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold">

            <a href="/" className="text-gray-500 hover:text-[#B88A3B] transition">
              Home
            </a>

            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />

            <a href="/products" className="text-[#B88A3B] hover:text-[#101D32] transition">
              Products
            </a>

            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />

            <span className="text-gray-600">
              Online UPS
            </span>

            <ChevronRight className="w-4 h-4 text-gray-400 shrink-0" />

            <span className="text-[#101D32] font-extrabold break-words">
              Lento Zector Series 1–3 kVA
            </span>

          </div>
        </div>
      </div>

      {/* PRODUCT DETAILS */}

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">

        <div className="grid lg:grid-cols-[0.85fr_1.4fr] gap-8 lg:gap-14 items-start">

          {/* LEFT IMAGE AND BROCHURE */}

          <div className="lg:sticky lg:top-28 min-w-0">

            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_40px_rgba(16,29,50,0.08)] p-4 sm:p-7">

              <div className="flex items-center justify-center min-h-[260px] sm:min-h-[350px] bg-[#F7F5F0] rounded-xl p-4 sm:p-5">

                {!imageError ? (
                  <img
                    src="/images/lento-zector-1-3kva.jpeg"
                    alt="Lento Zector Series Online UPS 1 to 3 kVA"
                    className="w-full h-[260px] sm:h-[320px] object-contain"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="text-center text-[#101D32]">
                    <Zap className="w-16 h-16 sm:w-20 sm:h-20 text-[#B88A3B] mx-auto" />

                    <p className="font-extrabold mt-3">
                      LENTO ZECTOR
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Online UPS | 1–3 kVA
                    </p>
                  </div>
                )}

              </div>

              <div className="mt-6">

                <h2 className="text-[#101D32] text-xl sm:text-2xl font-black">
                  LENTO ZECTOR SERIES
                </h2>

                <p className="text-gray-500 text-sm font-semibold mt-2">
                  Online Double Conversion UPS
                </p>

                <div className="w-14 h-1 bg-[#B88A3B] rounded-full mt-4" />

              </div>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full flex items-center justify-center gap-3 px-4 sm:px-5 py-4 bg-[#101D32] text-[#E8D5A3] rounded-lg font-extrabold text-sm sm:text-base tracking-wide hover:bg-[#B88A3B] hover:text-white transition-all duration-300 shadow-md"
              >
                <Download className="w-5 h-5 shrink-0" />
                DOWNLOAD BROCHURE
              </a>

              <p className="text-center text-xs text-gray-400 mt-3 font-medium">
                Product brochure in PDF format
              </p>

            </div>
          </div>

          {/* RIGHT DESCRIPTION */}

          <div className="min-w-0">

            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#B88A3B]" />

              <span className="text-[#B88A3B] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs font-extrabold">
                Lento Online UPS Solutions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101D32] tracking-tight mb-7 break-words">
              Zector Series 1–3 kVA
            </h2>

            <div className="space-y-5 text-[#475569] text-sm sm:text-base leading-7 sm:leading-8 font-medium">

              <p>
                The Lento Zector Series is an online UPS range designed
                to provide reliable and continuous power protection for
                sensitive equipment and critical applications.
              </p>

              <p>
                Its online double-conversion technology helps provide
                consistent power to connected equipment. DSP-based
                control supports accurate and dependable UPS operation.
              </p>

              <p>
                Active Power Factor Correction (PFC) is incorporated
                to support efficient input power management.
              </p>

              <p>
                The series includes an LCD interface with configurable
                settings, allowing users to monitor and manage important
                UPS operating parameters.
              </p>

              <p>
                Battery management features help manage battery
                operation, while available communication options
                support monitoring and integration requirements.
              </p>

              <p>
                With capacities from 1 kVA to 3 kVA, the Zector Series
                is suitable for a range of applications requiring
                dependable power backup and protection.
              </p>

            </div>

            {/* TECHNICAL SPECIFICATIONS */}

            <div className="mt-10">

              <div className="mb-5">
                <p className="text-[#B88A3B] text-xs font-extrabold uppercase tracking-[0.2em]">
                  Product Information
                </p>

                <h3 className="text-[#101D32] text-2xl sm:text-3xl font-black mt-2">
                  Technical Specifications
                </h3>
              </div>

              <div className="rounded-xl border border-gray-200 overflow-hidden shadow-sm">

                <div className="bg-[#101D32] text-white px-4 sm:px-5 py-4">
                  <h4 className="font-extrabold text-sm sm:text-base">
                    Zector Series Specifications
                  </h4>
                </div>

                <div className="divide-y divide-gray-200">

                  {specifications.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-1 sm:grid-cols-[minmax(130px,0.75fr)_1.5fr]"
                    >
                      <div className="px-4 sm:px-5 py-3 sm:py-4 bg-[#F7F5F0] text-[#101D32] font-bold text-sm">
                        {label}
                      </div>

                      <div className="px-4 sm:px-5 py-3 sm:py-4 text-gray-600 text-sm leading-6 break-words">
                        {value}
                      </div>
                    </div>
                  ))}

                </div>
              </div>

              <p className="text-xs text-gray-400 mt-3 leading-5">
                Specifications and configurations may vary by model. Please refer to
                the official product brochure for complete technical details.
              </p>

            </div>

            {/* PRODUCT HIGHLIGHTS */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-9">

              <div className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100 hover:border-[#B88A3B]/50 hover:shadow-md transition">
                <ShieldCheck className="w-7 h-7 text-[#B88A3B] mb-3" />

                <h3 className="text-[#101D32] font-extrabold text-sm">
                  Online Protection
                </h3>

                <p className="text-gray-500 text-xs leading-5 mt-2">
                  Online double-conversion technology.
                </p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100 hover:border-[#B88A3B]/50 hover:shadow-md transition">
                <Activity className="w-7 h-7 text-[#B88A3B] mb-3" />

                <h3 className="text-[#101D32] font-extrabold text-sm">
                  DSP Control
                </h3>

                <p className="text-gray-500 text-xs leading-5 mt-2">
                  Digital signal processor-based control.
                </p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100 hover:border-[#B88A3B]/50 hover:shadow-md transition">
                <Zap className="w-7 h-7 text-[#B88A3B] mb-3" />

                <h3 className="text-[#101D32] font-extrabold text-sm">
                  Active PFC
                </h3>

                <p className="text-gray-500 text-xs leading-5 mt-2">
                  Active power factor correction.
                </p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100 hover:border-[#B88A3B]/50 hover:shadow-md transition">
                <Settings className="w-7 h-7 text-[#B88A3B] mb-3" />

                <h3 className="text-[#101D32] font-extrabold text-sm">
                  Battery Management
                </h3>

                <p className="text-gray-500 text-xs leading-5 mt-2">
                  Intelligent battery management features.
                </p>
              </div>

            </div>

            <button
              onClick={handleEnquiry}
              className="inline-flex items-center justify-center gap-3 mt-8 px-7 py-4 bg-[#101D32] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#192B46] hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5 text-[#E8D5A3]" />
              Enquire About Lento Zector
              <ChevronRight className="w-5 h-5 text-[#E8D5A3]" />
            </button>

          </div>
        </div>
      </section>

      {/* APPLICATIONS */}

      <section className="bg-[#F7F5F0] border-y border-gray-200">

        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">

          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">

            <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] sm:tracking-[0.25em]">
              Where It Works
            </span>

            <h2 className="text-[#101D32] text-3xl sm:text-4xl lg:text-5xl font-black mt-4">
              Applications
            </h2>

            <div className="w-16 h-1 bg-[#B88A3B] rounded-full mx-auto mt-5" />

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 font-medium">
              Lento Zector UPS solutions can support equipment and
              infrastructure that require dependable power protection.
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

            {applications.map((application) => {
              const Icon = application.icon;

              return (
                <div
                  key={application.title}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-[0_15px_40px_rgba(16,29,50,0.12)] hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300"
                >

                  <div className="h-[140px] sm:h-[170px] flex items-center justify-center bg-gradient-to-br from-[#101D32] to-[#263C58]">

                    <Icon className="w-14 h-14 sm:w-16 sm:h-16 text-[#E8D5A3] group-hover:scale-110 transition-transform duration-300" />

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

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-14">

        <div className="relative overflow-hidden bg-[#101D32] rounded-2xl p-7 sm:p-10 lg:p-14 text-center">

          <div className="absolute -right-16 -top-20 w-56 h-56 rounded-full border-[30px] border-[#B88A3B]/10" />

          <div className="absolute -left-16 -bottom-20 w-48 h-48 rounded-full border-[25px] border-[#E8D5A3]/10" />

          <div className="relative">

            <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-full bg-[#B88A3B] text-white flex items-center justify-center mb-6">
              <Zap size={30} />
            </div>

            <p className="text-[#E8D5A3] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
              Susheen Techno Power Systems
            </p>

            <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black mt-3">
              Looking for Reliable UPS Solutions?
            </h2>

            <p className="text-white/65 text-sm sm:text-base mt-4 leading-7 max-w-2xl mx-auto">
              Contact Susheen Techno Power Systems for Lento Zector
              Series 1–3 kVA enquiries and product information.
            </p>

            <button
              onClick={handleEnquiry}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 mt-7 px-7 sm:px-8 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#A4782E] hover:-translate-y-1 transition-all duration-300 shadow-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp
              <ChevronRight className="w-5 h-5" />
            </button>

          </div>
        </div>
      </section>

    </main>
  );
}
