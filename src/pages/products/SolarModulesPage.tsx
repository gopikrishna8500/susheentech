
import { motion } from "framer-motion";
import {
    ArrowRight,
    Sun,
    Zap,
    ShieldCheck,
    CheckCircle2,
    Download,
    MessageCircle,
    Layers3,
    Sparkles,
} from "lucide-react";

import { useRouter } from "@/lib/router";

const solarModules = [
    {
        id: 1,
        brand: "PREMIER ENERGIES",
        name: "TOPCon Bifacial Dual Glass",
        capacity: "600W – 630W",
        description:
            "Advanced N-Type TOPCon bifacial modules engineered for higher energy generation, superior efficiency, and dependable long-term performance across commercial and industrial solar projects.",
        image:
            "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",
        tag: "High Performance",
    },
    {
        id: 2,
        brand: "PREMIER ENERGIES",
        name: "TOPCon Transparent Series",
        capacity: "560W – 590W",
        description:
            "High-performance TOPCon modules designed to deliver enhanced power output, reduced degradation, and reliable energy production throughout the system lifecycle.",
        image:
            "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
        tag: "Advanced TOPCon",
    },
    {
        id: 3,
        brand: "RENEW",
        name: "G12R TOPCon Bifacial Series",
        capacity: "N-Type TOPCon",
        description:
            "Premium N-Type TOPCon bifacial modules built to maximize energy yield, improve system efficiency, and ensure consistent performance under varying environmental conditions.",
        image:
            "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&auto=format&fit=crop&q=85",
        tag: "Bifacial Technology",
    },
    {
        id: 4,
        brand: "RENEW",
        name: "M10 TOPCon Bifacial Series",
        capacity: "570W – 590W",
        description:
            "High-efficiency solar modules delivering reliable power generation, excellent durability, and long-term operational performance for modern solar installations.",
        image:
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
        tag: "High Efficiency",
    },
    {
        id: 5,
        brand: "TATA POWER SOLAR",
        name: "Glass-to-Glass Series",
        capacity: "540W",
        description:
            "Durable glass-to-glass modules engineered for superior protection, dependable energy output, and enhanced performance in demanding installation environments.",
        image:
            "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&auto=format&fit=crop&q=85",
        tag: "Glass-to-Glass",
    },
    {
        id: 6,
        brand: "TATA POWER SOLAR",
        name: "Glass-to-Glass Series",
        capacity: "600W",
        description:
            "Advanced high-power modules designed to provide greater energy generation, improved reliability, and long-lasting performance for large-scale solar applications.",
        image:
            "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",
        tag: "High Power",
    },
    {
        id: 7,
        brand: "TATA POWER SOLAR",
        name: "High-Efficiency Series",
        capacity: "630W",
        description:
            "Premium solar modules developed to maximize power output, optimize energy production, and support long-term system reliability.",
        image:
            "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&auto=format&fit=crop&q=85",
        tag: "Premium Series",
    },
    {
        id: 8,
        brand: "WAAREE",
        name: "Elite BiN Series",
        capacity: "615W – 645W",
        description:
            "High-performance bifacial modules designed to increase energy generation, enhance efficiency, and deliver reliable operation across diverse solar projects.",
        image:
            "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
        tag: "Bifacial Series",
    },
    {
        id: 9,
        brand: "WAAREE",
        name: "Elite N-Type Bifacial Series",
        capacity: "680W – 715W",
        description:
            "Next-generation N-Type bifacial modules engineered for maximum energy yield, superior efficiency, and exceptional long-term performance.",
        image:
            "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
        tag: "Next Generation",
    },
    {
        id: 10,
        brand: "WAAREE",
        name: "BiN Series",
        capacity: "560W – 590W",
        description:
            "Reliable high-efficiency solar modules built to deliver consistent energy production, durable performance, and improved project returns.",
        image:
            "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&auto=format&fit=crop&q=85",
        tag: "Reliable Performance",
    },
];

const benefits = [
    {
        icon: Zap,
        title: "High Energy Output",
        description:
            "Advanced module technologies designed to generate more electricity from available sunlight.",
    },
    {
        icon: ShieldCheck,
        title: "Long-Term Reliability",
        description:
            "Quality solar solutions selected for durability and dependable performance.",
    },
    {
        icon: Sun,
        title: "Advanced Technology",
        description:
            "Modern N-Type TOPCon and bifacial technologies for efficient solar generation.",
    },
];

