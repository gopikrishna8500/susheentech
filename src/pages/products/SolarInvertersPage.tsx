
import { motion } from "framer-motion";
import {
    ArrowRight,
    Zap,
    ShieldCheck,
    Sun,
    CheckCircle2,
    Download,
    MessageCircle,
    Activity,
    Layers3,
    Gauge,
    BatteryCharging,
} from "lucide-react";

const inverters = [
    {
        brand: "DEYE",
        name: "Grid-Tie String Inverters",
        capacity: "1kW – 136kW",
        tag: "Grid Connected",
        description:
            "Advanced grid-connected inverters designed for efficient energy conversion, intelligent monitoring, and reliable long-term solar system performance.",
        image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "3kW – 6kW",
        tag: "Residential Hybrid",
        description:
            "Smart hybrid inverters combining solar generation, battery storage, and grid connectivity to maximize energy independence and flexibility.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "5kW – 25kW",
        tag: "Hybrid Technology",
        description:
            "High-performance hybrid inverters designed to optimize energy utilization, backup power, and overall system efficiency.",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "29kW – 50kW",
        tag: "Commercial",
        description:
            "Commercial hybrid inverters engineered for efficient energy management, scalable storage integration, and dependable operation.",
        image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "36kW – 50kW",
        tag: "Commercial Power",
        description:
            "Advanced commercial inverters delivering reliable power conversion, intelligent control, and flexible energy storage support.",
        image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "60kW – 80kW",
        tag: "High Capacity",
        description:
            "High-capacity hybrid inverters built for commercial installations requiring efficient performance and uninterrupted energy management.",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Hybrid Inverters",
        capacity: "100kW – 125kW",
        tag: "Utility Scale",
        description:
            "Utility-scale hybrid inverters designed for maximum efficiency, large-scale energy storage integration, and operational reliability.",
        image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "DEYE",
        name: "Off-Grid Inverters",
        capacity: "3kW – 66kW",
        tag: "Off-Grid",
        description:
            "Robust off-grid inverters providing uninterrupted power supply, efficient energy utilization, and dependable standalone performance.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "GOODWE",
        name: "Residential String Inverters",
        capacity: "5kW – 10kW",
        tag: "Residential",
        description:
            "Smart residential inverters delivering efficient energy conversion, reliable performance, and real-time monitoring capabilities.",
        image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "GOODWE",
        name: "Commercial String Inverters",
        capacity: "25kW – 36kW",
        tag: "Commercial",
        description:
            "Commercial-grade inverters engineered to maximize energy production, improve efficiency, and support larger solar installations.",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "POLYCAB",
        name: "Single-Phase Grid-Tie Inverters",
        capacity: "2kW – 6kW",
        tag: "Single Phase",
        description:
            "Compact grid-tie inverters offering efficient power conversion, easy installation, and dependable residential solar performance.",
        image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "POLYCAB",
        name: "Three-Phase String Inverters",
        capacity: "5kW – 30kW",
        tag: "Three Phase",
        description:
            "Advanced commercial inverters designed for optimized energy generation, reliable operation, and long-term system efficiency.",
        image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "POLYCAB",
        name: "Three-Phase String Inverters",
        capacity: "40kW – 75kW",
        tag: "High Capacity",
        description:
            "High-capacity inverters delivering stable performance, efficient conversion, and enhanced productivity for commercial projects.",
        image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "POLYCAB",
        name: "Three-Phase String Inverters",
        capacity: "80kW – 110kW",
        tag: "Large Scale",
        description:
            "Premium commercial inverters engineered for maximum power output, superior efficiency, and dependable large-scale operation.",
        image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "ABB",
        name: "Central Inverters",
        capacity: "100kW – 500kW",
        tag: "Utility Scale",
        description:
            "Utility-scale central inverters providing exceptional energy conversion, grid stability, and reliable plant-level performance.",
        image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "SMA",
        name: "Sunny Boy Inverters",
        capacity: "5.5kW – 9kW",
        tag: "Residential",
        description:
            "Proven residential inverter solutions delivering efficient solar conversion, smart monitoring, and dependable daily performance.",
        image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=900&auto=format&fit=crop&q=85",
    },
    {
        brand: "SMA",
        name: "Tripower Inverters",
        capacity: "8kW – 10kW",
        tag: "Three Phase",
        description:
            "High-efficiency three-phase inverters designed for reliable energy conversion and optimized commercial solar performance.",
        image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=900&auto=format&fit=crop&q=85",
    },
];

