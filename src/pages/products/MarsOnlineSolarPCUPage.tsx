
import { useState } from "react";
import {
  ChevronRight,
  Zap,
  ShieldCheck,
  Sun,
  BatteryCharging,
  Activity,
  MessageCircle,
} from "lucide-react";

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
  [
    "Overload Capacity",
    "100–110%: 10 min; 110–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20–30 ms",
  ],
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
  [
    "5KVA",
    "5kW",
    "16 panels in series × 1 string",
    "5.8A",
    "584 × 330 × 660 mm",
    "₹1,11,262.00",
  ],
  [
    "8KVA",
    "8kW",
    "12 panels in series × 2 strings",
    "8.7A",
    "584 × 330 × 660 mm",
    "₹1,50,772.00",
  ],
  [
    "10KVA",
    "10kW",
    "16 panels in series × 2 strings",
    "11.6A",
    "762 × 406 × 685 mm",
    "₹1,82,623.00",
  ],
  [
    "15KVA",
    "15kW",
    "12 panels in series × 4 strings",
    "17.4A",
    "762 × 406 × 685 mm",
    "₹2,37,589.00",
  ],
  [
    "20KVA",
    "20kW",
    "16 panels in series × 4 strings",
    "23.2A",
    "965 × 660 × 889 mm",
    "₹3,16,744.00",
  ],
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

const PHONE_NUMBER = "919701803035";

const enquiryMessage = `Hello Susheen Techno Power Systems,

I am interested in your MARS Online Solar PCU.

Please share the following details:

- Available models (5KVA, 8KVA, 10KVA, 15KVA and 20KVA)
- Latest pricing and discounts
- Technical specifications
- Solar panel configuration requirements
- Battery configuration
- Warranty details
- Availability and delivery
- Installation and service support

Please help me select the suitable model for my requirements.

Thank you.`;

