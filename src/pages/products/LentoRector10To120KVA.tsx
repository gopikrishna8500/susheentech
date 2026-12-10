
import {
    Download,
    ChevronRight,
    ShieldCheck,
    Zap,
    Activity,
    Settings,
    Server,
    Building2,
    HeartPulse,
    Factory,
    Network,
    BatteryCharging,
} from "lucide-react";

import { site } from "@/lib/site";

const brochureUrl =
    "https://lentoindia.com/storage/products/Rector%20series%20(10kVA%20~%20120kVA)_compressed.pdf";
const models = [
    { model: "Rector 10L", kva: "10 kVA", kw: "8 kW", net: "158 kg", gross: "200 kg" },
    { model: "Rector 15L", kva: "15 kVA", kw: "12 kW", net: "165 kg", gross: "207 kg" },
    { model: "Rector 20L", kva: "20 kVA", kw: "16 kW", net: "175 kg", gross: "217 kg" },
    { model: "Rector 30L", kva: "30 kVA", kw: "24 kW", net: "210 kg", gross: "252 kg" },
    { model: "Rector 40L", kva: "40 kVA", kw: "32 kW", net: "260 kg", gross: "302 kg" },
    { model: "Rector 60L", kva: "60 kVA", kw: "48 kW", net: "460 kg", gross: "480 kg" },
    { model: "Rector 80L", kva: "80 kVA", kw: "64 kW", net: "590 kg", gross: "620 kg" },
    { model: "Rector 100L", kva: "100 kVA", kw: "80 kW", net: "630 kg", gross: "660 kg" },
    { model: "Rector 120L", kva: "120 kVA", kw: "96 kW", net: "690 kg", gross: "720 kg" },
];

const features = [
    "Online double-conversion with full DSP control",
    "IGBT inverter with output isolation transformer",
    "100% unbalanced load capability",
    "Output power factor 0.9",
    "Generator compatible",
    "Supports auto-restart when mains power is restored",
    "ECO mode operation for energy saving",
    "Superior protection",
    "7-inch LCD touch screen with user-friendly human-machine interface",
    "Intelligent self-diagnosing function with fault protection and history records storage",
    "High MTBF (>200,000 hours)",
    "Low MTTR (<0.5 hours)",
    "Standard emergency power off function (EPO)",
    "Standard RS232, RS485 and dry contacts communication port",
    "Optional SNMP communication card",
    "Optional N+X redundancy parallel up to 6 units",
    "Optional input filter to improve input power factor",
];

const applications = [
    { icon: Server, title: "Data Centers", description: "Reliable backup for servers, data centers and IT infrastructure." },
    { icon: Network, title: "Telecom & Networks", description: "Power protection for telecom exchanges and communication networks." },
    { icon: HeartPulse, title: "Hospitals", description: "Backup power for hospitals, medical equipment and critical care units." },
    { icon: Building2, title: "Banking & Finance", description: "Power continuity for banking systems, financial institutions and ATM networks." },
    { icon: Factory, title: "Industrial Plants", description: "Suitable for industrial plants, manufacturing and automation systems." },
    { icon: Activity, title: "Critical Equipment", description: "Protection for sensitive electronic equipment and mission-critical loads." },
];

