
import {
  ChevronRight,
  Zap,
  ShieldCheck,
  Sun,
  Activity,
  MessageCircle,
} from "lucide-react";
import { site } from "@/lib/site";

const prices = [
  ["30KVA 360V", "₹4,81,140.00", "₹4,24,122.00"],
  ["40KVA 360V", "₹6,41,520.00", "₹5,65,500.00"],
  ["50KVA 360V", "₹6,68,250.00", "₹7,06,878.00"],
  ["60KVA 360V", "₹9,62,280.00", "₹8,48,256.00"],
  ["80KVA 360V", "₹12,83,040.00", "₹11,30,878.00"],
  ["100KVA 360V", "₹16,03,800.00", "₹14,13,636.00"],
  ["120KVA 360V", "₹19,24,560.00", "₹16,96,392.00"],
];

const specifications = [
  {
    model: "30KVA",
    rows: [
      ["Star Solar PCU Capacity", "30KVA 360V"],
      ["Voltage Range", "400V ±20%, Three phase four wire"],
      ["Frequency", "50Hz ±10%"],
      ["Power Factor", "0.94"],
      ["Solar", "30KW"],
      ["VOC (min-max)", "540–810"],
      ["VMP", "430–730"],
      ["Configuration 72 Cell", "6 strings of 16 panels"],
      ["Switching Device", "IGBT"],
      ["Switching Frequency", "16KHz"],
      ["Type of Charger", "MPPT"],
      ["Peak Efficiency (DC to DC)", "96%"],
      ["Voltage (Ph-Ph)", "380/400/415V ±1%, configurable by LCD display"],
      ["Load Current Per Phase", "34.8A"],
      ["Efficiency (AC to AC)", ">88% @ Full Load"],
      ["Frequency", "50Hz"],
      ["Waveform", "Pure Sine Wave"],
      ["Voltage Harmonics", "<3% (Linear Load)"],
      ["Overload Capacity", "100–110%: 10 min; 100–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20 ms"],
      ["Crest Factor", "3:1"],
      ["Voltage Regulation", "±1%"],
      ["Frequency Regulation", "±0.05Hz"],
      ["Storage Relative Humidity", "0–95%"],
      ["Degree of Protection", "IP20"],
      ["Dimension (L×W×H)", "990 × 660 × 889 mm"],
    ],
  },
  {
    model: "50KVA",
    rows: [
      ["Star Solar PCU Capacity", "50KVA 360V"],
      ["Voltage Range", "400V ±20%, Three phase four wire"],
      ["Frequency", "50Hz ±10%"],
      ["Power Factor", "0.94"],
      ["Solar", "50KW"],
      ["VOC (min-max)", "540–810"],
      ["VMP", "430–730"],
      ["Configuration 72 Cell", "10 strings of 16 panels"],
      ["Switching Device", "IGBT"],
      ["Switching Frequency", "16KHz"],
      ["Type of Charger", "MPPT"],
      ["Peak Efficiency (DC to DC)", "96%"],
      ["Voltage (Ph-Ph)", "380/400/415V ±1%, configurable by LCD display"],
      ["Load Current Per Phase", "57.9A"],
      ["Efficiency (AC to AC)", ">88% @ Full Load"],
      ["Frequency", "50Hz"],
      ["Waveform", "Pure Sine Wave"],
      ["Voltage Harmonics", "<3% (Linear Load)"],
      ["Overload Capacity", "100–110%: 10 min; 100–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20 ms"],
      ["Crest Factor", "3:1"],
      ["Voltage Regulation", "±1%"],
      ["Frequency Regulation", "±0.05Hz"],
      ["Storage Relative Humidity", "0–95%"],
      ["Degree of Protection", "IP20"],
      ["Dimension (L×W×H)", "863 × 863 × 1092 mm"],
    ],
  },
  {
    model: "80KVA",
    rows: [
      ["Star Solar PCU Capacity", "80KVA 360V"],
      ["Voltage Range", "400V ±20%, Three phase four wire"],
      ["Frequency", "50Hz ±10%"],
      ["Power Factor", "0.94"],
      ["Solar", "80KW"],
      ["VOC (min-max)", "540–810"],
      ["VMP", "430–730"],
      ["Configuration 72 Cell", "16 strings of 16 panels"],
      ["Switching Device", "IGBT"],
      ["Switching Frequency", "16KHz"],
      ["Type of Charger", "MPPT"],
      ["Peak Efficiency (DC to DC)", "96%"],
      ["Voltage (Ph-Ph)", "380/400/415V ±1%, configurable by LCD display"],
      ["Load Current Per Phase", "92.57A"],
      ["Efficiency (AC to AC)", ">88% @ Full Load"],
      ["Frequency", "50Hz"],
      ["Waveform", "Pure Sine Wave"],
      ["Voltage Harmonics", "<3% (Linear Load)"],
      ["Overload Capacity", "100–110%: 10 min; 100–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20 ms"],
      ["Crest Factor", "3:1"],
      ["Voltage Regulation", "±1%"],
      ["Frequency Regulation", "±0.05Hz"],
      ["Storage Relative Humidity", "0–95%"],
      ["Degree of Protection", "IP20"],
      ["Dimension (L×W×H)", "1244 × 863 × 1752 mm"],
    ],
  },
  {
    model: "120KVA",
    rows: [
      ["Star Solar PCU Capacity", "120KVA 360V"],
      ["Voltage Range", "400V ±20%, Three phase four wire"],
      ["Frequency", "50Hz ±10%"],
      ["Power Factor", "0.94"],
      ["Solar", "120KW"],
      ["VOC (min-max)", "540–810"],
      ["VMP", "430–730"],
      ["Configuration 72 Cell", "24 strings of 16 panels"],
      ["Switching Device", "IGBT"],
      ["Switching Frequency", "16KHz"],
      ["Type of Charger", "MPPT"],
      ["Peak Efficiency (DC to DC)", "96%"],
      ["Voltage (Ph-Ph)", "380/400/415V ±1%, configurable by LCD display"],
      ["Load Current Per Phase", "139A"],
      ["Efficiency (AC to AC)", ">88% @ Full Load"],
      ["Frequency", "50Hz"],
      ["Waveform", "Pure Sine Wave"],
      ["Voltage Harmonics", "<3% (Linear Load)"],
      ["Overload Capacity", "100–110%: 10 min; 100–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20 ms"],
      ["Crest Factor", "3:1"],
      ["Voltage Regulation", "±1%"],
      ["Frequency Regulation", "±0.05Hz"],
      ["Storage Relative Humidity", "0–95%"],
      ["Degree of Protection", "IP20"],
      ["Dimension (L×W×H)", "1244 × 863 × 1752 mm"],
    ],
  },
];