const enquiryLink = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
  enquiryMessage
)}`;

function DataTable({ rows }: { rows: string[][] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {rows.map(([label, value], index) => (
        <div
          key={`${label}-${index}`}
          className={`grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[38%_1fr] sm:gap-5 sm:px-5 ${
            index % 2 === 0 ? "bg-slate-50" : "bg-white"
          }`}
        >
          <div className="text-sm font-bold text-[#192B46]">{label}</div>
          <div className="break-words text-sm leading-6 text-slate-600">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}

function PriceTable() {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[680px] border-collapse text-left text-sm">
        <thead className="bg-[#101D32] text-white">
          <tr>
            {[
              "Model",
              "MRP (Inclusive of all Taxes)",
              "Discounted Price (Inclusive of all Taxes)",
            ].map((heading) => (
              <th key={heading} className="px-5 py-4 font-semibold">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {prices.map((row, index) => (
            <tr
              key={row[0]}
              className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-5 py-4 ${
                    cellIndex === 0
                      ? "font-bold text-[#192B46]"
                      : "text-slate-600"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ModelTable() {
  const headings = [
    "Model",
    "Solar",
    "72-cell Configuration",
    "Load Current",
    "Dimensions",
    "Discounted Price",
  ];

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
      <table className="w-full min-w-[850px] border-collapse text-left text-sm">
        <thead className="bg-[#101D32] text-white">
          <tr>
            {headings.map((heading) => (
              <th key={heading} className="px-4 py-4 font-semibold">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {modelVariations.map((row, index) => (
            <tr
              key={row[0]}
              className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-4 py-4 ${
                    cellIndex === 0
                      ? "font-bold text-[#192B46]"
                      : "text-slate-600"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MarsOnlineSolarPCUPage() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F5F0] text-slate-800">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#101D32] px-4 pb-16 pt-[125px] text-white sm:px-6 sm:pb-20 lg:px-8">
        <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full bg-[#B88A3B]/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8D5A3]/30 bg-white/5 px-4 py-2 text-sm font-semibold text-[#E8D5A3]">
            <Sun size={17} /> UTL Solar Solutions
          </div>
          <div className="max-w-4xl">
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-7xl">
              MARS
              <span className="mt-2 block text-[#E8D5A3]">
                Online Solar PCU
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Next-generation three-phase online solar power conditioning
              units designed for reliable, regulated and uninterrupted power
              for demanding loads.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "5KVA to 20KVA",
              "Three Phase",
              "MPPT Technology",
              "Pure Sine Wave",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-5 text-sm text-slate-500 sm:px-6 lg:px-8">
        <span>Products</span>
        <ChevronRight size={15} />
        <span>Solar PCU</span>
        <ChevronRight size={15} />
        <span className="font-semibold text-[#B88A3B]">
          Mars Online Solar PCU
        </span>
      </div>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
            About Mars Online Solar PCU
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-[#101D32] sm:text-4xl">
            Powerful Solar Conversion. Reliable Power.
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-8 text-slate-600 sm:text-base">
            <p>
              Mars solar PCU is available in 3 Phase in 1 Phase out or 3 Phase
              in 3 Phase out with zero changeovers and is suitable for all
              resistive loads. Mars online solar PCU is a next-generation solar
              PCU specially designed to fulfil your requirements.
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
              current (AC) for use by a local off-grid solar electrical network
              or a commercial electrical grid.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              ["MPPT Solar", Sun],
              ["DSP Technology", Activity],
              ["Zero Changeover", Zap],
            ].map(([label, Icon]) => {
              const ItemIcon = Icon as typeof Sun;
              return (
                <span
                  key={label as string}
                  className="inline-flex items-center gap-2 rounded-full bg-[#192B46] px-4 py-2 text-sm font-semibold text-white"
                >
                  <ItemIcon size={16} className="text-[#E8D5A3]" />
                  {label as string}
                </span>
              );
            })}
          </div>
        </div>

        <div className="rounded-3xl border border-[#E8D5A3]/50 bg-white p-4 shadow-xl sm:p-6">
          <div className="flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50 sm:min-h-[390px]">
            {!imageFailed ? (
              <img
                src="/images/mars-online-solar-pcu.webp"
                alt="UTL Mars Online Solar PCU"
                className="h-full max-h-[430px] w-full object-contain p-5"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 p-8 text-center text-[#192B46]">
                <Zap size={56} className="text-[#B88A3B]" />
                <span className="font-bold">MARS Online Solar PCU</span>
                <span className="text-sm text-slate-500">
                  Product image unavailable
                </span>
              </div>
            )}
          </div>
          <h3 className="mt-5 text-xl font-extrabold text-[#101D32]">
            MARS Online Solar PCU
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Available from 5KVA to 20KVA
          </p>
        </div>
      </section>

      {/* Price list */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
              Pricing
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#101D32] sm:text-4xl">
              Price List
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Prices supplied for Mars Online Solar PCU models from 5KVA to
              20KVA.
            </p>
          </div>
          <p className="mb-3 text-xs text-slate-500 sm:hidden">
            Swipe horizontally to view all price columns.
          </p>
          <PriceTable />
        </div>
      </section>

      {/* Model-wise details */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
            Model comparison
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#101D32] sm:text-4xl">
            Model-wise Technical Details
          </h2>
        </div>
        <p className="mb-3 text-xs text-slate-500 sm:hidden">
          Swipe horizontally to view all model details.
        </p>
        <ModelTable />
        <p className="mt-4 text-xs leading-6 text-slate-500">
          The model-wise values above are shown as supplied. The following
          technical table contains the common specifications provided for the
          Mars range.
        </p>
      </section>

      {/* Technical specifications */}
      <section className="bg-white px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
              Product specifications
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-[#101D32] sm:text-4xl">
              Technical Details of Mars Solar PCU
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Common technical details from the supplied Mars 5KVA
              specification.
            </p>
          </div>
          <DataTable rows={technicalRows} />
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#101D32] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8D5A3]">
              Why choose Mars?
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Unique Features of Mars Solar PCU
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              Designed to deliver reliable solar conversion, intelligent
              battery management and uninterrupted power for demanding
              applications.
            </p>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                {index === 0 ? (
                  <BatteryCharging
                    size={22}
                    className="mt-0.5 shrink-0 text-[#E8D5A3]"
                  />
                ) : (
                  <ShieldCheck
                    size={22}
                    className="mt-0.5 shrink-0 text-[#E8D5A3]"
                  />
                )}
                <p className="text-sm leading-7 text-slate-200">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-7 rounded-3xl bg-[#192B46] p-6 text-white sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8D5A3]">
              Need Product Information?
            </p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Interested in Mars Online Solar PCU?
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
              Contact Susheen Techno Power Systems for model selection,
              product details and pricing enquiries.
            </p>
          </div>
          <a
            href={enquiryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-7 py-4 text-sm font-extrabold text-[#101D32] transition hover:bg-[#B88A3B] sm:w-auto"
          >
            <MessageCircle size={19} />
            Enquire on WhatsApp
            <ChevronRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}

export default MarsOnlineSolarPCUPage;
