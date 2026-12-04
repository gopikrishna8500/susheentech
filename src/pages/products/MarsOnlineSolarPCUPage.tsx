
import {
  ChevronRight,
  Zap,
  ShieldCheck,
  Sun,
  BatteryCharging,
  Activity,
  MessageCircle,
} from "lucide-react";
import { site } from "@/lib/site";

const prices = [
  ["5KVA 240V", "₹1,19,232.00", "₹1,11,262.00"],
  ["8KVA 240V", "₹1,61,352.00", "₹1,50,772.00"],
  ["10KVA 240V", "₹2,07,230.00", "₹1,82,623.00"],
  ["15KVA 240V", "₹2,69,568.00", "₹2,37,589.00"],
  ["20KVA 240V", "₹3,59,316.00", "₹3,16,744.00"],
];

const technicalRows = [
  ["Voltage Range", "400V ±20%, Three phase four wire"],
  ["Frequency", "50Hz ±20%"],
  ["Power Factor", ">0.92"],
  ["Charger Topology", "Buck"],
  ["VOC (min-max)", "400V – 740V"],
  ["VMP", "288V – 660V"],
  ["Switching Devices", "IGBT"],
  ["Switching Frequency", "16KHz"],
  ["Type of Charger", "PWM with MPPT"],
  ["Peak Efficiency (DC–DC)", "96%"],
  ["Battery Low Buzzer", "Battery Low Cut + 0.2"],
  ["Battery Low Cut", "10–11.7V"],
  ["Battery High Cut (Charger)", "Battery Volt by SPV + 0.7"],
  ["Battery Charging Voltage by Grid", "13–14.5V"],
  ["Battery Charging Current by Grid", "3–12A"],
  ["Battery Charging Voltage by SPV", "13.5–15V"],
  ["Battery Charging Current by SPV", "5–24A"],
  ["Grid Charger Reconnect", "Enable / Disable"],
  ["Output Voltage Low Cut", "170–190V"],
  ["Output Voltage High Cut", "250–260V"],
  ["Voltage", "380V / 400V / 415V ±1% (3 phase 4 wire)"],
  ["Efficiency (AC–AC)", ">90% @ Full Load"],
  ["Frequency", "50Hz"],
  ["Waveform", "Pure Sine Wave"],
  ["Voltage Harmonics", "<3% Linear Load"],
  ["Overload Capacity", "100–110%: 10 min; 110–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20–30 ms"],
  ["Crest Factor", "3:1"],
  ["Voltage Regulation", "±1%"],
  ["Frequency Regulation", "±0.05Hz"],
  ["Alarm", "Battery Low, Battery High, Overload"],
  ["Extended Battery Charging", "Yes"],
  ["Caster Wheels", "Yes"],
  ["Operating Environment", "0–50°C"],
  ["Operating Relative Humidity", "5%–95%, Non-condensed"],
  ["Storage Environment", "0–75°C"],
  ["Storage Relative Humidity", "0–95%"],
  ["Degree of Protection", "IP20"],
  ["Remote Monitoring", "Ethernet (Optional)"],
];

const modelVariations = [
  ["5KVA", "5kW", "16 panels in series × 1 string", "5.8A", "584 × 330 × 660 mm", "₹1,11,262.00"],
  ["8KVA", "8kW", "12 panels in series × 2 strings", "8.7A", "584 × 330 × 660 mm", "₹1,50,772.00"],
  ["10KVA", "10kW", "16 panels in series × 2 strings", "11.6A", "762 × 406 × 685 mm", "₹1,82,623.00"],
  ["15KVA", "15kW", "12 panels in series × 4 strings", "17.4A", "762 × 406 × 685 mm", "₹2,37,589.00"],
  ["20KVA", "20kW", "16 panels in series × 4 strings", "23.2A", "965 × 660 × 889 mm", "₹3,16,744.00"],
];