const features = [
  "Up to 30% more efficient because of rMPPT charge controller",
  "Short circuit and input under/over voltage protection",
  "Advanced DSP-based design with pure sine wave output",
  "User-configurable parameters",
  "Lightning and surge protection by SPD",
  "Ethernet-based monitoring",
  "Intelligent charge sharing",
];

function SpecTable({ rows }: { rows: string[][] }) {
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

export default function StarOnlineSolarPCUPage() {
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
              STAR
              <span className="block text-[#E8D5A3]">Online Solar PCU</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base font-medium leading-8 text-white/75 sm:text-lg">
              Advanced DSP-based three-phase online solar PCUs designed for
              heavy loads, pure sine wave output and stable power supply.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {["30KVA to 120KVA", "Three Phase", "MPPT Technology", "Ethernet Monitoring"].map((item) => (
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
          <span className="font-extrabold text-[#101D32]">Star Online Solar PCU</span>
        </div>
      </div>

      {/* PRODUCT INTRODUCTION */}
      <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:px-12 lg:py-20">
        <div>
          <span className="mb-5 flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.2em] text-[#B88A3B]">
            <span className="h-[3px] w-10 bg-[#B88A3B]" />
            About Star Online Solar PCU
          </span>
          <h2 className="mb-7 text-3xl font-black tracking-tight text-[#101D32] sm:text-4xl">
            Advanced Solar Power for Heavy Loads
          </h2>
          <div className="space-y-5 text-justify text-[15px] font-medium leading-8 text-[#475569] sm:text-base">
            <p>
              Our Star online solar PCU is an advanced DSP-based solar PCU
              specially designed for heavy loads that provides pure sine wave
              output. It is a three-phase online solar PCU with up to 30% more
              efficiency for a better experience.
            </p>
            <p>
              UTL Star online solar PCUs provide stable voltage in different
              input circumstances and give maximum preference to solar power.
              Grid power is used only when solar power is unable to meet the
              load requirements.
            </p>
            <p>
              The Star online solar PCU continuously monitors battery voltage,
              solar power output and load through its Ethernet-based monitoring
              system. It can charge the battery bank through either solar power
              or grid power with multiple working modes.
            </p>
            <p>
              When more than one power source is available, the Star solar
              power conditioning unit helps regulate and manage the power supply.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <Sun className="h-4 w-4 text-[#B88A3B]" /> Solar Priority
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <Zap className="h-4 w-4 text-[#B88A3B]" /> DSP Based
            </span>
            <span className="flex items-center gap-2 rounded-lg bg-[#101D32]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
              <Activity className="h-4 w-4 text-[#B88A3B]" /> Heavy Loads
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-5 rounded-[35px] bg-[#B88A3B]/10 blur-2xl" />
          <div className="relative rounded-3xl border border-[#B88A3B]/15 bg-white p-5 shadow-[0_15px_55px_rgba(16,29,50,0.10)] sm:p-8">
            <div className="flex min-h-[330px] items-center justify-center rounded-xl bg-[#F8FAFC] p-5">
              <img
                src="/images/star-online-solar-pcu.webp"
                alt="UTL Star Online Solar PCU"
                className="max-h-[390px] w-full object-contain"
              />
            </div>
            <div className="mt-5 border-t border-gray-100 pt-5">
              <h3 className="text-xl font-black text-[#101D32]">STAR Online Solar PCU</h3>
              <p className="mt-1 text-sm font-medium text-gray-500">Available from 30KVA to 120KVA</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICE LIST */}
      <section className="border-y border-gray-200 bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-9">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Star Solar PCU</span>
            <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Price List</h2>
            <p className="mt-3 max-w-3xl leading-7 text-gray-500">
              Price details supplied for Star Online Solar PCU models from 30KVA to 120KVA.
            </p>
          </div>
          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
            <table className="w-full min-w-[700px] text-left text-sm">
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
          <p className="mt-3 text-xs leading-6 text-gray-500">
            The prices above are reproduced from the details you supplied. Please confirm current prices before publishing.
          </p>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="mb-10">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Product Specifications</span>
          <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Technical Details</h2>
          <p className="mt-3 leading-7 text-gray-500">
            Detailed technical specifications for the models for which you provided technical data.
          </p>
        </div>
        <div className="space-y-12">
          {specifications.map((item) => (
            <div key={item.model}>
              <h3 className="mb-5 flex items-center gap-3 text-xl font-black text-[#101D32] sm:text-2xl">
                <span className="h-8 w-1 rounded-full bg-[#B88A3B]" />
                Technical Details of Star {item.model} 360V Solar PCU
              </h3>
              <SpecTable rows={item.rows} />
            </div>
          ))}
        </div>
        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900">
          Technical specifications were supplied for 30KVA, 50KVA, 80KVA and
          120KVA only. Pricing was supplied for 30KVA, 40KVA, 50KVA, 60KVA,
          80KVA, 100KVA and 120KVA. Technical specifications for 40KVA,
          60KVA and 100KVA have not been added because they were not included
          in the information provided.
        </p>
      </section>

      {/* UNIQUE FEATURES */}
      <section className="bg-[#F7F8FA]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="mb-9">
            <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#B88A3B]">Why Choose Star</span>
            <h2 className="mt-3 text-3xl font-black text-[#101D32] sm:text-4xl">Unique Features of Star Solar PCU</h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-500">
              UTL Star Online Solar PCU combines performance and functionality for demanding solar power applications.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div key={feature} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#B88A3B]/10">
                  <ShieldCheck className="h-5 w-5 text-[#B88A3B]" />
                </span>
                <p className="text-sm font-semibold leading-7 text-[#334155]">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="rounded-2xl bg-[#101D32] p-8 text-center sm:p-12">
          <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#E8D5A3]">Need Product Information?</span>
          <h2 className="mt-3 text-2xl font-black text-white sm:text-4xl">Interested in Star Online Solar PCU?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
            Contact Susheen Techno Power Systems for model selection, product details and pricing enquiries.
          </p>
          <a
            href={`mailto:${email}?subject=${encodeURIComponent("Star Online Solar PCU Enquiry")}&body=${encodeURIComponent("Hello,\n\nI am interested in Star Online Solar PCU. Please share product details and pricing.\n\nThank you.")}`}
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-[#B88A3B] px-8 py-4 text-sm font-extrabold text-white transition hover:-translate-y-1 hover:bg-[#A4782E]"
          >
            <MessageCircle className="h-5 w-5" /> Enquire Now <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </section>
    </main>
  );
}
