
import { useState } from "react";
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

const commonSpecifications = [
  ["Voltage Range", "400V ±20%, Three phase four wire"],
  ["Frequency", "50Hz ±10%"],
  ["Power Factor", "0.94"],
  ["VOC (min-max)", "540–810"],
  ["VMP", "430–730"],
  ["Switching Device", "IGBT"],
  ["Switching Frequency", "16KHz"],
  ["Type of Charger", "MPPT"],
  ["Peak Efficiency (DC to DC)", "96%"],
  ["Voltage (Ph-Ph)", "380/400/415V ±1%, configurable by LCD display"],
  ["Efficiency (AC to AC)", ">88% @ Full Load"],
  ["Frequency", "50Hz"],
  ["Waveform", "Pure Sine Wave"],
  ["Voltage Harmonics", "<3% (Linear Load)"],
  [
    "Overload Capacity",
    "100–110%: 10 min; 100–120%: 2 min; 120–150%: 30 sec; 150–200%: 2 sec; 200–300%: 1 sec; 300–400%: 250 ms; >400%: 20 ms",
  ],
  ["Crest Factor", "3:1"],
  ["Voltage Regulation", "±1%"],
  ["Frequency Regulation", "±0.05Hz"],
  ["Storage Relative Humidity", "0–95%"],
  ["Degree of Protection", "IP20"],
];

