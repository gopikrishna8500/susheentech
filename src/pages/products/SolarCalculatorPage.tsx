
import { useState } from "react";
import {
    Sun,
    IndianRupee,
    Calculator,
    ArrowRight,
    MessageCircle,
    Info,
    Zap,
    TrendingDown,
    CalendarDays,
    Gauge,
    CheckCircle2,
    Leaf,
    Wallet,
} from "lucide-react";

type SolarResults = {
    monthlyUnits: number;
    recommendedKW: number;
    monthlyGeneration: number;
    monthlySavings: number;
    annualSavings: number;
    twentyFiveYearSavings: number;
    estimatedCost: number;
    paybackYears: number;
};

export default function SolarCalculatorPage() {
    const [monthlyBill, setMonthlyBill] = useState("1994");
    const [unitCost, setUnitCost] = useState(14);
    const [systemCostPerKW, setSystemCostPerKW] = useState(55000);
    const [results, setResults] = useState<SolarResults | null>(null);
    const [error, setError] = useState("");

    // Indicative planning assumptions.
    const UNITS_PER_KW_PER_MONTH = 142.5;
    const SELF_CONSUMPTION = 0.9;

    const formatCurrency = (amount: number) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
        }).format(amount);

    const calculateSavings = () => {
        const bill = Number(monthlyBill);

        if (!monthlyBill || !Number.isFinite(bill) || bill <= 0) {
            setError("Please enter a valid monthly electricity bill.");
            setResults(null);
            return;
        }

        if (!Number.isFinite(unitCost) || unitCost <= 0) {
            setError("Please enter a valid electricity unit cost.");
            setResults(null);
            return;
        }

        setError("");

        const monthlyUnits = bill / unitCost;

        // Recommend solar capacity in 0.5 kW increments.
        const recommendedKW = Math.max(
            0.5,
            Math.ceil((monthlyUnits / UNITS_PER_KW_PER_MONTH) * 2) / 2
        );

        const monthlyGeneration =
            recommendedKW * UNITS_PER_KW_PER_MONTH;

        const usableGeneration =
            monthlyGeneration * SELF_CONSUMPTION;

        const monthlySavings = Math.min(
            bill,
            usableGeneration * unitCost
        );

        const annualSavings = monthlySavings * 12;

        const twentyFiveYearSavings = annualSavings * 25;

        const estimatedCost =
            recommendedKW * systemCostPerKW;

        const paybackYears =
            annualSavings > 0
                ? estimatedCost / annualSavings
                : 0;

        setResults({
            monthlyUnits,
            recommendedKW,
            monthlyGeneration,
            monthlySavings,
            annualSavings,
            twentyFiveYearSavings,
            estimatedCost,
            paybackYears,
        });

        // Scroll to the calculated results.
        setTimeout(() => {
            document
                .getElementById("solar-results")
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
        }, 100);
    };

    const handleQuote = () => {
        if (!results) {
            calculateSavings();
            return;
        }

        const phoneNumber = "919701803035";

        const message = [
            "Hello Susheen Techno Power Systems,",
            "",
            "I used your Solar Savings Calculator and would like a solar installation quotation.",
            "",
            `Monthly electricity bill: ${formatCurrency(Number(monthlyBill))}`,
            `Electricity unit cost: ₹${unitCost}/kWh`,
            `Recommended solar capacity: ${results.recommendedKW.toFixed(1)} kW`,
            `Estimated monthly generation: ${Math.round(results.monthlyGeneration)} units`,
            `Estimated monthly savings: ${formatCurrency(results.monthlySavings)}`,
            `Estimated annual savings: ${formatCurrency(results.annualSavings)}`,
            `Estimated system cost: ${formatCurrency(results.estimatedCost)}`,
            `Estimated payback period: ${results.paybackYears.toFixed(1)} years`,
            "",
            "Please contact me with a detailed solar proposal.",
            "",
            "Thank you."
        ].join("\n");

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    const resultCards = results
        ? [
            {
                title: "Monthly Units Produced",
                value: `${Math.floor(results.monthlyGeneration).toLocaleString("en-IN")}`,
                suffix: "kWh",
                icon: Zap,
                color: "blue",
            },
            {
                title: "Recommended System Size",
                value: results.recommendedKW.toFixed(1),
                suffix: "kW",
                icon: Sun,
                color: "blue",
            },
            {
                title: "Estimated Monthly Savings",
                value: formatCurrency(results.monthlySavings),
                suffix: "",
                icon: TrendingDown,
                color: "green",
            },
            {
                title: "Estimated Annual Savings",
                value: formatCurrency(results.annualSavings),
                suffix: "",
                icon: CalendarDays,
                color: "green",
            },
        ]
        : [];

    return (
        <main className="min-h-screen bg-[#F5F8FC] overflow-hidden">
            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-r from-[#102B50] via-[#164D83] to-[#0879A8] text-white">
                <div className="absolute -right-24 -top-28 w-96 h-96 rounded-full border-[45px] border-white/5" />
                <div className="absolute -left-20 -bottom-40 w-80 h-80 rounded-full border-[40px] border-white/5" />

                <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-36 sm:pt-40 lg:pt-44 pb-16 sm:pb-20 lg:pb-24">                           <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
                        <Calculator size={17} className="text-yellow-300" />
                        <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase">
                            Smart Solar Estimator
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
                        SOLAR SAVINGS
                        <span className="block text-yellow-300 mt-2">
                            CALCULATOR
                        </span>
                    </h1>

                    <p className="text-blue-100 text-base sm:text-lg leading-8 mt-6 max-w-2xl">
                        See how much you could save with solar energy.
                        Enter your electricity bill and unit rate to
                        estimate your solar system size and potential
                        savings.
                    </p>
                </div>
                </div>
            </section>

            {/* CALCULATOR */}
            <section className="px-4 sm:px-6 py-12 sm:py-16">
                <div className="max-w-5xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-7 items-start">
                        {/* INPUT PANEL */}
                        <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
                            <div className="bg-gradient-to-r from-[#164D83] to-[#0879A8] px-6 py-5 text-white">
                                <h2 className="text-xl font-bold">
                                    Your Electricity Details
                                </h2>
                                <p className="text-blue-100 text-sm mt-1">
                                    Enter your current electricity information
                                </p>
                            </div>

                            <div className="p-6 sm:p-7">
                                {/* MONTHLY BILL */}
                                <div className="mb-7">
                                    <label className="block text-sm font-bold text-[#142B45] mb-3">
                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs mr-2">
                                            1
                                        </span>
                                        Your Monthly Electricity Bill
                                    </label>

                                    <div className="relative">
                                        <IndianRupee
                                            size={19}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                        />

                                        <input
                                            type="number"
                                            min="1"
                                            value={monthlyBill}
                                            onChange={(e) => {
                                                setMonthlyBill(e.target.value);
                                                setResults(null);
                                                setError("");
                                            }}
                                            placeholder="Enter monthly bill"
                                            className="w-full rounded-xl border border-gray-300 bg-white pl-11 pr-4 py-4 text-lg font-semibold text-gray-800 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600 transition"
                                        />
                                    </div>

                                    <p className="text-xs text-gray-500 mt-2">
                                        Enter your average monthly electricity bill in rupees.
                                    </p>
                                </div>

                                {/* UNIT COST */}
                                <div className="mb-7">
                                    <label className="block text-sm font-bold text-[#142B45] mb-4">
                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs mr-2">
                                            2
                                        </span>
                                        Your Electricity Unit Cost
                                    </label>

                                    <div className="flex items-center justify-between gap-3 mb-4">
                                        <div>
                                            <p className="text-3xl font-extrabold text-green-600">
                                                ₹{unitCost.toFixed(2)}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1">
                                                per kWh (unit)
                                            </p>
                                        </div>

                                        <div className="relative w-24">
                                            <IndianRupee
                                                size={15}
                                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                                            />
                                            <input
                                                type="number"
                                                min="1"
                                                max="30"
                                                step="0.5"
                                                value={unitCost}
                                                onChange={(e) => {
                                                    const value = Number(e.target.value);
                                                    setUnitCost(
                                                        Math.min(30, Math.max(1, value || 1))
                                                    );
                                                    setResults(null);
                                                }}
                                                className="w-full border border-gray-300 rounded-lg py-2.5 pl-8 pr-2 font-semibold text-gray-800 outline-none focus:border-blue-600"
                                            />
                                        </div>
                                    </div>

                                    <input
                                        type="range"
                                        min="1"
                                        max="30"
                                        step="0.5"
                                        value={unitCost}
                                        onChange={(e) => {
                                            setUnitCost(Number(e.target.value));
                                            setResults(null);
                                        }}
                                        className="w-full accent-green-600 cursor-pointer"
                                    />

                                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                                        <span>₹1</span>
                                        <span>₹8</span>
                                        <span>₹15</span>
                                        <span>₹22</span>
                                        <span>₹30</span>
                                    </div>

                                    <div className="mt-4 bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-2">
                                        <Info
                                            size={17}
                                            className="text-blue-600 shrink-0 mt-0.5"
                                        />
                                        <p className="text-xs text-gray-600 leading-5">
                                            Not sure of your rate? Check the cost-per-unit
                                            line on your latest electricity bill.
                                        </p>
                                    </div>
                                </div>

                                {/* INSTALLATION COST */}
                                <div className="mb-7">
                                    <label className="block text-sm font-bold text-[#142B45] mb-3">
                                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-600 text-white text-xs mr-2">
                                            3
                                        </span>
                                        Estimated Installation Cost per kW
                                    </label>

                                    <select
                                        value={systemCostPerKW}
                                        onChange={(e) => {
                                            setSystemCostPerKW(Number(e.target.value));
                                            setResults(null);
                                        }}
                                        className="w-full border border-gray-300 rounded-xl px-4 py-4 bg-white text-gray-800 font-semibold outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-600"
                                    >
                                        <option value={45000}>₹45,000 per kW</option>
                                        <option value={50000}>₹50,000 per kW</option>
                                        <option value={55000}>₹55,000 per kW</option>
                                        <option value={60000}>₹60,000 per kW</option>
                                        <option value={65000}>₹65,000 per kW</option>
                                        <option value={70000}>₹70,000 per kW</option>
                                    </select>

                                    <p className="text-xs text-gray-500 mt-2">
                                        Select an indicative installation cost for your estimate.
                                    </p>
                                </div>

                                {error && (
                                    <div className="mb-5 bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                                        {error}
                                    </div>
                                )}

                                {/* CALCULATE BUTTON */}
                                <button
                                    type="button"
                                    onClick={calculateSavings}
                                    className="w-full rounded-xl py-4 px-5 text-white font-bold text-base bg-gradient-to-r from-green-600 to-[#1767A5] hover:from-green-700 hover:to-[#10558C] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3"
                                >
                                    <Calculator size={20} />
                                    Calculate My Solar Savings
                                    <ArrowRight size={19} />
                                </button>

                                <p className="text-center text-xs text-gray-400 mt-3">
                                    Enter your details and click to calculate your estimate.
                                </p>
                            </div>
                        </div>

                        {/* RESULTS PANEL */}
                        <div
                            id="solar-results"
                            className="scroll-mt-24 bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden"
                        >
                            <div className="bg-gradient-to-r from-[#164D83] to-[#0879A8] px-6 py-5 text-white">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                                        <Sun size={25} className="text-yellow-300" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-blue-100 uppercase tracking-wider font-semibold">
                                            Solar Calculator Results
                                        </p>
                                        <h2 className="text-xl font-bold mt-1">
                                            Your Estimated Solar Savings
                                        </h2>
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 sm:p-7">
                                {!results ? (
                                    <div className="min-h-[360px] flex flex-col items-center justify-center text-center px-5">
                                        <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-5">
                                            <Calculator
                                                size={37}
                                                className="text-blue-600"
                                            />
                                        </div>

                                        <h3 className="text-xl font-bold text-[#142B45]">
                                            Your results will appear here
                                        </h3>

                                        <p className="text-gray-500 text-sm leading-6 mt-3 max-w-sm">
                                            Enter your electricity details and click
                                            "Calculate My Solar Savings" to see your
                                            estimated solar system and savings.
                                        </p>

                                        <div className="flex items-center gap-2 mt-6 text-green-600 text-sm font-semibold">
                                            <CheckCircle2 size={18} />
                                            Instant solar savings estimate
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <div className="grid grid-cols-2 gap-3">
                                            {resultCards.map((item) => {
                                                const Icon = item.icon;
                                                const isGreen = item.color === "green";

                                                return (
                                                    <div
                                                        key={item.title}
                                                        className={`rounded-xl border p-4 ${isGreen
                                                            ? "bg-green-50 border-green-200"
                                                            : "bg-slate-50 border-slate-200"
                                                            }`}
                                                    >
                                                        <div className="flex items-center gap-2 mb-3">
                                                            <Icon
                                                                size={17}
                                                                className={
                                                                    isGreen
                                                                        ? "text-green-600"
                                                                        : "text-blue-600"
                                                                }
                                                            />
                                                            <p className="text-xs text-gray-600 leading-4">
                                                                {item.title}
                                                            </p>
                                                        </div>

                                                        <p
                                                            className={`text-xl sm:text-2xl font-extrabold break-words ${isGreen
                                                                ? "text-green-700"
                                                                : "text-[#173B63]"
                                                                }`}
                                                        >
                                                            {item.value}
                                                            {item.suffix && (
                                                                <span className="text-sm font-semibold ml-1">
                                                                    {item.suffix}
                                                                </span>
                                                            )}
                                                        </p>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* 25 YEAR SAVINGS */}
                                        <div className="mt-4 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100 p-5">
                                            <p className="text-sm text-gray-600 font-medium">
                                                25-Year Estimated Savings
                                            </p>
                                            <p className="text-3xl sm:text-4xl font-extrabold text-[#164D83] mt-2">
                                                {formatCurrency(results.twentyFiveYearSavings)}
                                            </p>
                                            <p className="text-xs text-gray-500 mt-2">
                                                Indicative savings over 25 years, without
                                                accounting for tariff changes or system degradation.
                                            </p>
                                        </div>

                                        {/* PAYBACK */}
                                        <div className="mt-4 grid sm:grid-cols-2 gap-3">
                                            <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
                                                <div className="flex items-center gap-2 text-gray-600 text-sm">
                                                    <Gauge size={17} className="text-blue-600" />
                                                    Payback Period
                                                </div>
                                                <p className="text-2xl font-extrabold text-[#164D83] mt-3">
                                                    {results.paybackYears.toFixed(1)}
                                                    <span className="text-sm font-semibold ml-1">
                                                        years
                                                    </span>
                                                </p>
                                            </div>

                                            <div className="rounded-xl border border-gray-200 bg-slate-50 p-4">
                                                <div className="flex items-center gap-2 text-gray-600 text-sm">
                                                    <Wallet size={17} className="text-green-600" />
                                                    Estimated System Cost
                                                </div>
                                                <p className="text-2xl font-extrabold text-green-700 mt-3">
                                                    {formatCurrency(results.estimatedCost)}
                                                </p>
                                            </div>
                                        </div>

                                        {/* QUOTATION BUTTON */}
                                        <button
                                            type="button"
                                            onClick={handleQuote}
                                            className="w-full mt-6 rounded-xl py-4 px-5 bg-gradient-to-r from-green-600 to-[#1767A5] hover:from-green-700 hover:to-[#10558C] text-white font-bold flex items-center justify-center gap-3 shadow-lg transition-all"
                                        >
                                            <MessageCircle size={20} />
                                            Get a Free Solar Quote
                                            <ArrowRight size={19} />
                                        </button>

                                        <p className="text-xs text-center text-gray-400 mt-3">
                                            Contact our team for a detailed project quotation.
                                        </p>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* DISCLAIMER */}
                    <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50 p-5 flex gap-3">
                        <Info className="text-blue-600 shrink-0 mt-0.5" size={20} />
                        <p className="text-sm text-gray-600 leading-6">
                            <strong className="text-[#164D83]">
                                Important:
                            </strong>{" "}
                            Figures are indicative estimates based on average
                            Indian solar generation assumptions and typical
                            installation costs. Actual savings depend on your
                            roof orientation, shading, electricity usage,
                            local tariff and DISCOM/net-metering policies.
                            A site assessment is required for an accurate quote.
                        </p>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="bg-white py-16 px-5 sm:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-11">
                        <span className="text-green-600 text-sm font-bold uppercase tracking-widest">
                            Simple Process
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#142B45] mt-3">
                            Start Your Solar Journey
                        </h2>
                        <p className="text-gray-500 mt-3">
                            Understand your solar requirements in three simple steps.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                number: "01",
                                icon: IndianRupee,
                                title: "Enter Your Bill",
                                description:
                                    "Provide your monthly electricity bill and cost per unit.",
                            },
                            {
                                number: "02",
                                icon: Calculator,
                                title: "Calculate Your Savings",
                                description:
                                    "View your estimated solar capacity, generation and savings.",
                            },
                            {
                                number: "03",
                                icon: Sun,
                                title: "Get Your Solar Quote",
                                description:
                                    "Connect with our team to plan your solar installation.",
                            },
                        ].map((step) => {
                            const Icon = step.icon;

                            return (
                                <div
                                    key={step.number}
                                    className="border border-gray-200 rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center">
                                            <Icon size={27} className="text-green-600" />
                                        </div>
                                        <span className="text-4xl font-extrabold text-gray-100">
                                            {step.number}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-[#142B45] mt-6">
                                        {step.title}
                                    </h3>

                                    <p className="text-gray-500 leading-7 mt-3">
                                        {step.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="bg-gradient-to-r from-[#102B50] to-[#0879A8] py-16 px-5 sm:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                        <Leaf size={32} className="text-green-300" />
                    </div>

                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                        Ready to Switch to Solar?
                    </h2>

                    <p className="text-blue-100 mt-4 max-w-2xl mx-auto leading-7">
                        Let Susheen Techno Power Systems help you find
                        the right solar solution for your home or business.
                    </p>

                    <button
                        type="button"
                        onClick={handleQuote}
                        className="mt-8 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold inline-flex items-center gap-3 transition-all shadow-lg"
                    >
                        Get a Free Solar Quote
                        <ArrowRight size={19} />
                    </button>
                </div>
            </section>
        </main>
    );
}