const specifications = [
    {
        category: "INPUT",
        rows: [
            ["Input wiring", "Three-phase five-wire (3 Φ + N + PE)"],
            ["Rated voltage", "380 / 400 / 415 Vac"],
            ["Voltage range", "285 ~ 475V"],
            ["Rated frequency", "50 / 60 Hz"],
            ["Frequency range", "(50 / 60) ± 5 Hz"],
            ["Power factor", "≥ 0.95 (with filter)"],
            ["Delayed start of rectifier", "10 seconds (1 ~ 300 seconds settable)"],
            ["Bypass voltage range", "±20% (settable)"],
        ],
    },
    {
        category: "OUTPUT",
        rows: [
            ["Output wiring", "Three-phase five-wire (3 Φ + N + PE)"],
            ["Rated voltage", "380 / 400 / 415 Vac"],
            ["Output voltage regulation", "±1%"],
            ["Output frequency regulation", "50 / 60 Hz ± 0.1% in battery mode"],
            ["Waveform", "Sinusoidal"],
            ["Output power factor", "0.9"],
            ["Voltage distortion (THDv)", "≤ 1% (linear load), ≤ 5% (non-linear load)"],
            ["Crest factor", "3:1"],
            ["Overload", "105% ~ 110% for 60 min; 110% ~ 125% for 10 min"],
        ],
    },
    {
        category: "BATTERIES",
        rows: [
            ["DC voltage", "Lead acid battery: 360 Vdc; Lithium iron phosphate battery: 384 Vdc"],
            ["Lead acid battery configuration 1", "12 V × 30 pcs (supports 28 ~ 32 pcs)"],
            ["Lead acid battery configuration 2", "2 V × 180 pcs (supports 168 ~ 192 pcs)"],
            ["Lithium battery configuration", "3.2 V × 120 pcs (supports 112 / 120 pcs)"],
            ["Charging current", "Charging rate × battery capacity × number of battery groups (settable)"],
        ],
    },
    {
        category: "SYSTEM",
        rows: [
            ["Efficiency", "Online mode: Max. 93%; ECO mode: ≥ 98%"],
            ["Maximum parallel connections", "6"],
            ["Protections", "Short-circuit, overload, overvoltage, undervoltage, low battery, overtemperature and fan failure"],
            ["Communications", "RS232 / RS485 / dry contacts (standard); SNMP (optional)"],
            ["EMI", "EN62040-2"],
            ["EMS", "IEC61000-4-2 (ESD), IEC61000-4-3 (RS), IEC61000-4-4 (EFT), IEC61000-4-5 (surge)"],
        ],
    },
    {
        category: "OTHERS",
        rows: [
            ["Operating temperature", "0 ~ 40°C"],
            ["Storage temperature", "-25°C ~ 55°C (without batteries)"],
            ["Relative humidity", "0 ~ 95% (non-condensing)"],
            ["Altitude", "≤ 1000 m (derating 1% for each additional 100 m)"],
            ["IP rating", "IP20"],
            ["Noise level at 1 m", "65 dB"],
        ],
    },
];

