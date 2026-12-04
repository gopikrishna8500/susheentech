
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

export default function ExidePowersafePlusPage() {
  const { navigate } = useRouter();

  return (
    <main className="bg-white pt-[128px] sm:pt-[138px]">

      {/* HERO BANNER */}
      <section className="relative overflow-hidden bg-[#101D32]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#28445f]" />

        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-[#B88A3B]/20" />
        <div className="absolute -right-10 -bottom-40 h-96 w-96 rounded-full border border-[#B88A3B]/20" />

        <div className="relative mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:py-20">
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full border border-[#E8D5A3]/40 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#E8D5A3]">
              <BatteryCharging size={16} />
              Industrial Battery Solutions
            </span>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
              EXIDE POWERSAFE PLUS
              <span className="mt-2 block text-[#E8D5A3]">
                VRLA Battery Range
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Reliable, sealed and maintenance-free battery solutions
              designed to deliver uninterrupted power for your critical
              applications.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={() => navigate(enquiryUrl)}
                className="inline-flex items-center gap-3 rounded-lg bg-[#B88A3B] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#a4772e]"
              >
                <MessageCircle size={19} />
                Enquire Now
                <ArrowRight size={17} />
              </button>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-lg border border-white/40 bg-white/10 px-7 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-white/20"
              >
                <Download size={19} />
                Download Catalogue
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-gray-100 bg-[#F7F5F0]">
        <div className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10">
          <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
            <button
              onClick={() => navigate("/")}
              className="text-gray-500 hover:text-[#B88A3B]"
            >
              Home
            </button>

            <span className="text-gray-400">»</span>

            <button
              onClick={() => navigate("/products")}
              className="text-gray-500 hover:text-[#B88A3B]"
            >
              Products
            </button>

            <span className="text-gray-400">»</span>

            <span className="text-gray-500">Batteries</span>

            <span className="text-gray-400">»</span>

            <span className="font-extrabold text-[#101D32]">
              EXIDE Powersafe Plus Range
            </span>
          </div>
        </div>
      </div>

      {/* PRODUCT INTRODUCTION */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* LEFT IMAGE */}
          <div>
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-[#F8F9FB] p-5 shadow-[0_15px_45px_rgba(16,29,50,0.08)] sm:p-8">
              <img
                src="https://docs.exideindustries.com/images/exide-powersafe-plus-desk.jpg"
                alt="Exide Powersafe Plus VRLA battery"
                className="mx-auto max-h-[430px] w-full object-contain"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#B88A3B]/20 bg-[#F7F5F0] p-5">
              <div>
                <p className="text-lg font-extrabold text-[#101D32]">
                  EXIDE Powersafe Plus
                </p>
                <p className="mt-1 text-sm font-medium text-gray-500">
                  Institutional UPS Battery Range
                </p>
              </div>

              <a
                href={catalogueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#B88A3B] transition hover:text-[#101D32]"
              >
                <Download size={18} />
                DOWNLOAD CATALOGUE
              </a>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#B88A3B]">
              EXIDE BATTERIES
            </span>

            <h2 className="mt-3 text-3xl font-extrabold leading-tight text-[#101D32] sm:text-4xl">
              Exide Powersafe Plus Range
            </h2>

            <div className="mt-5 h-1 w-20 rounded-full bg-[#B88A3B]" />

            <p className="mt-7 text-[15px] font-medium leading-8 text-gray-600 sm:text-base">
              Presenting improved EXIDE Powersafe Plus Range for
              uninterrupted power for all your critical needs. It is
              Sealed, Maintenance-free VRLA, with enhanced design
              features which provides you with a higher performance
              and reliability.
            </p>

            <p className="mt-5 text-[15px] font-medium leading-8 text-gray-600 sm:text-base">
              It goes without saying that EXIDE Powersafe Plus is
              suited for Indian application conditions evolved over
              20+ years technology revolution. No wonder it is
              approved by all major OEMs and Institutional customers
              and is considered to be the Power Pack of present
              &amp; future.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-[#F7F5F0] p-4">
                <ShieldCheck className="shrink-0 text-[#B88A3B]" size={27} />
                <span className="text-sm font-bold text-[#101D32]">
                  Sealed Maintenance Free
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#F7F5F0] p-4">
                <Zap className="shrink-0 text-[#B88A3B]" size={27} />
                <span className="text-sm font-bold text-[#101D32]">
                  Reliable Power Performance
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#F7F5F0] p-4">
                <Leaf className="shrink-0 text-[#B88A3B]" size={27} />
                <span className="text-sm font-bold text-[#101D32]">
                  Eco-Friendly Design
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-[#F7F5F0] p-4">
                <BatteryCharging className="shrink-0 text-[#B88A3B]" size={27} />
                <span className="text-sm font-bold text-[#101D32]">
                  UPS Battery Solutions
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate(enquiryUrl)}
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-[#101D32] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#B88A3B]"
            >
              <MessageCircle size={19} />
              Enquiry About This Battery
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-[#F7F5F0] py-16 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10">

          <div className="mb-12 text-center">
            <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#B88A3B]">
              Product Advantages
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-[#101D32] sm:text-4xl">
              Features of EXIDE Powersafe Plus
            </h2>

            <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#B88A3B]" />

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-500">
              Enhanced design features provide improved performance,
              reliability and convenience for critical power applications.
            </p>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

            <div className="overflow-hidden rounded-2xl bg-white p-4 shadow-lg">
              <img
                src="https://docs.exideindustries.com/images/exide-powersafe-plus-body.jpg"
                alt="Exide Powersafe Plus battery features"
                className="w-full rounded-xl object-contain"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0 text-[#B88A3B]"
                  />

                  <span className="text-sm font-bold leading-6 text-[#101D32]">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL ENQUIRY SECTION */}
      <section className="bg-[#101D32] px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

          <div>
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8D5A3]">
              Need More Information?
            </span>

            <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              Looking for EXIDE Powersafe Plus Batteries?
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/65">
              Contact Susheen Techno Power Systems for product
              enquiries and assistance.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <button
              onClick={() => navigate(enquiryUrl)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#B88A3B] px-6 py-4 text-sm font-extrabold text-white transition hover:bg-[#a4772e]"
            >
              <MessageCircle size={18} />
              Enquire Now
            </button>

            <a
              href={catalogueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              <Download size={18} />
              Download PDF
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
