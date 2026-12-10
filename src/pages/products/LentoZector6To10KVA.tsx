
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
} from "lucide-react";

import { site } from "@/lib/site";

const brochureUrl =
  "https://lentoindia.com/storage/products/Lento%20zector%20series%20%286Kva%20~%2010Kva%29_compressed.pdf";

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

const applications = [
  {
    icon: Server,
    title: "Data Centers",
    description: "Power backup for servers, data centers and IT infrastructure.",
  },
  {
    icon: Network,
    title: "Telecom & Networks",
    description: "Power protection for telecom and communication infrastructure.",
  },
  {
    icon: HeartPulse,
    title: "Hospitals",
    description: "Backup power for medical equipment and critical healthcare systems.",
  },
  {
    icon: Building2,
    title: "Banking & Finance",
    description: "Power continuity for banking systems, ATMs and financial institutions.",
  },
  {
    icon: Factory,
    title: "Industrial Automation",
    description: "Power protection for industrial automation and process control.",
  },
  {
    icon: Activity,
    title: "Commercial Facilities",
    description: "Reliable backup for offices, laboratories and sensitive equipment.",
  },
];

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
      ["Total harmonic distortion (THDv)", "≤ 1% (linear load); ≤ 4% (non-linear load)"],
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
      ["Altitude", "≤ 1000 m; derating 1% for each additional 100 m"],
      ["IP rating", "IP20"],
      ["Noise level at 1 m", "6 kVA: ≤ 55 dB; 10 kVA: ≤ 58 dB"],
    ],
  },
];

