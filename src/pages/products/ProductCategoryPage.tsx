
import type { ElementType } from "react";
import {
    ArrowRight,
    Download,
    CheckCircle2,
    MessageCircle,
    ShieldCheck,
    Zap,
    ImageOff,
} from "lucide-react";

const CATALOGUE_URL =
    "/brochures/Susheen_Techno_Power_Systems_Catalogue.pdf";

type Product = {
    name: string;
    description: string;
    features: string[];
    icon: ElementType;
    image?: string;
};

type Props = {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    icon: ElementType;
    products: Product[];
    applications: string[];
};

export default function ProductCategoryPage({
    eyebrow,
    title,
    subtitle,
    description,
    icon: HeroIcon,
    products,
    applications,
}: Props) {

    const enquiry = (product: string) => {
        const phoneNumber = "919701803035";

        const message = `Hello Susheen Techno Power Systems,

I am interested in your ${product}.

Please share the following details:
- Product specifications
- Latest pricing and discounts
- Availability
- Warranty details
- Quotation

Thank you.`;

        const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };


    return (
        <main className="min-h-screen bg-[#F7F9FC]">
            {/* HERO */}
            <section className="relative overflow-hidden bg-[#101D32] text-white">
                <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[40px] border-white/5" />
                <div className="absolute -left-20 bottom-0 h-64 w-64 rounded-full border-[35px] border-[#D5A64B]/10" />

                <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 sm:pt-40 lg:pb-24 lg:pt-44">
                    <div className="max-w-4xl">
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D5A64B]/40 bg-[#D5A64B]/10 px-4 py-2">
                            <Zap size={16} className="text-[#D5A64B]" />
                            <span className="text-xs font-bold tracking-[0.18em] text-[#D5A64B]">
                                SUSHEEN TECHNO POWER SYSTEMS
                            </span>
                        </div>

                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#D5A64B]">
                            {eyebrow}
                        </p>

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#D5A64B]/15">
                                <HeroIcon size={34} className="text-[#D5A64B]" />
                            </div>

                            <div>
                                <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                                    {title}
                                </h1>
                                <p className="mt-3 text-lg font-medium text-[#D5A64B] sm:text-xl">
                                    {subtitle}
                                </p>
                            </div>
                        </div>

                        <p className="mt-7 max-w-3xl text-base leading-8 text-gray-300 sm:text-lg">
                            {description}
                        </p>

                        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                            <a
                                href={CATALOGUE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Open product catalogue in a new tab"
                                className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#D5A64B] px-7 py-4 font-bold text-[#101D32] transition hover:-translate-y-1 hover:bg-[#E8B957]"
                            >
                                <Download size={19} />
                                Download Catalogue
                            </a>

                            <button
                                type="button"
                                onClick={() => enquiry(title)}
                                className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/30 px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#101D32]"
                            >
                                <MessageCircle size={19} />
                                Request a Quotation
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <span className="text-sm font-bold uppercase tracking-widest text-[#B88A3B]">
                            Product Range
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-[#101D32] sm:text-4xl">
                            Explore Our {title} Solutions
                        </h2>

                        <p className="mt-5 max-w-2xl leading-8 text-gray-600">
                            Discover our range of power equipment solutions for different
                            electrical requirements. Select a product below to enquire about
                            its suitability, specifications and pricing.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm lg:col-span-5">
                        <div className="flex items-center gap-3">
                            <ShieldCheck size={30} className="text-[#B88A3B]" />
                            <h3 className="text-xl font-bold text-[#101D32]">
                                Product Enquiries
                            </h3>
                        </div>

                        <p className="mt-4 leading-7 text-gray-600">
                            Contact our team for product details, technical information and
                            project-specific quotations.
                        </p>

                        <button
                            type="button"
                            onClick={() => enquiry(title)}
                            className="mt-6 inline-flex items-center gap-2 font-bold text-[#B88A3B] transition-all hover:gap-3"
                        >
                            Enquire Now <ArrowRight size={18} />
                        </button>
                    </div>
                </div>
            </section>

            {/* PRODUCT CARDS */}
            <section className="bg-white px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-10 text-center">
                        <span className="text-sm font-bold uppercase tracking-widest text-[#B88A3B]">
                            Our Products
                        </span>

                        <h2 className="mt-3 text-3xl font-bold text-[#101D32] sm:text-4xl">
                            {title} Product Range
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                            Explore our product solutions and contact our team for
                            specifications and quotations.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {products.map((product, index) => {
                            const ProductIcon = product.icon;

                            return (
                                <article
                                    key={product.name}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-[#D5A64B] hover:shadow-xl"
                                >
                                    {/* PRODUCT IMAGE */}
                                    <div className="relative h-52 overflow-hidden bg-gradient-to-br from-[#101D32] via-[#1D3453] to-[#344C68]">
                                        {/* Fallback visual remains visible if image is missing or fails */}
                                        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
                                            <ProductIcon
                                                size={55}
                                                strokeWidth={1.2}
                                                className="text-[#D5A64B]"
                                            />
                                            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                                                {title}
                                            </span>
                                        </div>

                                        {product.image && (
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                loading="lazy"
                                                onError={(event) => {
                                                    event.currentTarget.style.display = "none";
                                                }}
                                                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                            />
                                        )}

                                        <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/80 via-transparent to-transparent" />

                                        <div className="absolute bottom-4 left-4">
                                            <span className="rounded-full border border-white/30 bg-[#101D32]/70 px-3 py-1.5 text-xs font-bold tracking-wider text-white backdrop-blur-sm">
                                                PRODUCT {String(index + 1).padStart(2, "0")}
                                            </span>
                                        </div>
                                    </div>

                                    {/* PRODUCT DETAILS */}
                                    <div className="flex flex-1 flex-col p-6">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#101D32] transition group-hover:bg-[#D5A64B]">
                                            <ProductIcon
                                                size={25}
                                                className="text-[#D5A64B] transition group-hover:text-[#101D32]"
                                            />
                                        </div>

                                        <h3 className="text-xl font-bold leading-snug text-[#101D32]">
                                            {product.name}
                                        </h3>

                                        <p className="mt-3 text-sm leading-7 text-gray-600">
                                            {product.description}
                                        </p>

                                        <ul className="mt-5 flex-1 space-y-3">
                                            {product.features.map((feature) => (
                                                <li
                                                    key={feature}
                                                    className="flex items-start gap-2 text-sm text-gray-600"
                                                >
                                                    <CheckCircle2
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-green-600"
                                                    />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <button
                                            type="button"
                                            onClick={() => enquiry(product.name)}
                                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-lg bg-[#101D32] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#B88A3B]"
                                        >
                                            Enquire About Product
                                            <ArrowRight size={16} />
                                        </button>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* APPLICATIONS */}
            <section className="px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">
                    <div className="rounded-3xl bg-[#101D32] p-7 text-white sm:p-10 lg:p-14">
                        <span className="text-sm font-bold uppercase tracking-widest text-[#D5A64B]">
                            Where Our Products Are Used
                        </span>

                        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                            Applications & Industries
                        </h2>

                        <p className="mt-4 max-w-2xl leading-8 text-gray-300">
                            Our product range addresses a variety of electrical and
                            industrial application requirements. Contact us to discuss
                            your specific project.
                        </p>

                        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {applications.map((application) => (
                                <div
                                    key={application}
                                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="shrink-0 text-[#D5A64B]"
                                    />
                                    <span className="text-sm font-medium">
                                        {application}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* DOWNLOAD CATALOGUE CTA */}
            <section className="bg-white px-5 py-16 sm:px-8">
                <div className="mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-[#F7F9FC] p-7 text-center sm:p-12">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D5A64B]/20">
                        <Download size={30} className="text-[#B88A3B]" />
                    </div>

                    <h2 className="mt-6 text-3xl font-bold text-[#101D32]">
                        Need More Product Information?
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
                        Open our product catalogue in a new tab to explore the product
                        range and available technical information.
                    </p>

                    <a
                        href={CATALOGUE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open product catalogue in a new tab"
                        className="mt-6 inline-flex items-center justify-center gap-3 rounded-lg bg-[#D5A64B] px-7 py-4 font-bold text-[#101D32] transition hover:-translate-y-1 hover:bg-[#E8B957]"
                    >
                        <Download size={19} />
                        Download Catalogue
                    </a>
                </div>
            </section>
        </main>
    );
}