export default function SolarModulesPage() {
    const { navigate } = useRouter();

    const handleQuote = (productName: string) => {
        const phoneNumber = "919701803035";

        const message = `Hello Susheen Techno Power Systems,

I am interested in the following product:

Product: ${productName}

Please share the quotation, pricing, availability and technical details.

Thank you.`;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    const handleCalculator = () => {
        navigate("/solar-calculator");
    };

    return (
        <main className="min-h-screen bg-white overflow-hidden">
            {/* HERO SECTION */}
            <section className="relative bg-[#101D32] text-white overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[40px] border-[#D5A64B]" />
                    <div className="absolute -bottom-48 -left-20 w-[500px] h-[500px] rounded-full border-[60px] border-white" />
                </div>

                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-36 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 lg:pb-24">          <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D5A64B]/40 bg-[#D5A64B]/10 px-4 py-2 mb-7">
                        <Sun size={16} className="text-[#E5B957]" />
                        <span className="text-xs sm:text-sm tracking-[0.15em] font-semibold text-[#E5B957] uppercase">
                            Sustainable Energy Solutions
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        Premium Solar
                        <span className="block text-[#D5A64B] mt-2">
                            Modules
                        </span>
                    </h1>

                    <p className="mt-6 text-gray-300 text-base sm:text-lg leading-8 max-w-2xl">
                        Explore high-performance solar modules from trusted brands.
                        Discover advanced solar technology designed for efficient,
                        reliable, and sustainable power generation.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-9">
                        <button
                            onClick={() =>
                                document
                                    .getElementById("solar-products")
                                    ?.scrollIntoView({ behavior: "smooth" })
                            }
                            className="inline-flex items-center gap-3 bg-[#D5A64B] hover:bg-[#E5B957] text-[#101D32] px-7 py-4 rounded-lg font-bold transition-all duration-300 hover:-translate-y-1"
                        >
                            Explore Modules
                            <ArrowRight size={19} />
                        </button>

                        <button
                            onClick={handleCalculator}
                            className="inline-flex items-center gap-3 border border-white/30 hover:border-[#D5A64B] hover:text-[#D5A64B] px-7 py-4 rounded-lg font-semibold transition-all duration-300"
                        >
                            Calculate Savings
                            <Zap size={18} />
                        </button>
                    </div>
                </motion.div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="py-16 lg:py-20 px-5 sm:px-8">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="text-[#B88A3B] font-bold text-sm tracking-[0.18em] uppercase">
                            Power Your Future
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] leading-tight mt-4">
                            Make the switch to
                            <span className="text-[#B88A3B]"> smarter solar energy.</span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6">
                            Solar modules are at the heart of every solar power system.
                            We offer a range of modern module solutions from established
                            manufacturers to support residential, commercial, and
                            industrial solar installations.
                        </p>

                        <div className="space-y-4 mt-7">
                            {[
                                "Solutions for residential and commercial projects",
                                "Modern N-Type TOPCon and bifacial technologies",
                                "Multiple wattage options for different project requirements",
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle2
                                        size={21}
                                        className="text-[#B88A3B] mt-1 shrink-0"
                                    />
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&auto=format&fit=crop&q=85"
                            alt="Solar panels installed under sunlight"
                            className="w-full h-[320px] sm:h-[430px] object-cover rounded-2xl shadow-xl"
                        />

                        <div className="absolute -bottom-6 -left-3 sm:-left-6 bg-white shadow-xl rounded-xl p-5 sm:p-6 border border-gray-100">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-[#D5A64B]/15 flex items-center justify-center">
                                    <Sparkles className="text-[#B88A3B]" size={23} />
                                </div>
                                <div>
                                    <p className="text-[#101D32] font-bold">
                                        Solar Innovation
                                    </p>
                                    <p className="text-gray-500 text-sm">
                                        Built for better energy
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="bg-[#F7F8FA] py-16 px-5 sm:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-[#B88A3B] font-bold text-sm tracking-widest uppercase">
                            Why Choose Solar
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] mt-3">
                            Designed for dependable performance
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <motion.div
                                    key={benefit.title}
                                    initial={{ opacity: 0, y: 25 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.12 }}
                                    className="bg-white rounded-xl p-7 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="w-14 h-14 bg-[#D5A64B]/15 rounded-xl flex items-center justify-center mb-5">
                                        <Icon size={27} className="text-[#B88A3B]" />
                                    </div>

                                    <h3 className="text-xl font-bold text-[#101D32]">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-gray-600 mt-3 leading-7">
                                        {benefit.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SOLAR PRODUCTS */}
            <section
                id="solar-products"
                className="py-20 px-5 sm:px-8 scroll-mt-24"
            >
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
                        <div>
                            <span className="text-[#B88A3B] font-bold text-sm tracking-widest uppercase">
                                Our Product Range
                            </span>

                            <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] mt-3">
                                Explore Solar Modules
                            </h2>

                            <p className="text-gray-500 mt-4 max-w-2xl leading-7">
                                Choose from a selection of high-performance solar modules
                                suitable for different energy requirements and project sizes.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Layers3 size={19} className="text-[#B88A3B]" />
                            <span>10 Product Series</span>
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {solarModules.map((product, index) => (
                            <motion.article
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: (index % 3) * 0.1,
                                }}
                                className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-[#D5A64B]/60 transition-all duration-500"
                            >
                                <div className="relative h-56 overflow-hidden bg-gray-100">
                                    <img
                                        src={product.image}
                                        alt={`${product.brand} ${product.name} solar modules`}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/65 via-transparent to-transparent" />

                                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#101D32] text-[11px] font-bold tracking-wider uppercase px-3 py-2 rounded-md">
                                        {product.brand}
                                    </span>

                                    <span className="absolute bottom-4 left-4 bg-[#D5A64B] text-[#101D32] text-xs font-bold px-3 py-2 rounded-md">
                                        {product.tag}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-[#B88A3B] mb-3">
                                        <Zap size={17} />
                                        <span className="text-sm font-bold">
                                            {product.capacity}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-[#101D32] leading-snug min-h-[56px]">
                                        {product.name}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-7 mt-4 min-h-[112px]">
                                        {product.description}
                                    </p>

                                    <div className="border-t border-gray-100 mt-5 pt-5 flex flex-col gap-3">
                                        <button
                                            onClick={() => handleQuote(`${product.brand} ${product.name} (${product.capacity})`)}
                                            className="w-full flex items-center justify-center gap-2 bg-[#101D32] hover:bg-[#B88A3B] text-white hover:text-[#101D32] py-3.5 rounded-lg font-semibold transition-all duration-300"
                                        >
                                            <MessageCircle size={18} />
                                            Get Quote
                                            <ArrowRight size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            disabled
                                            title="Please contact us to request the product datasheet."
                                            className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-400 py-3 rounded-lg text-sm font-semibold cursor-not-allowed"
                                        >
                                            <Download size={17} />
                                            Data Sheet
                                            <span className="text-[10px] font-normal">(Coming soon)</span>
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* BOTTOM CTA */}
            <section className="bg-[#101D32] py-16 px-5 sm:px-8 relative overflow-hidden">
                <div className="absolute -right-20 -top-32 w-80 h-80 rounded-full border-[35px] border-white/5" />

                <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="text-center lg:text-left">
                        <span className="text-[#D5A64B] text-sm font-bold tracking-widest uppercase">
                            Let's Build a Better Energy Future
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
                            Looking for the right solar module?
                        </h2>

                        <p className="text-gray-300 mt-4 max-w-2xl leading-7">
                            Talk to our team about your project requirements and find a
                            suitable solar module solution.
                        </p>
                    </div>

                    <button
                        onClick={() =>
                            handleQuote("Solar Modules - General Enquiry")
                        }
                        className="shrink-0 inline-flex items-center gap-3 bg-[#D5A64B] hover:bg-[#E5B957] text-[#101D32] px-8 py-4 rounded-lg font-bold transition-all duration-300 hover:-translate-y-1"
                    >
                        Enquire Now
                        <ArrowRight size={19} />
                    </button>
                </div>
            </section>
        </main>
    );
}
