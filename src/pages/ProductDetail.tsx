
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Minus,
  ShoppingCart,
  Check,
  Shield,
  Truck,
  Wrench,
  Package,
  Zap,
  MessageCircle,
} from "lucide-react";

import { supabase, type Product } from "@/lib/supabase";
import { useRouter } from "@/lib/router";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/lib/useReveal";

export function ProductDetailPage({ slug }: { slug: string }) {
  const { navigate } = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [selectedCapacity, setSelectedCapacity] = useState("");

  const capacityOptions = Array.isArray(product?.capacity_options)
    ? product.capacity_options
    : [];

  // WhatsApp enquiry handler
  const handleWhatsAppEnquiry = () => {
    if (!product) return;

    const phoneNumber = "919701803035";

    const message = [
      "Hello Susheen Techno Power Systems,",
      "",
      "I am interested in the following product:",
      "",
      `Product: ${product.name}`,
      `Category: ${product.category}`,
      `Selected Capacity: ${
        selectedCapacity || product.capacity || "Standard"
      }`,
      `Quantity: ${qty}`,
      "",
      "Please share the following details:",
      "- Product price and quotation",
      "- Technical specifications",
      "- Availability",
      "- Warranty details",
      "- Delivery and installation support",
      "",
      "Thank you.",
    ].join("\n");

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    let cancelled = false;

    async function fetchProduct() {
      setLoading(true);
      setProduct(null);
      setRelated([]);
      setQty(1);
      setSelectedCapacity("");

      try {
        const { data, error } = await supabase
          .from("products")
          .select("*")
          .eq("slug", slug)
          .maybeSingle();

        if (cancelled) return;

        if (error) {
          console.error("Product loading error:", error);
          setProduct(null);
          setLoading(false);
          return;
        }

        const p = data as Product | null;

        setProduct(p);

        if (p) {
          const options = Array.isArray(p.capacity_options)
            ? p.capacity_options
            : [];

          setSelectedCapacity(
            options[0] || p.capacity || "Standard"
          );

          const { data: rel, error: relatedError } = await supabase
            .from("products")
            .select("*")
            .eq("category", p.category)
            .neq("id", p.id)
            .limit(3);

          if (cancelled) return;

          if (relatedError) {
            console.error("Related products error:", relatedError);
          }

          setRelated((rel as Product[]) ?? []);
        }
      } catch (err) {
        if (!cancelled) {
          console.error("Product loading error:", err);
          setProduct(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-5 pt-28 pb-20">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8D5A3]/50 bg-white shadow-sm">
          <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-[#B88A3B] border-t-transparent" />
        </div>

        <p className="mt-5 text-sm font-semibold text-[#101D32]">
          Loading product details...
        </p>

        <p className="mt-1 text-xs text-[#687386]">
          Please wait a moment
        </p>
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-5 pt-28 pb-20 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#E8D5A3]/50 bg-white shadow-sm">
          <ShoppingCart className="h-9 w-9 text-[#B88A3B]" />
        </div>

        <p className="mt-7 text-xs font-bold uppercase tracking-[0.22em] text-[#B88A3B]">
          STPS Product Catalogue
        </p>

        <h1 className="mt-3 text-2xl font-extrabold text-[#101D32] sm:text-3xl">
          Product Not Found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-7 text-[#687386]">
          The product may have been removed or the link may be incorrect.
          Please explore our product catalogue to find the right solution.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#101D32] px-7 py-3.5 text-sm font-bold text-[#E8D5A3] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#192B46]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F5F0] pb-16 pt-24 sm:pb-24 sm:pt-28">
      <style>{`
        .product-detail-image {
          transition: transform .7s cubic-bezier(.2,.8,.2,1);
        }

        .product-detail-image:hover {
          transform: scale(1.045);
        }

        .capacity-option {
          transition:
            background-color .25s ease,
            border-color .25s ease,
            transform .25s ease,
            box-shadow .25s ease;
        }

        .capacity-option:active {
          transform: scale(.97);
        }

        .product-info-card {
          transition:
            border-color .3s ease,
            box-shadow .3s ease;
        }

        .product-info-card:hover {
          border-color: rgba(184,138,59,.35);
          box-shadow: 0 10px 30px rgba(16,29,50,.045);
        }

        @media (prefers-reduced-motion: reduce) {
          .product-detail-image,
          .capacity-option,
          .product-info-card {
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <button
          onClick={() => navigate("/products")}
          className="mb-6 mt-3 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-bold text-[#192B46]/65 transition-colors hover:text-[#B88A3B] sm:mb-9"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </button>

        {/* Main product section */}
        <div className="grid min-w-0 items-start gap-8 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Product image */}
          <Reveal variant="left">
            <div className="lg:sticky lg:top-32">
              <div className="group relative h-[280px] overflow-hidden rounded-2xl border border-[#101D32]/10 bg-white shadow-[0_10px_35px_rgba(16,29,50,0.06)] min-[400px]:h-[340px] sm:h-[430px] lg:h-[500px] lg:rounded-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F7F5F0] via-white to-[#E8D5A3]/10" />

                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-[#E8D5A3]/30" />

                <div className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-[#E8D5A3]/25" />

                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="product-detail-image relative z-10 h-full w-full object-contain p-6 sm:p-10"
                  />
                ) : (
                  <div className="relative z-10 flex h-full flex-col items-center justify-center text-[#B88A3B]/60">
                    <ShoppingCart className="h-16 w-16" />
                    <p className="mt-4 text-xs font-semibold text-[#687386]">
                      Product image unavailable
                    </p>
                  </div>
                )}

                <span className="absolute left-3 top-3 z-20 max-w-[75%] truncate rounded-full border border-[#B88A3B]/20 bg-white/95 px-3 py-2 text-[9px] font-bold uppercase tracking-wider text-[#9A702D] shadow-sm backdrop-blur sm:left-5 sm:top-5 sm:px-4 sm:text-[11px]">
                  {product.category}
                </span>

                <span className="absolute bottom-3 right-3 z-20 rounded-lg bg-[#101D32] px-3 py-2 text-[9px] font-bold tracking-[0.2em] text-[#E8D5A3] shadow-lg sm:bottom-5 sm:right-5 sm:px-4 sm:text-[10px]">
                  STPS
                </span>
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#101D32]/5 bg-white px-4 py-3 shadow-sm">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B88A3B]/10">
                  <Zap className="h-5 w-5 text-[#B88A3B]" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#101D32]">
                    Reliable Power Solutions
                  </p>
                  <p className="mt-1 text-[10px] leading-5 text-[#687386] sm:text-xs">
                    Susheen Techno Power Systems · House of Power Devices
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Product information */}
          <Reveal variant="right" className="min-w-0 space-y-5 sm:space-y-6">
            {/* Heading */}
            <div>
              <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#B88A3B] sm:text-xs sm:tracking-[0.25em]">
                SUSHEEN TECHNO POWER SYSTEMS
              </p>

              <h1 className="break-words text-2xl font-extrabold leading-tight tracking-tight text-[#101D32] min-[400px]:text-3xl sm:text-4xl lg:text-[42px]">
                {product.name}
              </h1>

              <div className="mt-4 inline-flex max-w-full items-center gap-2 rounded-lg border border-[#E8D5A3]/60 bg-white px-3 py-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B88A3B]" />
                <p className="text-xs font-bold text-[#B88A3B] sm:text-sm">
                  {product.capacity || "Multiple capacities available"} range
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-[#101D32]/5 bg-white p-5 shadow-sm sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B88A3B]">
                Product Overview
              </p>

              <p className="mt-3 text-sm leading-7 text-[#192B46]/75 sm:text-[15px] sm:leading-8">
                {product.long_description || product.short_description}
              </p>
            </div>

            {/* Capacity selector */}
            <div className="product-info-card rounded-2xl border border-[#101D32]/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88A3B] sm:text-xs">
                  Choose Your Requirement
                </p>

                <h3 className="mt-2 text-base font-extrabold text-[#101D32] sm:text-lg">
                  Select Capacity / Range
                </h3>

                <p className="mt-1 text-xs text-[#687386]">
                  Choose the capacity that matches your requirement.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {capacityOptions.length > 0 ? (
                  capacityOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedCapacity(opt)}
                      aria-pressed={selectedCapacity === opt}
                      className={`capacity-option rounded-xl border-2 px-3 py-3 text-xs font-bold sm:px-4 sm:text-sm ${
                        selectedCapacity === opt
                          ? "border-[#B88A3B] bg-[#B88A3B]/10 text-[#101D32] shadow-sm"
                          : "border-[#101D32]/10 bg-white text-[#192B46] hover:border-[#B88A3B]/50 hover:bg-[#F7F5F0]"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {opt}

                        {selectedCapacity === opt && (
                          <Check className="h-4 w-4 shrink-0 text-[#B88A3B]" />
                        )}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="rounded-xl border border-[#B88A3B]/30 bg-[#B88A3B]/5 px-4 py-3 text-sm font-bold text-[#192B46]">
                    {selectedCapacity || product.capacity || "Standard"}
                  </div>
                )}
              </div>
            </div>

            {/* Specifications */}
            <div className="product-info-card rounded-2xl border border-[#101D32]/10 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88A3B] sm:text-xs">
                  Technical Information
                </p>

                <h3 className="mt-2 text-base font-extrabold text-[#101D32] sm:text-lg">
                  Product Specifications
                </h3>
              </div>

              <dl className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {(Array.isArray(product.specs) ? product.specs : []).map(
                  (s) => (
                    <div
                      key={s.label}
                      className="flex min-w-0 items-start justify-between gap-3 border-b border-[#101D32]/10 py-3"
                    >
                      <dt className="min-w-0 text-xs font-medium leading-6 text-[#192B46]/60 sm:text-sm">
                        {s.label}
                      </dt>

                      <dd className="max-w-[60%] break-words text-right text-xs font-bold leading-6 text-[#101D32] sm:text-sm">
                        {s.value}
                      </dd>
                    </div>
                  )
                )}
              </dl>

              {(!product.specs || product.specs.length === 0) && (
                <p className="rounded-xl bg-[#F7F5F0] p-4 text-xs leading-6 text-[#192B46]/60 sm:text-sm">
                  Contact our team for detailed product specifications.
                </p>
              )}
            </div>

            {/* Quantity and Add to Order */}
            <div className="rounded-2xl border border-[#101D32]/10 bg-white p-5 shadow-sm sm:p-6">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-[#B88A3B]">
                Your Order
              </p>

              <div className="flex flex-col gap-4 min-[420px]:flex-row min-[420px]:items-center">
                {/* Quantity selector */}
                <div className="flex w-fit items-center gap-2 rounded-xl border border-[#101D32]/10 bg-[#F7F5F0] p-1.5">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    disabled={qty <= 1}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#101D32] transition-colors hover:bg-[#101D32] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>

                  <span className="w-10 text-center text-base font-extrabold tabular-nums text-[#101D32]">
                    {qty}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQty(qty + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#101D32] transition-colors hover:bg-[#101D32] hover:text-white"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                {/* Action buttons */}
                <div className="flex w-full flex-1 flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        product,
                        selectedCapacity || product.capacity || "Standard",
                        qty
                      )
                    }
                    className="flex min-h-12 w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[#101D32] px-5 py-3.5 text-sm font-extrabold text-[#E8D5A3] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#192B46] hover:shadow-xl"
                  >
                    <ShoppingCart className="h-5 w-5 shrink-0" />
                    Add {qty} to Order
                  </button>

                  <button
                    type="button"
                    onClick={handleWhatsAppEnquiry}
                    className="flex min-h-12 w-full flex-1 items-center justify-center gap-2 rounded-xl bg-[#B88A3B] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#9A702D] hover:shadow-xl"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" />
                    WhatsApp Enquiry
                  </button>
                </div>
              </div>

              <p className="mt-4 text-center text-[10px] leading-5 text-[#687386] sm:text-xs">
                Add this product to your order or enquire directly through WhatsApp.
              </p>
            </div>

            {/* Service highlights */}
            <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-3">
              {[
                { icon: Shield, label: "Warranty" },
                { icon: Truck, label: "Delivery Support" },
                { icon: Wrench, label: "Installation Support" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-xl border border-[#101D32]/10 bg-white p-3.5 transition-all duration-300 hover:border-[#B88A3B]/40 sm:flex-col sm:items-start sm:p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B88A3B]/10">
                    <item.icon className="h-5 w-5 text-[#B88A3B]" />
                  </div>

                  <div>
                    <p className="text-xs font-extrabold text-[#101D32]">
                      {item.label}
                    </p>

                    <p className="mt-1 text-[10px] font-medium text-[#192B46]/50">
                      Contact for details
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quote information */}
            <div className="flex items-start gap-3 rounded-xl border border-[#B88A3B]/20 bg-[#B88A3B]/[0.07] p-4 sm:p-5">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#B88A3B]" />

              <p className="text-xs font-medium leading-6 text-[#192B46]/75">
                Pricing is confirmed by our team based on selected capacity,
                quantity and delivery location. Add this item to your order
                and proceed to checkout to request a quote.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-[#101D32]/10 pt-12 sm:mt-24 sm:pt-16">
            <Reveal>
              <div className="mb-7 sm:mb-9">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E8D5A3]/50 bg-white px-3 py-2">
                  <Package className="h-4 w-4 text-[#B88A3B]" />

                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#B88A3B]">
                    You May Also Like
                  </p>
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-[#101D32] sm:text-3xl">
                  Related Products
                </h2>

                <p className="mt-2 text-sm leading-7 text-[#192B46]/60">
                  Explore more products from the same category.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3 sm:gap-6">
              {related.map((p, i) => (
                <Reveal
                  key={p.id}
                  delay={`delay-${i + 1}`}
                  variant="up"
                >
                  <ProductCard
                    product={p}
                    onViewProduct={() => navigate(`/products/${p.slug}`)}
                  />
                </Reveal>
              ))}
            </div>

            <div className="mt-8 text-center">
              <button
                onClick={() => navigate("/products")}
                className="inline-flex items-center gap-2 rounded-xl border border-[#101D32]/15 bg-white px-6 py-3 text-sm font-bold text-[#101D32] transition-all hover:border-[#B88A3B] hover:bg-[#101D32] hover:text-[#E8D5A3]"
              >
                View All Products
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