const features = [
    {
        icon: Zap,
        title: "Efficient Conversion",
        description: "Designed to convert solar DC power into usable AC electricity efficiently.",
    },
    {
        icon: ShieldCheck,
        title: "Reliable Operation",
        description: "Solutions for residential, commercial, and large-scale applications.",
    },
    {
        icon: Activity,
        title: "Smart Monitoring",
        description: "Explore inverter solutions with intelligent monitoring capabilities.",
    },
];

export default function SolarInvertersPage() {
    const handleQuote = (productName: string) => {
        const phoneNumber = "919701803035"; // Replace with your WhatsApp number

        const message = `Hello Susheen Techno Power Systems,

I am interested in the following product:

Product: ${productName}

Please share the quotation, pricing, availability and technical details.

Thank you.`;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    return (
        <main className="min-h-screen bg-white overflow-hidden">
            {/* HERO */}
            <section className="relative bg-[#101D32] text-white overflow-hidden">
                <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border-[45px] border-white/5" />
                <div className="absolute -left-20 -bottom-40 w-96 h-96 rounded-full border-[45px] border-[#D5A64B]/10" />

                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-36 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 lg:pb-24">          <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="max-w-3xl"
                >
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D5A64B]/40 bg-[#D5A64B]/10 px-4 py-2 mb-7">
                        <Zap size={16} className="text-[#D5A64B]" />
                        <span className="text-xs sm:text-sm tracking-widest font-semibold text-[#D5A64B] uppercase">
                            Intelligent Solar Technology
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                        Advanced Solar
                        <span className="block text-[#D5A64B] mt-2">
                            Inverters
                        </span>
                    </h1>

                    <p className="text-gray-300 text-base sm:text-lg leading-8 mt-6 max-w-2xl">
                        Discover reliable solar inverter solutions from leading
                        manufacturers for residential, commercial, industrial,
                        and utility-scale solar installations.
                    </p>

                    <button
                        onClick={() =>
                            document.getElementById("inverter-products")?.scrollIntoView({
                                behavior: "smooth",
                            })
                        }
                        className="mt-9 inline-flex items-center gap-3 bg-[#D5A64B] hover:bg-[#E5B957] text-[#101D32] px-7 py-4 rounded-lg font-bold transition-all hover:-translate-y-1"
                    >
                        Explore Inverters
                        <ArrowRight size={19} />
                    </button>
                </motion.div>
                </div>
            </section>

            {/* INTRO */}
            <section className="py-16 lg:py-20 px-5 sm:px-8">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-[#B88A3B] font-bold text-sm tracking-widest uppercase">
                            Smart Energy Conversion
                        </span>

                        <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] mt-4 leading-tight">
                            The technology behind
                            <span className="text-[#B88A3B]"> efficient solar power.</span>
                        </h2>

                        <p className="text-gray-600 leading-8 mt-6">
                            Solar inverters play an important role in converting
                            electricity generated by solar panels into usable power.
                            We offer a selection of grid-tie, hybrid, and off-grid
                            inverter solutions for different project requirements.
                        </p>

                        <div className="space-y-4 mt-7">
                            {[
                                "Grid-tie, hybrid, and off-grid solutions",
                                "Residential through utility-scale capacities",
                                "Solutions from established inverter manufacturers",
                            ].map((item) => (
                                <div key={item} className="flex items-start gap-3">
                                    <CheckCircle2 className="text-[#B88A3B] mt-1 shrink-0" size={21} />
                                    <span className="text-gray-700">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=1200&auto=format&fit=crop&q=85"
                            alt="Solar power installation"
                            className="w-full h-[320px] sm:h-[420px] object-cover rounded-2xl shadow-xl"
                        />

                        <div className="absolute bottom-5 left-5 bg-white rounded-xl p-5 shadow-xl flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-[#D5A64B]/15 flex items-center justify-center">
                                <Gauge className="text-[#B88A3B]" />
                            </div>
                            <div>
                                <p className="font-bold text-[#101D32]">Smart Power</p>
                                <p className="text-sm text-gray-500">Efficient conversion</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURES */}
            <section className="bg-[#F7F8FA] py-16 px-5 sm:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="text-[#B88A3B] text-sm font-bold tracking-widest uppercase">
                            Our Advantages
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] mt-3">
                            Solar inverter solutions
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="bg-white p-7 rounded-xl border border-gray-100 hover:shadow-xl transition-all"
                                >
                                    <div className="w-14 h-14 bg-[#D5A64B]/15 rounded-xl flex items-center justify-center mb-5">
                                        <Icon className="text-[#B88A3B]" size={27} />
                                    </div>
                                    <h3 className="font-bold text-xl text-[#101D32]">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-7 mt-3">
                                        {feature.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* PRODUCTS */}
            <section id="inverter-products" className="py-20 px-5 sm:px-8 scroll-mt-24">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12">
                        <span className="text-[#B88A3B] font-bold text-sm tracking-widest uppercase">
                            Our Product Range
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-[#101D32] mt-3">
                            Explore Solar Inverters
                        </h2>
                        <p className="text-gray-500 mt-4 max-w-2xl leading-7">
                            Find inverter solutions across multiple technologies,
                            capacities, and application requirements.
                        </p>
                        <div className="flex items-center gap-2 mt-5 text-sm text-gray-500">
                            <Layers3 size={18} className="text-[#B88A3B]" />
                            17 Product Series
                        </div>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                        {inverters.map((product, index) => (
                            <motion.article
                                key={`${product.brand}-${product.name}-${product.capacity}`}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.45, delay: (index % 3) * 0.1 }}
                                className="group border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl hover:border-[#D5A64B]/60 transition-all duration-500"
                            >
                                <div className="relative h-52 overflow-hidden bg-gray-100">
                                    <img
                                        src={product.image}
                                        alt={`${product.brand} ${product.name}`}
                                        loading="lazy"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/70 to-transparent" />

                                    <span className="absolute top-4 left-4 bg-white text-[#101D32] px-3 py-2 rounded-md text-[11px] tracking-wider font-bold">
                                        {product.brand}
                                    </span>

                                    <span className="absolute bottom-4 left-4 bg-[#D5A64B] text-[#101D32] px-3 py-2 rounded-md text-xs font-bold">
                                        {product.tag}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <div className="flex gap-2 items-center text-[#B88A3B] text-sm font-bold mb-3">
                                        <BatteryCharging size={17} />
                                        {product.capacity}
                                    </div>

                                    <h3 className="text-xl font-bold text-[#101D32] min-h-[56px]">
                                        {product.name}
                                    </h3>

                                    <p className="text-sm text-gray-600 leading-7 mt-4 min-h-[112px]">
                                        {product.description}
                                    </p>

                                    <div className="border-t border-gray-100 mt-5 pt-5 space-y-3">
                                        <button
                                            onClick={() =>
                                                handleQuote(`${product.brand} ${product.name} ${product.capacity}`)
                                            }
                                            className="w-full flex items-center justify-center gap-2 bg-[#101D32] hover:bg-[#B88A3B] text-white hover:text-[#101D32] py-3.5 rounded-lg font-semibold transition-all"
                                        >
                                            <MessageCircle size={18} />
                                            Get Quote
                                            <ArrowRight size={17} />
                                        </button>

                                        <button
                                            type="button"
                                            disabled
                                            title="Contact us to request the product datasheet."
                                            className="w-full flex items-center justify-center gap-2 border border-gray-200 text-gray-400 py-3 rounded-lg text-sm font-semibold cursor-not-allowed"
                                        >
                                            <Download size={17} />
                                            Data Sheet (Coming soon)
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="bg-[#101D32] py-16 px-5 sm:px-8">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="text-center lg:text-left">
                        <span className="text-[#D5A64B] text-sm font-bold tracking-widest uppercase">
                            Find the Right Inverter
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-bold text-white mt-4">
                            Planning a solar project?
                        </h2>
                        <p className="text-gray-300 mt-4 max-w-2xl leading-7">
                            Contact our team to discuss inverter capacities and
                            solutions suitable for your project.
                        </p>
                    </div>

                    <button
                        onClick={() => handleQuote("Solar Inverter General Enquiry")}
                        className="shrink-0 bg-[#D5A64B] hover:bg-[#E5B957] text-[#101D32] px-8 py-4 rounded-lg font-bold inline-flex items-center gap-3 transition-all hover:-translate-y-1"
                    >
                        Enquire Now
                        <ArrowRight size={19} />
                    </button>
                </div>
            </section>
        </main>
    );
}
