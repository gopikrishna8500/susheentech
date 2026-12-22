
import {
  Download,
  ChevronRight,
  ShieldCheck,
  Zap,
  Activity,
  Server,
  Building2,
  HeartPulse,
  Factory,
  Network,
  BatteryCharging,
  MessageCircle,
} from "lucide-react";

// =========================================
// BROCHURE & WHATSAPP ENQUIRY
// =========================================

const brochureUrl =
  "https://lentoindia.com/storage/products/Lento%20zector%20series%20%286Kva%20~%2010Kva%29_compressed.pdf";

const phoneNumber = "919701803035";

const enquiryMessage = `Hello Susheen Techno Power Systems,

I am interested in the Lento Zector Series Online UPS (6 kVA - 10 kVA).

Please share the following details:

- Available models (6 kVA and 10 kVA)
- Latest pricing and discounts
- Technical specifications
- Battery configuration options
- Warranty details
- Availability and delivery
- Installation and service support

Please help me select the suitable UPS model for my requirements.

Thank you.`;

const enquiryUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
  enquiryMessage
)}`;

// =========================================
// FEATURES
// =========================================

const features = [
  "High-frequency online double-conversion technology",
  "Advanced DSP and 3-level technology",
  "Output power factor 1.0",
  "Active power factor correction (APFC), input power factor up to 0.99",
  "High efficiency up to 95%, and up to 98% in ECO mode",
  "Advanced digital parallel technology",
  "Wide input voltage range of 110–288 Vac",
  "Frequency range of 40–70 Hz",
  "50 / 60 Hz frequency auto-sensing",
  "Frequency conversion modes: 50 Hz input / 60 Hz output or 60 Hz input / 50 Hz output",
  "Dual-input design supporting independent bypass",
  "Flexible battery configuration: 16–20 batteries",
  "Digitally controlled charger with charging current up to 12 A (optional)",
  "Intelligent battery management and automatic charging control",
  "Ability to switch on the UPS using batteries",
  "Delayed restart when mains power is restored",
  "Temperature-controlled intelligent fan",
  "LCD + LED display with multifunction keys",
  "Self-diagnostic function and event logs",
  "Advanced communication interfaces",
];

// =========================================
// APPLICATIONS
// =========================================

const applications = [
  {
    title: "Data Centers",
    description:
      "Power backup for servers, data centers and IT infrastructure.",
    icon: Server,
  },
  {
    title: "Telecom & Networks",
    description:
      "Power protection for telecom and communication infrastructure.",
    icon: Network,
  },
  {
    title: "Hospitals",
    description:
      "Backup power for medical equipment and critical healthcare systems.",
    icon: HeartPulse,
  },
  {
    title: "Banking & Finance",
    description:
      "Power continuity for banking systems, ATMs and financial institutions.",
    icon: Building2,
  },
  {
    title: "Industrial Automation",
    description:
      "Power protection for industrial automation and process control.",
    icon: Factory,
  },
  {
    title: "Commercial Facilities",
    description:
      "Reliable backup for offices, laboratories and sensitive equipment.",
    icon: Activity,
  },
];

// =========================================
// TECHNICAL SPECIFICATIONS
// =========================================

const specifications = [
  {
    category: "INPUT",
    rows: [
      ["Input wiring", "Single-phase three-wire (1Φ + N + PE)"],
      ["Rated voltage", "208 / 220 / 230 / 240 Vac"],
      [
        "Voltage range",
        "110–176 Vac (linear derating between 50% and 100% load); 176–288 Vac (no derating)",
      ],
      ["Rated frequency", "50 / 60 Hz (auto-sensing)"],
      ["Frequency range", "40–70 Hz"],
      ["Input power factor", "≥ 0.99"],
      ["Bypass voltage range", "-40% to +15% (settable)"],
      ["Total harmonic distortion (THDi)", "≤ 5%"],
    ],
  },
  {
    category: "OUTPUT",
    rows: [
      ["Output wiring", "Single-phase three-wire (1Φ + N + PE)"],
      ["Rated voltage", "208 (PF = 0.9) / 220 / 230 / 240 Vac"],
      ["Voltage regulation", "±1%"],
      [
        "Frequency",
        "Synchronized to bypass in mains mode; 50 / 60 Hz ± 0.1% in battery mode",
      ],
      ["Waveform", "Sinusoidal"],
      ["Output power factor", "1"],
      [
        "Total harmonic distortion (THDv)",
        "≤ 1% (linear load); ≤ 4% (non-linear load)",
      ],
      ["Crest factor", "3:1"],
      [
        "Overload",
        "105%–110% for 10 min; 110%–125% for 1 min; 126%–150% for 30 sec",
      ],
    ],
  },
  {
    category: "BATTERIES",
    rows: [
      ["DC voltage", "192 Vdc (192–240 Vdc settable)"],
      ["Number of batteries", "16 pcs (16–20 settable)"],
      ["6 kVA standard model", "12 V / 7 Ah × 16"],
      ["10 kVA standard model", "12 V / 9 Ah × 16"],
      [
        "Charging current",
        "Standard model: 1 A; Long-time model: 5 A default, 1–5 A settable; 12 A optional",
      ],
      [
        "Recharge time",
        "Standard model: 90% capacity restored in 8 hours; long-time model depends on battery capacity",
      ],
    ],
  },
  {
    category: "SYSTEM",
    rows: [
      [
        "Efficiency",
        "≥ 94% at 100% load; maximum 95% at 60% load; ≥ 98% in ECO mode",
      ],
      ["Transfer time", "0 ms"],
      ["Maximum parallel connections", "4"],
      [
        "Protections",
        "Short-circuit, overload, overtemperature, battery low voltage, overvoltage, undervoltage and fan failure",
      ],
      [
        "Communications",
        "RS232 standard; USB / RS485 / dry contacts / SNMP / battery temperature compensation optional",
      ],
      ["Display", "LCD + LED"],
    ],
  },
  {
    category: "OTHERS",
    rows: [
      ["Operating temperature", "0°C–40°C"],
      ["Storage temperature", "-25°C–55°C (without battery)"],
      ["Relative humidity", "0–95% (non-condensing)"],
      [
        "Altitude",
        "≤ 1000 m; derating 1% for each additional 100 m",
      ],
      ["IP rating", "IP20"],
      ["Noise level at 1 m", "6 kVA: ≤ 55 dB; 10 kVA: ≤ 58 dB"],
    ],
  },
];

// =========================================
// COMPONENT
// =========================================

export default function LentoZector6To10KVA() {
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
                Lento Online UPS
              </span>
            </div>

            <h1 className="text-white text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight break-words">
              Zector Series
            </h1>

            <p className="text-[#E8D5A3] text-lg sm:text-2xl font-bold mt-3">
              Online UPS (6 kVA - 10 kVA)
            </p>

            <p className="text-white/75 text-sm sm:text-lg font-medium mt-5 leading-7 sm:leading-8 max-w-2xl">
              High-frequency online double-conversion UPS with
              advanced DSP control, intelligent battery management
              and reliable power protection.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3 mt-7">
              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                6 kVA - 10 kVA
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                Online Double Conversion
              </span>

              <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-bold">
                Power Factor 1.0
              </span>
            </div>

            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 mt-8 px-7 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#A4782E] transition-all duration-300 shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp
              <ChevronRight className="w-5 h-5" />
            </a>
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

            <span className="text-[#101D32] font-extrabold break-words">
              Lento Zector Series 6–10 kVA
            </span>
          </div>
        </div>
      </div>

      {/* PRODUCT INTRODUCTION */}

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-[0.85fr_1.4fr] gap-8 lg:gap-14 items-start">

          {/* PRODUCT IMAGE */}

          <div className="lg:sticky lg:top-28 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-[0_12px_40px_rgba(16,29,50,0.08)] p-4 sm:p-7">
              <div className="flex items-center justify-center min-h-[260px] sm:min-h-[350px] bg-[#F7F5F0] rounded-xl p-4 sm:p-5">
                <img
                  src="/images/lento-zector-6-10kva.jpeg"
                  alt="Lento Zector Series Online UPS 6 kVA to 10 kVA"
                  className="w-full h-[260px] sm:h-[320px] object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <h2 className="text-[#101D32] text-xl sm:text-2xl font-black mt-6">
                LENTO ZECTOR SERIES
              </h2>

              <p className="text-gray-500 text-sm font-semibold mt-2">
                Online Double Conversion UPS
              </p>

              <div className="w-14 h-1 bg-[#B88A3B] rounded-full mt-4" />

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
                Official Lento Zector Series brochure
              </p>
            </div>
          </div>

          {/* PRODUCT DESCRIPTION */}

          <div className="min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-[3px] bg-[#B88A3B]" />

              <span className="text-[#B88A3B] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs font-extrabold">
                Powered by Lento
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101D32] tracking-tight break-words">
              Lento Zector Series
            </h2>

            <p className="text-[#B88A3B] text-sm sm:text-base font-extrabold mt-3">
              Three-Wire Single-Phase Online UPS | 6 kVA - 10 kVA
            </p>

            <div className="space-y-5 text-[#475569] text-sm sm:text-base leading-7 sm:leading-8 font-medium mt-7">
              <p>
                The Lento Zector Series 6–10 kVA Online UPS uses
                high-frequency online double-conversion technology
                with advanced DSP and 3-level control technology.
                It is designed to provide continuous, clean and
                stable power for critical equipment and business operations.
              </p>

              <p>
                The series features active power factor correction,
                flexible battery configuration, intelligent battery
                management, digital parallel technology and multiple
                communication options.
              </p>
            </div>

            {/* METRIC CARDS */}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-9">
              <div className="bg-[#F7F5F0] rounded-xl p-4 text-center border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#101D32]">6–10</p>
                <p className="text-xs font-bold text-gray-500 mt-2">kVA Capacity</p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-4 text-center border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#101D32]">1.0</p>
                <p className="text-xs font-bold text-gray-500 mt-2">Output Power Factor</p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-4 text-center border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#101D32]">0 ms</p>
                <p className="text-xs font-bold text-gray-500 mt-2">Transfer Time</p>
              </div>

              <div className="bg-[#F7F5F0] rounded-xl p-4 text-center border border-gray-100">
                <p className="text-2xl sm:text-3xl font-black text-[#101D32]">4 Units</p>
                <p className="text-xs font-bold text-gray-500 mt-2">Maximum Parallel</p>
              </div>
            </div>

            {/* ENQUIRY BUTTON */}

            <a
              href={enquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 mt-8 px-7 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm sm:text-base hover:bg-[#A4782E] transition-all duration-300 shadow-md"
            >
              <MessageCircle className="w-5 h-5" />
              Enquire on WhatsApp
              <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}

      <section className="bg-[#F7F5F0] border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
          <div className="max-w-3xl mb-10 sm:mb-12">
            <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
              Performance & Technology
            </span>

            <h2 className="text-[#101D32] text-3xl sm:text-4xl lg:text-5xl font-black mt-4">
              Key Features
            </h2>

            <div className="w-16 h-1 bg-[#B88A3B] rounded-full mt-5" />

            <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 font-medium">
              Advanced power protection technology designed for
              demanding applications and reliable operation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start gap-4 bg-white rounded-xl border border-gray-200 p-4 sm:p-5 shadow-sm hover:shadow-md hover:border-[#B88A3B]/50 transition-all duration-300"
              >
                <div className="w-9 h-9 shrink-0 rounded-lg bg-[#101D32] flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#E8D5A3]" />
                </div>

                <p className="text-gray-600 text-sm leading-6 font-semibold">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AVAILABLE MODELS */}

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="mb-8">
          <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
            Product Range
          </span>

          <h2 className="text-[#101D32] text-3xl sm:text-4xl font-black mt-3">
            Available Models
          </h2>

          <div className="w-16 h-1 bg-[#B88A3B] rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="bg-[#F7F5F0] rounded-xl p-5 sm:p-7 border border-gray-200">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#B88A3B] font-extrabold text-xs uppercase tracking-wider">
                6 kVA Model
              </span>
              <Zap className="w-6 h-6 text-[#B88A3B]" />
            </div>

            <h3 className="text-[#101D32] text-2xl font-black mt-4">
              0611 L / 0611 B
            </h3>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3 border-b border-gray-200 pb-3">
                <span className="text-gray-500 font-medium">Rated Power</span>
                <span className="text-[#101D32] font-extrabold">6 kW</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500 font-medium">Battery Model</span>
                <span className="text-[#101D32] font-extrabold">Standard / Long-time</span>
              </div>
            </div>
          </div>

          <div className="bg-[#F7F5F0] rounded-xl p-5 sm:p-7 border border-gray-200">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#B88A3B] font-extrabold text-xs uppercase tracking-wider">
                10 kVA Model
              </span>
              <Zap className="w-6 h-6 text-[#B88A3B]" />
            </div>

            <h3 className="text-[#101D32] text-2xl font-black mt-4">
              1011 L / 1011 B
            </h3>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-3 border-b border-gray-200 pb-3">
                <span className="text-gray-500 font-medium">Rated Power</span>
                <span className="text-[#101D32] font-extrabold">10 kW</span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500 font-medium">Battery Model</span>
                <span className="text-[#101D32] font-extrabold">Standard / Long-time</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-4 leading-5">
          Model codes and battery configurations are based on the supplied
          Lento brochure. Please confirm the exact model when enquiring.
        </p>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}

      <section className="bg-[#F7F5F0] border-y border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
          <div className="mb-9 sm:mb-12">
            <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
              Detailed Product Information
            </span>

            <h2 className="text-[#101D32] text-3xl sm:text-4xl lg:text-5xl font-black mt-3">
              Technical Specifications
            </h2>

            <div className="w-16 h-1 bg-[#B88A3B] rounded-full mt-5" />
          </div>

          <div className="space-y-6">
            {specifications.map((section) => (
              <div
                key={section.category}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm"
              >
                <div className="bg-[#101D32] px-5 sm:px-7 py-4">
                  <h3 className="text-[#E8D5A3] font-extrabold text-sm sm:text-base tracking-wider">
                    {section.category}
                  </h3>
                </div>

                <div className="divide-y divide-gray-100">
                  {section.rows.map(([label, value]) => (
                    <div
                      key={label}
                      className="grid grid-cols-1 md:grid-cols-[280px_minmax(0,1fr)]"
                    >
                      <div className="bg-[#F7F5F0] px-4 sm:px-6 py-3 sm:py-4 text-[#101D32] text-sm font-bold">
                        {label}
                      </div>

                      <div className="px-4 sm:px-6 py-3 sm:py-4 text-gray-600 text-sm leading-6 break-words min-w-0">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-400 mt-6 leading-6">
            S means standard model and H means long-time model.
            Specifications are based on the official Lento brochure and
            are subject to change without notice. Please confirm final
            configurations with the manufacturer.
          </p>
        </div>
      </section>

      {/* APPLICATIONS */}

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 py-14 sm:py-16 lg:py-20">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-[#B88A3B] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
            Where It Works
          </span>

          <h2 className="text-[#101D32] text-3xl sm:text-4xl lg:text-5xl font-black mt-4">
            Applications
          </h2>

          <div className="w-16 h-1 bg-[#B88A3B] rounded-full mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {applications.map((application) => {
            const Icon = application.icon;

            return (
              <div
                key={application.title}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-[0_15px_40px_rgba(16,29,50,0.12)] hover:-translate-y-1 sm:hover:-translate-y-2 transition-all duration-300"
              >
                <div className="h-[130px] sm:h-[155px] flex items-center justify-center bg-gradient-to-br from-[#101D32] to-[#263C58]">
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
      </section>

      {/* FINAL ENQUIRY SECTION */}

      <section className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pb-12 sm:pb-16">
        <div className="relative overflow-hidden bg-[#101D32] rounded-2xl p-7 sm:p-10 lg:p-14">
          <div className="absolute -right-16 -top-20 w-56 h-56 rounded-full border-[30px] border-[#B88A3B]/10" />

          <div className="absolute -left-16 -bottom-20 w-48 h-48 rounded-full border-[25px] border-[#E8D5A3]/10" />

          <div className="relative grid lg:grid-cols-[1fr_auto] items-center gap-8">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <BatteryCharging className="w-8 h-8 text-[#E8D5A3]" />

                <span className="text-[#E8D5A3] text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em]">
                  Susheen Techno Power Systems
                </span>
              </div>

              <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black">
                Looking for a Reliable Online UPS?
              </h2>

              <p className="text-white/65 text-sm sm:text-base mt-4 leading-7 max-w-2xl">
                Contact Susheen Techno Power Systems for details about
                the Lento Zector Series 6–10 kVA Online UPS, model
                selection and product enquiries.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-[230px]">
              <a
                href={enquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-5 py-4 bg-[#B88A3B] text-white rounded-lg font-extrabold text-sm hover:bg-[#A4782E] transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                Enquire on WhatsApp
                <ChevronRight className="w-5 h-5" />
              </a>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 px-5 py-4 bg-white/10 border border-white/20 text-[#E8D5A3] rounded-lg font-extrabold text-sm hover:bg-white/20 transition-all duration-300"
              >
                <Download className="w-5 h-5" />
                Download Brochure
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