const features = [
  "DSP-based design with pure sine wave output and built-in MPPT charge controller",
  "Thermal protection",
  "Maximum preference to solar power",
  "Ethernet-based monitoring",
  "Noiseless operation",
  "Robust design – 20 years product life",
  "Configurable priority: Solar / Battery / Grid and Solar / Grid / Battery",
  "AC and DC parameters configurable from LCD",
  "AC output voltage and DC charging voltage configuration",
  "Battery charging current and battery low/high cut configuration",
  "High surge capability up to 300% for starting heavy loads",
  "High efficiency and high reliability",
  "LED indications for UPS, mains charging, overload, output, battery and solar status",
  "LCD (20 × 4) display for input/output voltage, frequency, load, battery and solar information",
  "Protections against output overvoltage, undervoltage, overload, short circuit, battery and solar input faults",
];

function DataTable({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full min-w-[600px] text-sm">
        <tbody>
          {rows.map(([label, value], index) => (
            <tr key={label} className={index % 2 ? "bg-gray-50" : "bg-white"}>
              <td className="w-[38%] border-b border-gray-200 px-4 py-3 font-bold text-[#101D32]">
                {label}
              </td>
              <td className="border-b border-gray-200 px-4 py-3 text-gray-600">
                {value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function MarsOnlineSolarPCUPage() {
  const email = site.emails[0];

  return (
    <main className="min-h-screen bg-white">
      {/* TOP BANNER */}
      <section className="relative overflow-hidden bg-[#101D32] pt-[125px]">
        <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#263C58]" />
        <div className="absolute -right-20 -top-20 h-96 w-96 rounded-full border-[45px] border-[#B88A3B]/10" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[3px] w-10 bg-[#E8D5A3]" />
              <span className="text-xs font-extrabold uppercase tracking-[0.25em] text-[#E8D5A3] sm:text-sm">
                UTL Solar Solutions
              </span>
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              MARS
              <span className="block text-[#E8D5A3]">Online Solar PCU</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/75 sm:text-lg">
              Next-generation three-phase online solar power conditioning
              units designed for reliable, regulated and uninterrupted power
              for demanding loads.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["5KVA to 20KVA", "Three Phase", "MPPT Technology", "Pure Sine Wave"].map((item) => (
                <span key={item} className="rounded-lg border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold text-white">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="border-b border-gray-200 bg-[#F7F8FA]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-5 py-5 text-sm font-semibold sm:px-8 lg:px-12">
          <a href="/products" className="text-[#B88A3B]">Products</a>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="text-gray-600">Solar PCU</span>
          <ChevronRight className="h-4 w-4 text-gray-400" />
          <span className="font-extrabold text-[#101D32]">Mars Online Solar PCU</span>
        </div>
      </div>

      {/* PRODUCT INTRODUCTION */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
        <div>
          <span className="mb-5 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B88A3B]">
            <span className="h-[3px] w-10 bg-[#B88A3B]" />
            About Mars Online Solar PCU
          </span>
          <h2 className="mb-7 text-3xl font-black tracking-tight text-[#101D32] sm:text-4xl">
            Powerful Solar Conversion. Reliable Power.
          </h2>
          <div className="space-y-5 text-justify text-[15px] font-medium leading-8 text-[#475569] sm:text-base">
            <p>
              Mars solar PCU is available in 3 Phase in 1 Phase out or 3 Phase
              in 3 Phase out with zero changeovers and is suitable for all
              resistive loads. Mars online solar PCU is a next-generation
              solar PCU specially designed to fulfil your requirements.
            </p>
            <p>
              It works on the double conversion principle to provide regulated
              output voltage under several input conditions such as power
              failure, surge, sag, spikes, noise, frequency instability and
              harmonic distortions.
            </p>
            <p>
              It is based on DSP and MPPT technology with a single control
              board that ensures an independent, stable and transient-free
              uninterrupted power supply.
            </p>
            <p>
              This PCU converts the variable direct current (DC) output of a
              photovoltaic solar panel into utility-frequency alternating
              current (AC) for use by a local off-grid solar electrical
              network or a commercial electrical grid.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <Sun className="h-4 w-4 text-[#B88A3B]" /> MPPT Solar
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <Zap className="h-4 w-4 text-[#B88A3B]" /> DSP Technology
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <ShieldCheck className="h-4 w-4 text-[#B88A3B]" /> Zero Changeover
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-5 rounded-[35px] bg-[#B88A3B]/10 blur-2xl" />
          <div className="relative rounded-3xl border border-[#B88A3B]/15 bg-white p-5 shadow-[0_15px_55px_rgba(16,29,50,0.10)] sm:p-8">
            <div className="flex min-h-[330px] items-center justify-center rounded-xl bg-[#F8FAFC] p-5">
              <img
                src="/images/mars-online-solar-pcu.webp"
                alt="UTL Mars Online Solar PCU"
                className="max-h-[390px] w-full object-contain"
              />
            </div>
            <div className="mt-5 border-t border-gray-100 pt-5">
              <h3 className="text-xl font-black text-[#101D32]">MARS Online Solar PCU</h3>
              <p className="mt-1 text-sm font-medium text-gray-500">Available from 5KVA to 20KVA</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE LIST */}
      <section className="border-y border-gray-200 bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-9">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Mars Solar PCU</span>
            <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Price List</h2>
            <p className="mt-3 max-w-3xl leading-7 text-gray-500">
              Prices supplied for Mars Online Solar PCU models from 5KVA to 20KVA.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#101D32] text-white">
                <tr>
                  {["Model", "MRP (Inclusive of all Taxes)", "Discounted Price (Inclusive of all Taxes)"].map((heading) => (
                    <th key={heading} className="px-5 py-4 font-extrabold">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {prices.map((row, index) => (
                  <tr key={row[0]} className={index % 2 ? "bg-gray-50" : "bg-white"}>
                    {row.map((cell, i) => (
                      <td key={i} className="border-b border-gray-100 px-5 py-4 font-semibold text-[#334155]">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* MODEL-WISE TECHNICAL VARIATIONS */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mb-9">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Model Comparison</span>
          <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Model-wise Technical Details</h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#101D32] text-white">
              <tr>
                {["Model", "Solar", "72-cell Configuration", "Load Current", "Dimensions", "Discounted Price"].map((heading) => (
                  <th key={heading} className="px-4 py-4 font-extrabold">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modelVariations.map((row, index) => (
                <tr key={row[0]} className={index % 2 ? "bg-gray-50" : "bg-white"}>
                  {row.map((cell, i) => (
                    <td key={i} className="border-b border-gray-100 px-4 py-4 text-gray-600">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-6 text-gray-500">
          The model-wise values above are shown as supplied. The following technical table contains the common specifications provided for the Mars range.
        </p>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}
      <section className="bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-9">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Product Specifications</span>
            <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Technical Details of Mars Solar PCU</h2>
            <p className="mt-3 leading-7 text-gray-500">Common technical details from the supplied Mars 5KVA specification.</p>
          </div>
          <DataTable rows={technicalRows} />
        </div>
      </section>

      {/* UNIQUE FEATURES */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mb-9">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Why Choose Mars</span>
          <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Unique Features of Mars Solar PCU</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div key={feature} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10">
                <ShieldCheck className="h-5 w-5 text-[#B88A3B]" />
              </span>
              <p className="text-sm font-semibold leading-7 text-[#334155]">{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="mx-auto max-w-[1400px] px-5 pb-16 sm:px-8 lg:px-12">
        <div className="rounded-2xl bg-[#101D32] p-8 text-center sm:p-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E8D5A3]">Need Product Information?</span>
          <h2 className="mt-3 text-2xl font-black text-white sm:text-4xl">Interested in Mars Online Solar PCU?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Contact Susheen Techno Power Systems for model selection, product details and pricing enquiries.
          </p>
          <a
            href={`mailto:${email}?subject=${encodeURIComponent("Mars Online Solar PCU Enquiry")}&body=${encodeURIComponent("Hello,\n\nI am interested in Mars Online Solar PCU. Please share product details and pricing.\n\nThank you.")}`}
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-8 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#A4782E]"
          >
            <MessageCircle className="h-5 w-5" /> Enquire Now <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