export default function LentoRector10To120KVA() {
    return (
        <div className="bg-white min-h-screen">

            {/* HERO BANNER */}
            <section className="relative bg-[#101D32] py-20 md:py-24 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-[#101D32] via-[#192B46] to-[#101D32] opacity-95" />

                <div className="relative max-w-7xl mx-auto px-5 md:px-8">
                    <p className="text-[#E8D5A3] uppercase tracking-[4px] text-sm font-bold mb-4">
                        Lento Online UPS
                    </p>

                    <h1 className="text-white text-3xl md:text-5xl font-black leading-tight">
                        Rector Series
                    </h1>

                    <p className="text-[#E8D5A3] text-xl md:text-2xl font-semibold mt-3">
                        Online UPS (10 kVA - 120 kVA)
                    </p>

                    <p className="text-gray-300 mt-5 max-w-2xl leading-7">
                        Three-phase online UPS designed for reliable power protection
                        across industrial, commercial and critical applications.
                    </p>

                    <div className="flex flex-wrap gap-3 mt-7">
                        <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                            10 kVA - 120 kVA
                        </span>
                        <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                            Online Double Conversion
                        </span>
                        <span className="bg-white/10 border border-white/20 text-white px-4 py-2 rounded-full text-sm">
                            Three Phase
                        </span>
                    </div>
                </div>
            </section>

            {/* BREADCRUMB */}
            <div className="bg-[#F7F5F0] border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 flex items-center gap-2 text-sm flex-wrap">
                    <a href="/" className="text-gray-500 hover:text-[#B88A3B]">Home</a>
                    <ChevronRight size={15} className="text-gray-400" />
                    <a href="/products" className="text-gray-500 hover:text-[#B88A3B]">Products</a>
                    <ChevronRight size={15} className="text-gray-400" />
                    <span className="text-[#101D32] font-semibold">Lento Rector Series</span>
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
                                    src="/images/lento-rector-10-120kva.webp" alt="Lento Rector Series Online UPS 10 kVA to 120 kVA"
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
                                Lento Rector Series product brochure
                            </p>
                        </div>
                    </div>

                    {/* PRODUCT DESCRIPTION */}
                    <div>
                        <p className="text-[#B88A3B] font-bold uppercase tracking-[3px] text-sm mb-3">
                            Powered by Lento
                        </p>

                        <h2 className="text-3xl md:text-4xl font-black text-[#101D32] leading-tight">
                            Lento Rector Series
                        </h2>

                        <p className="text-lg font-bold text-[#B88A3B] mt-2">
                            Three-Phase Online UPS | 10 kVA - 120 kVA
                        </p>

                        <div className="w-20 h-1 bg-[#B88A3B] rounded-full my-6" />

                        <p className="text-gray-600 leading-8">
                            RECTOR series UPS is an intelligent three-phase in three-phase
                            out uninterruptible power supply. It adopts double-transform
                            high-frequency PWM and high-performance digital control
                            technique (DSP), with perfect protection, superior network
                            management function, reasonable man-machine interface and a
                            series of precision design.
                        </p>

                        <p className="text-gray-600 leading-8 mt-4">
                            Designed to meet the high reliability requirements of
                            uninterruptible power supply systems, the Rector Series
                            integrates reliability, safety and maintainability
                            characteristics for demanding power backup applications.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mt-8">
                            {[
                                { value: "10-120", label: "kVA Capacity" },
                                { value: "0.9", label: "Output Power Factor" },
                                { value: "6 Units", label: "Maximum Parallel" },
                                { value: "3 Phase", label: "Input & Output" },
                            ].map((item) => (
                                <div key={item.label} className="bg-[#F7F5F0] rounded-xl p-5 border border-gray-100">
                                    <h3 className="text-2xl font-black text-[#101D32]">{item.value}</h3>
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
                        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
                            Advanced power conversion, intelligent monitoring and
                            comprehensive protection.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 flex gap-4 items-start hover:shadow-md transition">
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
                        <p className="text-gray-500 mt-3">
                            Choose from the Rector Series range of UPS capacities.
                        </p>
                    </div>

                    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                        <table className="w-full min-w-[650px] text-sm text-left">
                            <thead className="bg-[#101D32] text-white">
                                <tr>
                                    <th className="px-5 py-4">Model</th>
                                    <th className="px-5 py-4">Capacity</th>
                                    <th className="px-5 py-4">Rated Power</th>
                                    <th className="px-5 py-4">Net Weight</th>
                                    <th className="px-5 py-4">Gross Weight</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {models.map((model) => (
                                    <tr key={model.model} className="hover:bg-[#F7F5F0]">
                                        <td className="px-5 py-4 font-bold text-[#101D32]">{model.model}</td>
                                        <td className="px-5 py-4 text-gray-600">{model.kva}</td>
                                        <td className="px-5 py-4 text-gray-600">{model.kw}</td>
                                        <td className="px-5 py-4 text-gray-600">{model.net}</td>
                                        <td className="px-5 py-4 text-gray-600">{model.gross}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <p className="text-xs text-gray-400 mt-3">
                        Weights are as specified in the supplied Lento Rector Series brochure.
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
                            <div key={section.category} className="bg-white rounded-xl overflow-hidden border border-gray-200">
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
                        Specifications are reproduced from the supplied Rector Series
                        brochure. Please confirm the final model configuration with the
                        manufacturer before ordering. All specifications are subject to
                        change without notice.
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
                                <div key={application.title} className="border border-gray-200 rounded-xl p-7 hover:shadow-lg hover:border-[#B88A3B] transition">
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
                        Lento Rector Series Online UPS range, model selection and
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
