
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
} from "lucide-react";

import { site } from "@/lib/site";

const brochureUrl = "https://lentoindia.com/storage/products/Lento%20zector%20series%20%281Kva%20~%203Kva%29_compressed.pdf?utm_source=chatgpt.com";

const applications = [
    {
        title: "Data Centers",
        description: "Reliable power protection for servers and critical data infrastructure.",
        icon: Server,
    },
    {
        title: "Healthcare",
        description: "Continuous power protection for sensitive medical equipment.",
        icon: HeartPulse,
    },
    {
        title: "IT and Networking",
        description: "Stable backup power for networking and communication systems.",
        icon: Wifi,
    },
    {
        title: "Industrial",
        description: "Power protection for essential industrial equipment and operations.",
        icon: Building2,
    },
];

export default function LentoZector1To3KVA() {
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
                                Lento Power Solutions
                            </span>
                        </div>

                        <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight">
                            Zector Series
                        </h1>

                        <p className="text-white/75 text-base sm:text-lg font-medium mt-5 leading-8 max-w-2xl">
                            Lento Zector Series Online UPS – 1 kVA to 3 kVA.
                            Advanced power protection designed for critical
                            equipment and uninterrupted operations.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-7">
                            <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                                1–3 kVA
                            </span>
                            <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                                Online Double Conversion
                            </span>
                            <span className="px-4 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-sm font-bold">
                                DSP Control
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
                        <span className="text-gray-600">Online UPS</span>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                        <span className="text-[#101D32] font-extrabold">
                            Lento Zector Series 1–3 kVA
                        </span>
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
                                    src="/images/lento-zector-1-3kva.jpeg"
                                    alt="Lento Zector Series Online UPS 1 to 3 kVA"
                                    className="w-full h-[300px] object-contain"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                                <div className="text-center text-[#101D32]">
                                    <Zap className="w-20 h-20 text-[#B88A3B] mx-auto" />
                                    <p className="font-extrabold mt-3">LENTO ZECTOR</p>
                                    <p className="text-sm text-gray-500 mt-1">Online UPS | 1–3 kVA</p>
                                </div>
                            </div>

                            <div className="mt-6">
                                <h2 className="text-[#101D32] text-xl sm:text-2xl font-black">
                                    LENTO ZECTOR SERIES
                                </h2>
                                <p className="text-gray-500 text-sm font-semibold mt-2">
                                    Online Double Conversion UPS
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
                                Lento Online UPS Solutions
                            </span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101D32] tracking-tight mb-7">
                            Zector Series 1–3 kVA
                        </h2>

                        <div className="space-y-5 text-[#475569] text-[15px] sm:text-base leading-8 font-medium text-justify">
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

                        {/* OFFICIAL TECHNICAL SPECIFICATIONS */}
                        <div className="mt-10">
                            <h3 className="text-[#101D32] text-2xl font-black mb-5">
                                Technical Specifications
                            </h3>

                            <div className="overflow-x-auto rounded-xl border border-gray-200">
                                <table className="w-full text-sm text-left">
                                    <thead className="bg-[#101D32] text-white">
                                        <tr>
                                            <th className="px-5 py-4">Specification</th>
                                            <th className="px-5 py-4">Details</th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-200 text-gray-600">
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Models</td>
                                            <td className="px-5 py-4">Zector 901, 902, 903</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Capacity</td>
                                            <td className="px-5 py-4">1 kVA / 1 kW, 2 kVA / 2 kW, 3 kVA / 3 kW</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Technology</td>
                                            <td className="px-5 py-4">Online Double Conversion with DSP Control</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Transfer Time</td>
                                            <td className="px-5 py-4">0 ms (Mains to Battery Mode)</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Display</td>
                                            <td className="px-5 py-4">LCD + LED</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Communication</td>
                                            <td className="px-5 py-4">RS232 Standard</td>
                                        </tr>
                                        <tr>
                                            <td className="px-5 py-4 font-bold text-[#101D32]">Optional Connectivity</td>
                                            <td className="px-5 py-4">USB / RS485 / Dry Contacts / SNMP</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <p className="text-xs text-gray-400 mt-3">
                                Specifications and configurations may vary by model. Please refer to
                                the official product brochure for complete technical details.
                            </p>
                        </div>


                        {/* PRODUCT HIGHLIGHTS */}
                        <div className="grid sm:grid-cols-2 gap-4 mt-9">
                            <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                                <ShieldCheck className="w-7 h-7 text-[#B88A3B] mb-3" />
                                <h3 className="text-[#101D32] font-extrabold text-sm">
                                    Online Protection
                                </h3>
                                <p className="text-gray-500 text-xs leading-5 mt-2">
                                    Online double-conversion technology.
                                </p>
                            </div>

                            <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                                <Activity className="w-7 h-7 text-[#B88A3B] mb-3" />
                                <h3 className="text-[#101D32] font-extrabold text-sm">
                                    DSP Control
                                </h3>
                                <p className="text-gray-500 text-xs leading-5 mt-2">
                                    Digital signal processor-based control.
                                </p>
                            </div>

                            <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                                <Zap className="w-7 h-7 text-[#B88A3B] mb-3" />
                                <h3 className="text-[#101D32] font-extrabold text-sm">
                                    Active PFC
                                </h3>
                                <p className="text-gray-500 text-xs leading-5 mt-2">
                                    Active power factor correction.
                                </p>
                            </div>

                            <div className="bg-[#F7F8FA] rounded-xl p-5 border border-gray-100">
                                <Settings className="w-7 h-7 text-[#B88A3B] mb-3" />
                                <h3 className="text-[#101D32] font-extrabold text-sm">
                                    Battery Management
                                </h3>
                                <p className="text-gray-500 text-xs leading-5 mt-2">
                                    Intelligent battery management features.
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
                            Lento Zector UPS solutions can support equipment and
                            infrastructure that require dependable power protection.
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
                                    <div className="h-[170px] flex items-center justify-center bg-gradient-to-br from-[#101D32] to-[#263C58]">
                                        <Icon className="w-16 h-16 text-[#E8D5A3] group-hover:scale-110 transition-transform duration-300" />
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
                        Looking for Reliable UPS Solutions?
                    </h2>

                    <p className="text-white/65 text-sm sm:text-base mt-4 leading-7">
                        Contact Susheen Techno Power Systems for Lento Zector
                        Series 1–3 kVA enquiries and product information.
                    </p>

                    <a
                        href={`mailto:${site.emails[0]}?subject=${encodeURIComponent("Lento Zector Series 1-3 kVA Enquiry")}`}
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
