
import { useState, type FormEvent } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Clock,
  CheckCircle2,
  Send,
  ArrowRight,
  ShieldCheck,
  Headset,
  Building2,
  Zap,
} from "lucide-react";

import { supabase } from "@/lib/supabase";
import { site } from "@/lib/site";
import { Reveal } from "@/lib/useReveal";

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const [error, setError] = useState("");

  const whatsappNumber = site.whatsapp.replace(/\D/g, "");

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello Susheen Techno Power Systems, I would like to know more about your products and services."
  )}`;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "submitting") return;

    setStatus("submitting");
    setError("");

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      message: form.message.trim(),
    };

    try {
      const { error: insertError } = await supabase
        .from("contact_messages")
        .insert(payload);

      if (insertError) throw insertError;

      try {
        const { data: emailResult, error: emailError } =
          await supabase.functions.invoke("send-stps-notification", {
            body: {
              event_type: "contact",
              customer_name: payload.name,
              customer_email: payload.email,
              customer_phone: payload.phone,
              company: "Not provided",
              address: "Not provided",
              items: [],
              total_amount: 0,
              notes: payload.message,
            },
          });

        if (emailError) {
          console.error("Contact email notification failed:", emailError);
        } else if (!emailResult?.success) {
          console.error(
            "Contact email notification was not successful:",
            emailResult
          );
        }
      } catch (emailErr) {
        console.error("Contact email notification error:", emailErr);
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        message: "",
      });

      setStatus("success");
    } catch (err) {
      console.error("Contact submission failed:", err);
      setStatus("error");
      setError(
        err instanceof Error
          ? err.message
          : "Could not send your message. Please call or WhatsApp us."
      );
    }
  };

  const contactDetails = [
    {
      icon: MapPin,
      label: "Visit Our Office",
      value: site.address,
    },
    {
      icon: Phone,
      label: "Call Us",
      value: `Mobile 1: ${site.Mobile1}\nMobile 2: ${site.Mobile2}`,
    },
    {
      icon: Mail,
      label: "Email Us",
      value: site.emails.join("\n"),
    },
    {
      icon: Globe,
      label: "Website",
      value: site.website,
    },
    {
      icon: Clock,
      label: "Business Hours",
      value: "Monday – Saturday\n9:30 AM – 6:00 PM",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F5F0] pt-28 pb-20 overflow-hidden">

      {/* HERO SECTION */}

      <section className="max-w-7xl mx-auto px-6 pt-8 md:pt-14 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <Reveal variant="left">
            <div className="max-w-2xl">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E8D5A3] mb-7">
                <span className="w-2 h-2 rounded-full bg-[#B88A3B]" />
                <span className="text-[#101D32] text-xs font-bold tracking-[.18em] uppercase">
                  Contact Susheen Techno Power Systems
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#101D32] leading-[1.12] tracking-tight">
                Let's Talk About
                <span className="block text-[#B88A3B] mt-2">
                  Power Solutions.
                </span>
              </h1>

              <p className="mt-7 text-[#647084] text-base md:text-lg leading-8 max-w-xl">
                Looking for reliable UPS systems, batteries, solar
                solutions or power protection equipment? Get in touch
                with our team for product guidance and professional support.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#101D32] text-white font-semibold text-sm hover:bg-[#192B46] transition-all shadow-md"
                >
                  <MessageCircle className="w-5 h-5 text-[#E8D5A3]" />
                  Chat on WhatsApp
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={`tel:${site.Mobile1.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-white border border-[#D9DDE4] text-[#101D32] font-semibold text-sm hover:border-[#B88A3B] transition-all"
                >
                  <Phone className="w-4 h-4 text-[#B88A3B]" />
                  Call Our Team
                </a>

              </div>

              <div className="flex items-center gap-4 mt-10">
                <div className="flex items-center gap-2">
                  {[Phone, Mail, Headset].map((Icon, index) => (
                    <div
                      key={index}
                      className="w-10 h-10 rounded-full bg-[#101D32] flex items-center justify-center"
                    >
                      <Icon className="w-4 h-4 text-[#E8D5A3]" />
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#101D32]">
                    We're Here to Help
                  </p>
                  <p className="text-xs text-[#748094] mt-1">
                    Enquiries · Consultation · Customer Support
                  </p>
                </div>
              </div>

            </div>
          </Reveal>

          {/* PROFESSIONAL CONTACT VISUAL */}

          <Reveal variant="scale">
            <div className="relative max-w-lg mx-auto w-full">

              <div className="absolute inset-8 rounded-full bg-[#E8D5A3]/40 blur-[70px]" />

              <div className="relative bg-white rounded-3xl border border-[#E7E1D5] shadow-[0_20px_60px_rgba(16,29,50,.08)] p-8 md:p-12">

                <div className="flex items-center justify-between mb-10">
                  <div>
                    <p className="text-xs font-bold tracking-[.2em] text-[#B88A3B] uppercase">
                      Customer Support
                    </p>
                    <h3 className="text-2xl font-bold text-[#101D32] mt-2">
                      Connect With Us
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-[#101D32] flex items-center justify-center">
                    <Headset className="w-6 h-6 text-[#E8D5A3]" />
                  </div>
                </div>

                <div className="space-y-5">

                  {[
                    {
                      icon: Phone,
                      title: "Phone Support",
                      description: "Speak directly with our team",
                    },
                    {
                      icon: Mail,
                      title: "Email Enquiries",
                      description: "Send your product requirements",
                    },
                    {
                      icon: MapPin,
                      title: "Visit Our Office",
                      description: "Meet us for product consultation",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 p-4 rounded-xl bg-[#F7F5F0] border border-[#EEE8DC] hover:border-[#D9C49A] transition-all"
                    >
                      <div className="w-12 h-12 shrink-0 rounded-lg bg-[#101D32] flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-[#E8D5A3]" />
                      </div>

                      <div>
                        <h4 className="text-sm font-bold text-[#101D32]">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#748094] mt-1">
                          {item.description}
                        </p>
                      </div>

                      <ArrowRight className="w-4 h-4 text-[#B88A3B] ml-auto" />
                    </div>
                  ))}

                </div>

                <div className="mt-8 pt-7 border-t border-[#EAE5DC] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#E8D5A3]/40 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-[#9A702B]" />
                  </div>
                  <p className="text-xs text-[#647084] leading-5">
                    Reliable power solutions. Professional assistance.
                    Dependable service.
                  </p>
                </div>

              </div>
            </div>
          </Reveal>

        </div>
      </section>

      {/* SECTION INTRODUCTION */}

      <section className="max-w-7xl mx-auto px-6 mt-8 mb-12">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 border-b border-[#DED8CC] pb-7">
            <div>
              <p className="text-xs font-bold tracking-[.2em] uppercase text-[#B88A3B]">
                Get in Touch
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#101D32] mt-3">
                How Can We Help You?
              </h2>
            </div>

            <p className="text-sm text-[#687386] max-w-md leading-7">
              Contact our team for product information, quotations,
              technical assistance and business enquiries.
            </p>
          </div>
        </Reveal>
      </section>

      {/* CONTACT INFORMATION AND FORM */}

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">

          {/* CONTACT DETAILS */}

          <Reveal variant="left" className="lg:col-span-2">

            <div className="mb-7">
              <p className="text-[#B88A3B] text-xs font-bold tracking-[.2em] uppercase">
                Our Details
              </p>

              <h2 className="text-2xl font-bold text-[#101D32] mt-2">
                Contact Information
              </h2>

              <p className="text-[#687386] text-sm leading-7 mt-3">
                Choose your preferred way to reach our team.
              </p>
            </div>

            <div className="space-y-4">

              {contactDetails.map((c) => (
                <div
                  key={c.label}
                  className="flex gap-4 p-5 rounded-xl bg-white border border-[#E7E1D5] shadow-sm hover:border-[#D9C49A] hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 shrink-0 rounded-lg bg-[#101D32] flex items-center justify-center">
                    <c.icon className="w-5 h-5 text-[#E8D5A3]" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#B88A3B]">
                      {c.label}
                    </p>

                    {c.label === "Call Us" ? (
                      <div className="text-sm mt-2 text-[#101D32] leading-6">
                        <p>
                          Mobile 1:{" "}
                          <a
                            href={`tel:${site.Mobile1.replace(/\s/g, "")}`}
                            className="hover:text-[#B88A3B] transition-colors"
                          >
                            {site.Mobile1}
                          </a>
                        </p>
                        <p>
                          Mobile 2:{" "}
                          <a
                            href={`tel:${site.Mobile2.replace(/\s/g, "")}`}
                            className="hover:text-[#B88A3B] transition-colors"
                          >
                            {site.Mobile2}
                          </a>
                        </p>
                      </div>
                    ) : c.label === "Email Us" ? (
                      <div className="text-sm mt-2 text-[#101D32] leading-6 break-words">
                        {site.emails.map((email) => (
                          <p key={email}>
                            <a
                              href={`mailto:${email}`}
                              className="hover:text-[#B88A3B] transition-colors"
                            >
                              {email}
                            </a>
                          </p>
                        ))}
                      </div>
                    ) : c.label === "Website" ? (
                      <p className="text-sm mt-2 text-[#101D32] leading-6">
                        <a
                          href={`https://${site.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#B88A3B] transition-colors"
                        >
                          {c.value}
                        </a>
                      </p>
                    ) : (
                      <p className="text-sm mt-2 text-[#101D32] whitespace-pre-line leading-6 break-words">
                        {c.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}

            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 mt-5 py-4 px-5 rounded-xl bg-[#192B46] text-white font-semibold text-sm hover:bg-[#101D32] transition-all shadow-md"
            >
              <MessageCircle className="w-5 h-5 text-[#E8D5A3]" />
              Chat With Us on WhatsApp
              <ArrowRight className="w-4 h-4" />
            </a>

          </Reveal>

          {/* ENQUIRY FORM */}

          <Reveal variant="right" className="lg:col-span-3">

            <div className="relative h-full rounded-2xl bg-white border border-[#E7E1D5] p-7 md:p-10 shadow-[0_12px_40px_rgba(16,29,50,.06)]">

              <div className="absolute top-0 left-0 w-full h-1 rounded-t-2xl bg-gradient-to-r from-[#101D32] via-[#B88A3B] to-[#E8D5A3]" />

              {status === "success" ? (

                <div className="text-center py-16 space-y-6">

                  <div className="w-20 h-20 mx-auto rounded-full bg-[#F0F5EC] border border-[#D7E7CF] flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10 text-[#4C8A42]" />
                  </div>

                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#101D32]">
                      Message Sent Successfully!
                    </h3>

                    <p className="text-[#687386] text-sm leading-7 mt-4 max-w-md mx-auto">
                      Thank you for contacting Susheen Techno Power
                      Systems. We have received your enquiry and
                      appreciate your interest.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setStatus("idle");
                      setError("");
                    }}
                    className="inline-flex items-center gap-3 px-7 py-4 rounded-lg bg-[#101D32] text-white font-semibold hover:bg-[#192B46] transition-all"
                  >
                    Send Another Message
                    <ArrowRight className="w-4 h-4 text-[#E8D5A3]" />
                  </button>

                </div>

              ) : (

                <form onSubmit={submit} className="space-y-6">

                  <div>
                    <p className="text-[#B88A3B] text-xs font-bold tracking-[.2em] uppercase">
                      Enquiry Form
                    </p>

                    <h2 className="text-2xl md:text-3xl font-bold text-[#101D32] mt-3">
                      Send Us a Message
                    </h2>

                    <p className="text-[#687386] text-sm mt-3 leading-7">
                      Fill in your details and tell us about your
                      requirements. Our team will contact you.
                    </p>
                  </div>

                  <div className="h-px bg-[#EAE5DC]" />

                  <div className="grid sm:grid-cols-2 gap-5">

                    <Field
                      label="Your Name"
                      placeholder="Enter your full name"
                      required
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                    />

                    <Field
                      label="Phone Number"
                      placeholder="Enter your phone number"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(v) => setForm({ ...form, phone: v })}
                    />

                  </div>

                  <Field
                    label="Email Address"
                    placeholder="Enter your email address"
                    type="email"
                    required
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />

                  <Field
                    label="How Can We Help You?"
                    placeholder="Tell us about your UPS, battery, inverter or stabilizer requirements..."
                    value={form.message}
                    onChange={(v) => setForm({ ...form, message: v })}
                    textarea
                  />

                  {status === "error" && (
                    <div className="text-red-700 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-4 leading-6">
                      <strong>Unable to send your enquiry.</strong>
                      <p className="mt-1 break-words">{error}</p>
                      <p className="mt-2 text-[#687386]">
                        You can also contact us by phone or WhatsApp.
                      </p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 px-6 rounded-lg bg-[#101D32] text-white font-bold hover:bg-[#192B46] transition-all disabled:opacity-60 flex items-center justify-center gap-3 shadow-md"
                  >
                    {status === "submitting" ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending Your Message...
                      </>
                    ) : (
                      <>
                        Send Enquiry
                        <Send className="w-4 h-4 text-[#E8D5A3]" />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[#8490A0] text-xs">
                    <ShieldCheck className="w-4 h-4 text-[#B88A3B]" />
                    Your enquiry details are submitted securely.
                  </div>

                </form>
              )}

            </div>

          </Reveal>

        </div>
      </section>

      {/* LOCATION SECTION */}

      <section className="max-w-7xl mx-auto px-6 mt-24">

        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div>
              <p className="text-[#B88A3B] text-xs font-bold tracking-[.2em] uppercase">
                Find Us
              </p>

              <h2 className="text-3xl md:text-4xl font-bold text-[#101D32] mt-3">
                Visit Our Location
              </h2>
            </div>

            <p className="text-sm text-[#687386] max-w-md leading-7">
              We welcome you to visit our office for product enquiries,
              consultations and power solution discussions.
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale">
          <div className="rounded-2xl overflow-hidden border border-[#E7E1D5] h-80 md:h-[440px] bg-white shadow-md">
            <iframe
              title="Susheen Techno Power Systems location map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=78.49%2C17.43%2C78.55%2C17.49&layer=mapnik&marker=78.52,17.46"
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>

      </section>

      {/* FINAL CTA */}

      <section className="max-w-7xl mx-auto px-6 mt-24">

        <Reveal variant="scale">
          <div className="relative rounded-2xl bg-[#101D32] p-9 md:p-14 lg:p-16 text-center overflow-hidden shadow-xl">

            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />

            <div className="absolute -right-20 -top-28 w-80 h-80 rounded-full border border-white/10" />
            <div className="absolute -left-20 -bottom-32 w-96 h-96 rounded-full border border-[#E8D5A3]/10" />

            <div className="relative max-w-3xl mx-auto">

              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-[#E8D5A3]/30 text-[#E8D5A3] text-xs font-bold tracking-widest uppercase">
                <Building2 className="w-4 h-4" />
                Susheen Techno Power Systems
              </span>

              <h2 className="text-3xl md:text-5xl font-bold text-white mt-8 leading-tight">
                Your Power Needs,
                <span className="block text-[#E8D5A3] mt-2">
                  Our Commitment.
                </span>
              </h2>

              <p className="text-slate-300 max-w-xl mx-auto mt-6 leading-8 text-sm md:text-base">
                Whether you need a new power solution, product guidance
                or technical assistance, our team is ready to hear from you.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 mt-9">

                <a
                  href={`tel:${site.Mobile1.replace(/\s/g, "")}`}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg bg-[#E8D5A3] text-[#101D32] font-bold hover:bg-white transition-all shadow-md"
                >
                  <Phone className="w-5 h-5" />
                  Call Us Now
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-lg border border-[#E8D5A3]/50 text-[#E8D5A3] font-bold hover:bg-[#E8D5A3] hover:text-[#101D32] transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  WhatsApp Us
                </a>

              </div>

              <p className="text-slate-400 text-xs mt-8 tracking-wide">
                The House of Power Devices
              </p>

            </div>
          </div>
        </Reveal>

      </section>

    </div>
  );
}

/* REUSABLE CONTACT FORM FIELD */

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  textarea,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  placeholder?: string;
}) {
  const cls =
    "w-full px-4 py-3.5 rounded-lg text-sm text-[#101D32] bg-[#FBFAF7] border border-[#DDE1E7] placeholder:text-[#9AA3B1] transition-all focus:outline-none focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/15";

  return (
    <label className="block">

      <span className="block text-xs font-bold text-[#101D32] mb-2">
        {label}
        {required && <span className="text-[#B88A3B]"> *</span>}
      </span>

      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={5}
          required={required}
          placeholder={placeholder}
          className={`${cls} resize-y min-h-[130px]`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          placeholder={placeholder}
          className={cls}
        />
      )}

    </label>
  );
}