const specifications = [
  {
    model: "30KVA",
    rows: [
      ["Star Solar PCU Capacity", "30KVA 360V"],
      ...commonSpecifications.slice(0, 3),
      ["Solar", "30KW"],
      ...commonSpecifications.slice(3, 4),
      ...commonSpecifications.slice(4, 5),
      ["Configuration 72 Cell", "6 strings of 16 panels"],
      ...commonSpecifications.slice(5, 9),
      ["Load Current Per Phase", "34.8A"],
      ...commonSpecifications.slice(9),
      ["Dimension (L×W×H)", "990 × 660 × 889 mm"],
    ],
  },
  {
    model: "50KVA",
    rows: [
      ["Star Solar PCU Capacity", "50KVA 360V"],
      ...commonSpecifications.slice(0, 3),
      ["Solar", "50KW"],
      ...commonSpecifications.slice(3, 4),
      ...commonSpecifications.slice(4, 5),
      ["Configuration 72 Cell", "10 strings of 16 panels"],
      ...commonSpecifications.slice(5, 9),
      ["Load Current Per Phase", "57.9A"],
      ...commonSpecifications.slice(9),
      ["Dimension (L×W×H)", "863 × 863 × 1092 mm"],
    ],
  },
  {
    model: "80KVA",
    rows: [
      ["Star Solar PCU Capacity", "80KVA 360V"],
      ...commonSpecifications.slice(0, 3),
      ["Solar", "80KW"],
      ...commonSpecifications.slice(3, 4),
      ...commonSpecifications.slice(4, 5),
      ["Configuration 72 Cell", "16 strings of 16 panels"],
      ...commonSpecifications.slice(5, 9),
      ["Load Current Per Phase", "92.57A"],
      ...commonSpecifications.slice(9),
      ["Dimension (L×W×H)", "1244 × 863 × 1752 mm"],
    ],
  },
  {
    model: "120KVA",
    rows: [
      ["Star Solar PCU Capacity", "120KVA 360V"],
      ...commonSpecifications.slice(0, 3),
      ["Solar", "120KW"],
      ...commonSpecifications.slice(3, 4),
      ...commonSpecifications.slice(4, 5),
      ["Configuration 72 Cell", "24 strings of 16 panels"],
      ...commonSpecifications.slice(5, 9),
      ["Load Current Per Phase", "139A"],
      ...commonSpecifications.slice(9),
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
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      {rows.map(([label, value], index) => (
        <div
          key={`${label}-${index}`}
          className={`grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-[38%_1fr] sm:gap-5 sm:px-5 ${index % 2 === 0 ? "bg-slate-50" : "bg-white"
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
                  className={`px-5 py-4 ${cellIndex === 0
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

export function StarOnlineSolarPCUPage() {
  const email = site.emails[0];
  const [imageFailed, setImageFailed] = useState(false);

  const phoneNumber = "919701803035";

  const enquiryMessage = `Hello Susheen Techno Power Systems,

I am interested in your STAR Online Solar PCU.

Please share the following details:
- Available models and capacities
- Latest pricing and discounts
- Technical specifications
- Installation and warranty details

Thank you.`;

  const enquiryLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    enquiryMessage
  )}`;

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
              STAR
              <span className="mt-2 block text-[#E8D5A3]">
                Online Solar PCU
              </span>
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
              Advanced DSP-based three-phase online solar PCUs designed for
              heavy loads, pure sine wave output and stable power supply.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "30KVA to 120KVA",
              "Three Phase",
              "MPPT Technology",
              "Ethernet Monitoring",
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
          Star Online Solar PCU
        </span>
      </div>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
            About Star Online Solar PCU
          </p>
          <h2 className="text-3xl font-extrabold leading-tight text-[#101D32] sm:text-4xl">
            Advanced Solar Power for Heavy Loads
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-8 text-slate-600 sm:text-base">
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
              solar power output and load through its Ethernet-based
              monitoring system. It can charge the battery bank through either
              solar power or grid power with multiple working modes.
            </p>
            <p>
              When more than one power source is available, the Star solar
              power conditioning unit helps regulate and manage the power
              supply.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            {[
              ["Solar Priority", Sun],
              ["DSP Based", Activity],
              ["Heavy Loads", Zap],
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
                src="/images/star-online-solar-pcu.webp"
                alt="UTL Star Online Solar PCU"
                className="h-full max-h-[430px] w-full object-contain p-5"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 p-8 text-center text-[#192B46]">
                <Zap size={56} className="text-[#B88A3B]" />
                <span className="font-bold">STAR Online Solar PCU</span>
                <span className="text-sm text-slate-500">
                  Product image unavailable
                </span>
              </div>
            )}
          </div>
          <h3 className="mt-5 text-xl font-extrabold text-[#101D32]">
            STAR Online Solar PCU
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Available from 30KVA to 120KVA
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
              Price details supplied for Star Online Solar PCU models from
              30KVA to 120KVA.
            </p>
          </div>
          <p className="mb-3 text-xs text-slate-500 sm:hidden">
            Swipe horizontally to view all price columns.
          </p>
          <PriceTable />
          <p className="mt-4 text-xs leading-6 text-slate-500">
            The prices above are reproduced from the details you supplied.
            Please confirm current prices before publishing.
          </p>
        </div>
      </section>

      {/* Technical details */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-9">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#B88A3B]">
            Product specifications
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-[#101D32] sm:text-4xl">
            Technical Details
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
            Detailed technical specifications for the models for which you
            provided technical data.
          </p>
        </div>

        <div className="space-y-8">
          {specifications.map((model) => (
            <div key={model.model}>
              <h3 className="mb-4 flex items-center gap-2 text-lg font-extrabold text-[#192B46] sm:text-xl">
                <Activity className="shrink-0 text-[#B88A3B]" size={21} />
                Technical Details of Star {model.model} 360V Solar PCU
              </h3>
              <SpecTable rows={model.rows} />
            </div>
          ))}
        </div>

        <p className="mt-6 text-xs leading-6 text-slate-500">
          Technical specifications were supplied for 30KVA, 50KVA, 80KVA and
          120KVA only. Pricing was supplied for 30KVA, 40KVA, 50KVA, 60KVA,
          80KVA, 100KVA and 120KVA. Technical specifications for 40KVA, 60KVA
          and 100KVA have not been added because they were not included in the
          information provided.
        </p>
      </section>

      {/* Features */}
      <section className="bg-[#101D32] px-4 py-14 text-white sm:px-6 sm:py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#E8D5A3]">
              Why choose Star?
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Unique Features of Star Solar PCU
            </h2>
            <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
              UTL Star Online Solar PCU combines performance and functionality
              for demanding solar power applications.
            </p>
          </div>
          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-[#E8D5A3]"
                />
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
              Interested in Star Online Solar PCU?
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
export default StarOnlineSolarPCUPage;