export default function LentoZector6To10KVA() {
  return (
    <div className="bg-white min-h-screen">

      {/* HERO BANNER */}
      <section className="relative bg-[#101D32] py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#101D32] opacity-95" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8">
          <p className="text-[#E8D5A3] uppercase tracking-[4px] text-sm font-bold mb-4">
            Lento Online UPS
          </p>

          <h1 className="text-white text-3xl md:text-5xl font-black">
            Zector Series
          </h1>

          <p className="text-[#E8D5A3] text-xl md:text-2xl font-semibold mt-3">
            Online UPS (6 kVA - 10 kVA)
          </p>

          <p className="text-gray-300 mt-5 max-w-2xl leading-7">
            High-frequency online double-conversion UPS with advanced DSP
            control, intelligent battery management and reliable power
            protection.
          </p>

          <div className="flex flex-wrap gap-3 mt-7">
            <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
              6 kVA - 10 kVA
            </span>
            <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
              Online Double Conversion
            </span>
            <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
              Power Factor 1.0
            </span>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="bg-[#F7F5F0] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center gap-2 text-sm flex-wrap">
          <a href="/" className="text-gray-500 hover:text-[#B88A3B]">
            Home
          </a>
          <ChevronRight size={15} className="text-gray-400" />
          <a href="/products" className="text-gray-500 hover:text-[#B88A3B]">
            Products
          </a>
          <ChevronRight size={15} className="text-gray-400" />
          <span className="text-[#101D32] font-semibold">
            Lento Zector Series 6–10 kVA
          </span>
        </div>
      </div>

      {/* PRODUCT INTRODUCTION */}
      <section className="max-w-7xl mx-auto px-5 md:px-8 py-14 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* PRODUCT IMAGE */}
          <div className="lg:sticky lg:top-28">
            <div className="bg-[#F7F5F0] rounded-2xl border border-gray-200 p-5 md:p-8">
              <div className="bg-white rounded-xl min-h-[320px] flex items-center justify-center p-4">
                <img
                  src="/images/lento-zector-6-10kva.jpeg"
                  alt="Lento Zector Series Online UPS 6 kVA to 10 kVA"
                  className="w-full max-h-[420px] object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>

              <a
                href={brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 flex items-center justify-center gap-3 w-full bg-[#101D32] hover:bg-[#B88A3B] text-white font-bold py-4 rounded-lg transition"
              >
                <Download size={19} />
                DOWNLOAD BROCHURE
              </a>

              <p className="text-xs text-gray-400 text-center mt-3">
                Official Lento Zector Series brochure
              </p>
            </div>
          </div>

          {/* PRODUCT DESCRIPTION */}
          <div>
            <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm mb-3">
              Powered by Lento
            </p>

            <h2 className="text-3xl md:text-4xl font-black text-[#101D32] leading-tight">
              Lento Zector Series
            </h2>

            <p className="text-lg font-bold text-[#B88A3B] mt-2">
              Three-Wire Single-Phase Online UPS | 6 kVA - 10 kVA
            </p>

            <div className="w-20 h-1 bg-[#B88A3B] rounded-full my-6" />

            <p className="text-gray-600 leading-8">
              The Lento Zector Series 6–10 kVA Online UPS uses
              high-frequency online double-conversion technology with
              advanced DSP and 3-level control technology. It is designed
              to provide continuous, clean and stable power for critical
              equipment and business operations.
            </p>

            <p className="text-gray-600 leading-8 mt-4">
              The series features active power factor correction,
              flexible battery configuration, intelligent battery
              management, digital parallel technology and multiple
              communication options.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { value: "6–10", label: "kVA Capacity" },
                { value: "1.0", label: "Output Power Factor" },
                { value: "0 ms", label: "Transfer Time" },
                { value: "4 Units", label: "Maximum Parallel" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100"
                >
                  <h3 className="text-2xl font-black text-[#101D32]">
                    {item.value}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{item.label}</p>
                </div>
              ))}
            </div>

            <a
              href={`mailto:${site.emails[0]}`}
              className="inline-flex items-center justify-center gap-3 mt-8 bg-[#B88A3B] hover:bg-[#101D32] text-white font-bold px-8 py-4 rounded-lg transition"
            >
              Enquire Now <ChevronRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* KEY FEATURES */}
      <section className="bg-[#F7F5F0] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm">
              Product Advantages
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#101D32] mt-3">
              Key Features
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl border border-gray-100 flex gap-4 items-start hover:shadow-md transition"
              >
                <div className="shrink-0 bg-[#101D32] text-[#E8D5A3] p-3 rounded-lg">
                  <ShieldCheck size={21} />
                </div>
                <p className="text-gray-600 leading-7 text-sm font-medium">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AVAILABLE MODELS */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-10">
            <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm">
              Product Range
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#101D32] mt-3">
              Available Models
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full min-w-[650px] text-sm text-left">
              <thead className="bg-[#101D32] text-white">
                <tr>
                  <th className="px-5 py-4">Capacity</th>
                  <th className="px-5 py-4">Model</th>
                  <th className="px-5 py-4">Rated Power</th>
                  <th className="px-5 py-4">Battery Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-[#F7F5F0]">
                  <td className="px-5 py-4 font-bold text-[#101D32]">6 kVA</td>
                  <td className="px-5 py-4 text-gray-600">0611 L / 0611 B</td>
                  <td className="px-5 py-4 text-gray-600">6 kW</td>
                  <td className="px-5 py-4 text-gray-600">Standard / Long-time</td>
                </tr>
                <tr className="hover:bg-[#F7F5F0]">
                  <td className="px-5 py-4 font-bold text-[#101D32]">10 kVA</td>
                  <td className="px-5 py-4 text-gray-600">1011 L / 1011 B</td>
                  <td className="px-5 py-4 text-gray-600">10 kW</td>
                  <td className="px-5 py-4 text-gray-600">Standard / Long-time</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-400 mt-3">
            Model codes and battery configurations are based on the supplied
            Lento brochure. Please confirm the exact model when enquiring.
          </p>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}
      <section className="bg-[#F7F5F0] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm">
              Technical Details
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#101D32] mt-3">
              Technical Specifications
            </h2>
          </div>

          <div className="space-y-7">
            {specifications.map((section) => (
              <div
                key={section.category}
                className="bg-white rounded-xl overflow-hidden border border-gray-200"
              >
                <h3 className="bg-[#101D32] text-white font-bold px-6 py-4 tracking-wider">
                  {section.category}
                </h3>

                <div className="divide-y divide-gray-100">
                  {section.rows.map(([label, value]) => (
                    <div key={label} className="grid md:grid-cols-[280px_1fr]">
                      <div className="px-6 py-4 font-bold text-[#101D32] bg-gray-50">
                        {label}
                      </div>
                      <div className="px-6 py-4 text-gray-600 leading-6">
                        {value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs text-gray-500 mt-5 leading-6">
            S means standard model and H means long-time model. Specifications
            are based on the official Lento brochure and are subject to change
            without notice. Please confirm final configurations with the
            manufacturer.
          </p>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8">
          <div className="text-center mb-12">
            <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm">
              Where It Can Be Used
            </p>
            <h2 className="text-3xl md:text-4xl font-black text-[#101D32] mt-3">
              Applications
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((application) => {
              const Icon = application.icon;

              return (
                <div
                  key={application.title}
                  className="border border-gray-200 rounded-xl p-7 hover:shadow-lg hover:border-[#B88A3B] transition"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#101D32] text-[#E8D5A3] flex items-center justify-center mb-5">
                    <Icon size={27} />
                  </div>
                  <h3 className="text-lg font-bold text-[#101D32]">
                    {application.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-7 mt-2">
                    {application.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENQUIRY CTA */}
      <section className="bg-[#101D32] py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-5 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#B88A3B] text-white flex items-center justify-center mb-6">
            <BatteryCharging size={32} />
          </div>

          <h2 className="text-white text-3xl md:text-4xl font-black">
            Looking for a Reliable Online UPS?
          </h2>

          <p className="text-gray-300 mt-5 leading-8 max-w-2xl mx-auto">
            Contact Susheen Techno Power Systems for details about the
            Lento Zector Series 6–10 kVA Online UPS, model selection and
            product enquiries.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a
              href={`mailto:${site.emails[0]}`}
              className="bg-[#B88A3B] hover:bg-white hover:text-[#101D32] text-white font-bold px-8 py-4 rounded-lg transition"
            >
              Send Enquiry
            </a>

            <a
              href={brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/40 hover:bg-white hover:text-[#101D32] text-white font-bold px-8 py-4 rounded-lg transition flex items-center gap-2"
            >
              <Download size={18} />
              Download Brochure
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
