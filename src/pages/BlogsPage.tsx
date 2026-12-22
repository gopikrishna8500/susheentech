
import { useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  CalendarDays,
  Clock3,
  Search,
  BookOpen,
  Zap,
  ShieldCheck,
  Settings,
  Factory,
  X,
  ChevronRight,
  Sparkles,
  Newspaper,
} from "lucide-react";

import { useRouter } from "@/lib/router";

type Blog = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  content: string[];
};

const blogs: Blog[] = [
  {
    id: 1,
    title: "Understanding Electrical Control Panels: A Complete Guide",
    excerpt:
      "Explore the essential components, functions and applications of electrical control panels in modern industries.",
    category: "Electrical Panels",
    date: "November 20, 2026",
    readTime: "6 min read",
    featured: true,
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=85",
    content: [
      "Electrical control panels are an essential part of industrial electrical systems. They bring together electrical components that help operators monitor, control and protect machinery and processes.",
      "A typical control panel may include circuit breakers, contactors, relays, switches, meters, control devices and protective equipment. Each component has a specific role in ensuring that the connected system operates as intended.",
      "Control panels are used across manufacturing plants, commercial buildings, infrastructure facilities and many other industrial environments.",
      "Choosing the right panel requires understanding the electrical load, operating environment, safety requirements and future expansion needs. Proper design, installation and periodic maintenance are equally important.",
      "A well-designed control panel helps create a more organised, manageable and dependable electrical distribution and control system.",
    ],
  },
  {
    id: 2,
    title: "Why Preventive Maintenance Matters for Electrical Panels",
    excerpt:
      "Learn how planned inspections and maintenance can help identify electrical issues before they become major problems.",
    category: "Maintenance",
    date: "November 15, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Electrical panels operate in demanding environments and should be inspected periodically by qualified electrical professionals.",
      "Preventive maintenance involves planned inspections, checking connections, examining components, reviewing operating conditions and identifying signs of wear or overheating.",
      "Loose connections, dust accumulation, damaged insulation and abnormal operating temperatures can affect equipment performance if left unattended.",
      "Maintenance schedules should be based on equipment specifications, operating conditions and applicable safety requirements.",
      "A consistent maintenance programme supports equipment reliability and helps organisations plan repairs and replacements more effectively.",
    ],
  },
  {
    id: 3,
    title: "MCC Panels: Powering Industrial Motor Control",
    excerpt:
      "Discover how Motor Control Centre panels organise and manage motor control applications in industrial facilities.",
    category: "Industrial Solutions",
    date: "November 10, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Motor Control Centre panels, commonly known as MCC panels, are used to control and manage multiple electric motors from a central location.",
      "Depending on the application, an MCC may include motor starters, circuit protection devices, contactors, overload relays, control equipment and monitoring instruments.",
      "MCC panels are commonly used in manufacturing facilities, water treatment plants, process industries and infrastructure projects.",
      "The panel configuration depends on the number of motors, motor ratings, starting methods, operating conditions and control requirements.",
      "Correct engineering and installation are important for safe operation, accessibility and maintainability.",
    ],
  },
  {
    id: 4,
    title: "APFC Panels and the Importance of Power Factor",
    excerpt:
      "Understand power factor correction and how APFC panels help manage reactive power in electrical installations.",
    category: "Power Management",
    date: "November 05, 2026",
    readTime: "6 min read",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Power factor is an important consideration in electrical installations, particularly where inductive loads such as motors and transformers are widely used.",
      "An Automatic Power Factor Control panel, or APFC panel, monitors power factor and controls capacitor bank switching to provide power factor correction.",
      "The required configuration depends on the load profile, electrical system characteristics and operating conditions.",
      "Correctly selected and maintained power factor correction equipment can help improve the utilisation of electrical infrastructure.",
      "A qualified electrical engineer should evaluate the installation before selecting an APFC solution.",
    ],
  },
  {
    id: 5,
    title: "PLC Automation: Making Industrial Operations Smarter",
    excerpt:
      "A simple introduction to PLC systems and their role in industrial monitoring, control and automation.",
    category: "Automation",
    date: "October 28, 2026",
    readTime: "7 min read",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Programmable Logic Controllers, or PLCs, are industrial computers designed to control machines and automated processes.",
      "PLCs receive signals from field devices such as sensors and switches, process the programmed logic and control outputs such as motors, valves and indicators.",
      "They are used in manufacturing, material handling, packaging, utilities and process automation.",
      "PLC-based systems can be configured for different control sequences, interlocks, alarms and monitoring requirements.",
      "Successful automation projects require proper planning, programming, electrical design, commissioning and ongoing support.",
    ],
  },
  {
    id: 6,
    title: "Electrical Safety: Essential Practices for Industrial Facilities",
    excerpt:
      "Explore important electrical safety practices for equipment operation, inspection and maintenance.",
    category: "Electrical Safety",
    date: "October 20, 2026",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85",
    content: [
      "Electrical safety should be a priority in every industrial and commercial facility.",
      "Only authorised and qualified personnel should carry out electrical installation, inspection and maintenance work.",
      "Appropriate isolation procedures, lockout and tagout practices, suitable personal protective equipment and approved tools are important parts of a safe working environment.",
      "Electrical enclosures should be kept properly closed and maintained. Equipment should be inspected according to applicable standards and manufacturer recommendations.",
      "Every facility should establish safety procedures and provide appropriate training to personnel who work with electrical systems.",
    ],
  },
];

const categories = [
  "All",
  "Electrical Panels",
  "Industrial Solutions",
  "Power Management",
  "Automation",
  "Maintenance",
  "Electrical Safety",
];

const categoryIcons: Record<string, typeof Zap> = {
  "Electrical Panels": Zap,
  "Industrial Solutions": Factory,
  "Power Management": Settings,
  Automation: Settings,
  Maintenance: ShieldCheck,
  "Electrical Safety": ShieldCheck,
};

export function BlogsPage() {
  const { navigate } = useRouter();

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  // Direct WhatsApp enquiry handler
  const handleWhatsAppEnquiry = (subject: string) => {
    const phoneNumber = "919701803035";

    const message = [
      "Hello Susheen Techno Power Systems,",
      "",
      "I visited your Knowledge Centre and would like to enquire.",
      "",
      `Enquiry: ${subject}`,
      "",
      "Please share more information.",
      "",
      "Thank you.",
    ].join("\n");

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  const featuredBlog = blogs.find((blog) => blog.featured)!;

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        activeCategory === "All" || blog.category === activeCategory;

      const term = search.toLowerCase().trim();

      const matchesSearch =
        !term ||
        blog.title.toLowerCase().includes(term) ||
        blog.excerpt.toLowerCase().includes(term) ||
        blog.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch && !blog.featured;
    });
  }, [activeCategory, search]);

  const visibleFeatured = activeCategory === "All" && !search.trim();

  const scrollToBlogs = () => {
    document.getElementById("blog-list")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="blogs-page min-h-screen overflow-x-hidden bg-[#F7F5F0] pt-24 sm:pt-28">
      <style>{`
        .blogs-page {
          scroll-behavior: smooth;
        }

        .blog-card {
          transition:
            transform .35s ease,
            box-shadow .35s ease,
            border-color .35s ease;
        }

        .blog-card:hover {
          transform: translateY(-7px);
          border-color: rgba(184,138,59,.4);
          box-shadow: 0 22px 48px rgba(16,29,50,.11);
        }

        .blog-image {
          transition: transform .7s cubic-bezier(.2,.8,.2,1);
        }

        .blog-card:hover .blog-image {
          transform: scale(1.07);
        }

        .blog-category {
          transition: all .25s ease;
        }

        .blog-category.active {
          background: #101D32;
          color: white;
          border-color: #101D32;
          box-shadow: 0 6px 18px rgba(16,29,50,.16);
        }

        .blog-category:not(.active):hover {
          border-color: #B88A3B;
          color: #101D32;
          background: #FBF9F4;
        }

        .blog-search:focus-within {
          border-color: #B88A3B;
          box-shadow: 0 0 0 4px rgba(184,138,59,.10);
        }

        .blog-hero-glow {
          animation: blogGlow 7s ease-in-out infinite;
        }

        .blog-hero-ring {
          animation: blogRing 18s linear infinite;
        }

        @keyframes blogGlow {
          0%, 100% { opacity: .35; transform: scale(.96); }
          50% { opacity: .7; transform: scale(1.05); }
        }

        @keyframes blogRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .blog-scrollbar {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }

        .blog-scrollbar::-webkit-scrollbar {
          display: none;
        }

        @media (max-width: 640px) {
          .blog-hero-ring {
            opacity: .65;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .blog-hero-glow,
          .blog-hero-ring {
            animation: none !important;
          }

          .blog-card,
          .blog-image,
          .blog-category {
            transition: none !important;
          }

          .blogs-page {
            scroll-behavior: auto;
          }
        }
      `}</style>

      {/* ARTICLE READING PAGE */}

      {selectedBlog ? (
        <article className="min-h-screen bg-[#F7F5F0] pb-16 sm:pb-24">
          {/* ARTICLE HERO */}

          <section className="relative overflow-hidden bg-[#101D32] px-4 pb-12 pt-8 sm:px-6 sm:pb-16 lg:px-8">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#E8D5A3]/15 sm:h-96 sm:w-96" />
            <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-[#E8D5A3]/15 sm:h-64 sm:w-64" />

            <div className="relative mx-auto max-w-5xl">
              <button
                onClick={() => setSelectedBlog(null)}
                className="mb-9 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-[#E8D5A3] transition hover:bg-white/10"
              >
                <ArrowLeft size={17} />
                Back to Articles
              </button>

              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#E8D5A3]/30 bg-[#E8D5A3]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#E8D5A3] sm:text-xs">
                  {selectedBlog.category}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-white/65 sm:text-sm">
                  <CalendarDays size={15} />
                  {selectedBlog.date}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-white/65 sm:text-sm">
                  <Clock3 size={15} />
                  {selectedBlog.readTime}
                </span>
              </div>

              <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white min-[375px]:text-4xl sm:text-5xl lg:text-6xl">
                {selectedBlog.title}
              </h1>

              <p className="mt-6 max-w-3xl text-sm leading-7 text-white/70 sm:text-lg sm:leading-8">
                {selectedBlog.excerpt}
              </p>
            </div>
          </section>

          {/* ARTICLE CONTENT */}

          <div className="mx-auto -mt-2 max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-2xl border border-[#E8E3D9] bg-white shadow-xl sm:rounded-3xl">
              <img
                src={selectedBlog.image}
                alt={selectedBlog.title}
                className="h-[230px] w-full object-cover sm:h-[360px] lg:h-[470px]"
              />

              <div className="mx-auto max-w-3xl px-5 py-8 sm:px-10 sm:py-12 lg:px-14">
                <div className="mb-8 flex items-center gap-3 border-b border-[#E8E3D9] pb-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101D32]">
                    <BookOpen className="h-5 w-5 text-[#E8D5A3]" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#101D32]">
                      STPS Knowledge Centre
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Insights from Susheen Techno Power Systems
                    </p>
                  </div>
                </div>

                <div className="space-y-6 sm:space-y-7">
                  {selectedBlog.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[15px] leading-8 text-[#566174] sm:text-lg sm:leading-9"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* ARTICLE CTA */}

            <div className="relative mt-10 overflow-hidden rounded-2xl bg-[#101D32] p-6 text-white shadow-xl sm:mt-14 sm:rounded-3xl sm:p-10 lg:p-12">
              <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#E8D5A3]/15" />

              <div className="relative">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#E8D5A3] sm:text-xs">
                  <ShieldCheck size={16} />
                  Need an electrical solution?
                </span>

                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                  Let's discuss your project.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                  Connect with Susheen Techno Power Systems to discuss your
                  industrial electrical and automation requirements.
                </p>

                <button
                  onClick={() =>
                    handleWhatsAppEnquiry(
                      `Information regarding: ${selectedBlog.title}`
                    )
                  }
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-6 py-4 text-sm font-bold text-[#101D32] transition hover:bg-white sm:w-auto"
                >
                  Contact Our Team
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedBlog(null);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#A77B35] transition hover:gap-3"
            >
              <ArrowLeft size={17} />
              Return to All Articles
            </button>
          </div>
        </article>
      ) : (
        <>
          {/* MAIN HERO */}

          <section className="relative overflow-hidden bg-[#101D32]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#101D32] via-[#142640] to-[#192B46]" />

            <div className="blog-hero-glow absolute -right-24 -top-28 h-72 w-72 rounded-full bg-[#B88A3B]/15 blur-3xl sm:h-96 sm:w-96" />

            <div className="absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-[#B88A3B]/10 blur-3xl" />

            <div className="blog-hero-ring absolute -right-20 top-8 hidden h-[480px] w-[480px] rounded-full border border-[#E8D5A3]/10 lg:block" />

            <div className="absolute right-10 top-20 hidden h-72 w-72 rounded-full border border-[#E8D5A3]/10 lg:block" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:px-8 lg:py-24">
              <div className="max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E8D5A3]/30 bg-white/5 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[.17em] text-[#E8D5A3] sm:px-4 sm:text-xs sm:tracking-[.22em]">
                  <BookOpen size={15} />
                  STPS Knowledge Centre
                </div>

                <h1 className="text-4xl font-bold leading-[1.13] tracking-tight text-white min-[375px]:text-5xl sm:text-6xl lg:text-[68px]">
                  Insights That
                  <span className="mt-1 block text-transparent bg-clip-text bg-gradient-to-r from-[#E8D5A3] via-[#D5B875] to-[#B88A3B]">
                    Power Industries.
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-sm leading-7 text-white/70 sm:mt-7 sm:text-lg sm:leading-8">
                  Explore electrical engineering insights, industrial
                  solutions, automation technologies and practical knowledge
                  from the world of power systems.
                </p>

                <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row sm:mt-9">
                  <button
                    onClick={scrollToBlogs}
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-6 py-4 text-sm font-bold text-[#101D32] shadow-lg transition hover:-translate-y-1 hover:bg-white hover:shadow-xl min-[420px]:w-auto"
                  >
                    Explore Articles
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>

                  <button
                    onClick={() =>
                      handleWhatsAppEnquiry(
                        "Electrical and Industrial Solutions"
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:border-[#E8D5A3]/50 hover:bg-white/10 min-[420px]:w-auto"
                  >
                    Contact Our Team
                  </button>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-2 text-xs text-white/65 sm:text-sm">
                    <Zap size={16} className="text-[#E8D5A3]" />
                    Electrical Insights
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/65 sm:text-sm">
                    <Factory size={16} className="text-[#E8D5A3]" />
                    Industrial Knowledge
                  </div>

                  <div className="flex items-center gap-2 text-xs text-white/65 sm:text-sm">
                    <ShieldCheck size={16} className="text-[#E8D5A3]" />
                    Practical Guidance
                  </div>
                </div>
              </div>

              {/* HERO VISUAL */}

              <div className="relative mx-auto w-full max-w-md lg:max-w-none">
                <div className="absolute -inset-4 rounded-[2rem] border border-[#E8D5A3]/15 sm:-inset-5" />

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-5 shadow-2xl backdrop-blur-sm sm:rounded-3xl sm:p-8">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.22em] text-[#E8D5A3]">
                        Power Knowledge
                      </p>
                      <h2 className="mt-2 text-lg font-bold text-white sm:text-xl">
                        Learn. Understand. Improve.
                      </h2>
                    </div>

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E8D5A3]/30 bg-[#E8D5A3]/10">
                      <Newspaper className="h-5 w-5 text-[#E8D5A3]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-6 sm:gap-4">
                    {[
                      {
                        icon: Zap,
                        title: "Electrical",
                        desc: "Power systems",
                      },
                      {
                        icon: Factory,
                        title: "Industrial",
                        desc: "Plant solutions",
                      },
                      {
                        icon: Settings,
                        title: "Automation",
                        desc: "Smart control",
                      },
                      {
                        icon: ShieldCheck,
                        title: "Maintenance",
                        desc: "System reliability",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-4 transition hover:border-[#E8D5A3]/40 hover:bg-white/[0.09] sm:p-5"
                      >
                        <item.icon className="h-6 w-6 text-[#E8D5A3]" />
                        <h3 className="mt-4 text-sm font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-white/50">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E8D5A3]/20 bg-[#E8D5A3]/10 p-4">
                    <Sparkles className="h-5 w-5 shrink-0 text-[#E8D5A3]" />

                    <p className="text-xs leading-6 text-white/75">
                      Explore practical knowledge for better power and
                      electrical system decisions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FEATURED ARTICLE */}

          {visibleFeatured && (
            <section className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20 lg:px-8">
              <div className="mb-7 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="h-9 w-1 rounded-full bg-[#B88A3B]" />

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A77B35]">
                      Editor's Selection
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-[#101D32] sm:text-2xl">
                      Featured Article
                    </h2>
                  </div>
                </div>

                <span className="hidden items-center gap-2 rounded-full border border-[#E8D5A3] bg-white px-4 py-2 text-xs font-semibold text-[#A77B35] sm:inline-flex">
                  <Sparkles size={14} />
                  Recommended Read
                </span>
              </div>

              <div className="grid overflow-hidden rounded-2xl border border-[#E8E3D9] bg-white shadow-[0_15px_50px_rgba(16,29,50,0.07)] lg:grid-cols-2 lg:rounded-3xl">
                <div className="group relative min-h-[240px] overflow-hidden sm:min-h-[340px] lg:min-h-[460px]">
                  <img
                    src={featuredBlog.image}
                    alt={featuredBlog.title}
                    loading="lazy"
                    className="blog-image absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/55 via-transparent to-transparent" />

                  <div className="absolute left-5 top-5 rounded-full bg-[#E8D5A3] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#101D32] sm:left-7 sm:top-7 sm:text-xs">
                    Editor's Pick
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7">
                    <span className="rounded-full border border-white/20 bg-[#101D32]/65 px-3 py-2 text-xs font-semibold text-white backdrop-blur">
                      {featuredBlog.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-5 sm:p-9 lg:p-12">
                  <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#A77B35] sm:text-xs">
                    Featured Knowledge
                  </span>

                  <h3 className="mt-4 text-2xl font-bold leading-snug text-[#101D32] sm:text-3xl lg:text-4xl">
                    {featuredBlog.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                    {featuredBlog.excerpt}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-gray-500 sm:text-sm">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={16} className="text-[#B88A3B]" />
                      {featuredBlog.date}
                    </span>

                    <span className="flex items-center gap-2">
                      <Clock3 size={16} className="text-[#B88A3B]" />
                      {featuredBlog.readTime}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedBlog(featuredBlog);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#101D32] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#B88A3B] sm:w-fit"
                  >
                    Read Full Article
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* BLOG LIST */}

          <section
            id="blog-list"
            className="mx-auto max-w-7xl scroll-mt-28 px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
          >
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#A77B35] sm:text-xs">
                  <span className="h-px w-7 bg-[#B88A3B]" />
                  Explore & Learn
                </span>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101D32] sm:text-4xl">
                  Latest Articles
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                  Knowledge and insights for a smarter industrial future.
                </p>
              </div>

              {/* SEARCH */}

              <div className="blog-search relative w-full rounded-xl border border-[#E5DED0] bg-white transition-all duration-300 lg:max-w-sm">
                <Search
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="w-full rounded-xl bg-transparent py-4 pl-12 pr-12 text-sm text-[#101D32] outline-none placeholder:text-gray-400"
                />

                {search && (
                  <button
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#101D32]"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* CATEGORY FILTERS */}

            <div className="blog-scrollbar mt-8 flex gap-2.5 overflow-x-auto pb-3 sm:mt-10">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`blog-category shrink-0 rounded-full border px-4 py-3 text-xs font-semibold sm:px-5 sm:text-sm ${
                    activeCategory === category
                      ? "active"
                      : "border-[#E5DED0] bg-white text-gray-600"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* RESULT INFORMATION */}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-gray-500 sm:text-sm">
                Showing{" "}
                <span className="font-bold text-[#101D32]">
                  {filteredBlogs.length + (visibleFeatured ? 1 : 0)}
                </span>{" "}
                {filteredBlogs.length + (visibleFeatured ? 1 : 0) === 1
                  ? "article"
                  : "articles"}
              </p>

              {(search || activeCategory !== "All") && (
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="text-xs font-bold text-[#A77B35] transition hover:text-[#101D32]"
                >
                  Clear all filters
                </button>
              )}
            </div>

            {/* ARTICLE CARDS */}

            {filteredBlogs.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 gap-5 min-[560px]:grid-cols-2 lg:grid-cols-3 lg:gap-7">
                {filteredBlogs.map((blog) => {
                  const CategoryIcon =
                    categoryIcons[blog.category] || BookOpen;

                  return (
                    <article
                      key={blog.id}
                      className="blog-card group flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E8E3D9] bg-white shadow-[0_8px_30px_rgba(16,29,50,0.04)]"
                    >
                      {/* CARD IMAGE */}

                      <div className="relative h-52 overflow-hidden sm:h-56">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          loading="lazy"
                          className="blog-image h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#101D32]/40 to-transparent opacity-70" />

                        <span className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/95 px-3 py-2 text-[10px] font-bold text-[#101D32] shadow-sm sm:text-xs">
                          {blog.category}
                        </span>
                      </div>

                      {/* CARD CONTENT */}

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-gray-500 sm:text-xs">
                          <span className="flex items-center gap-1.5">
                            <CalendarDays
                              size={14}
                              className="text-[#B88A3B]"
                            />
                            {blog.date}
                          </span>

                          <span className="flex items-center gap-1.5">
                            <Clock3
                              size={14}
                              className="text-[#B88A3B]"
                            />
                            {blog.readTime}
                          </span>
                        </div>

                        <h3 className="mt-5 text-lg font-bold leading-snug text-[#101D32] transition-colors group-hover:text-[#A77B35] sm:text-xl">
                          {blog.title}
                        </h3>

                        <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                          {blog.excerpt}
                        </p>

                        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EEEAE2] pt-5">
                          <span className="flex min-w-0 items-center gap-2 text-[10px] font-semibold text-gray-500 sm:text-xs">
                            <CategoryIcon
                              size={15}
                              className="shrink-0 text-[#B88A3B]"
                            />
                            <span className="truncate">STPS Insights</span>
                          </span>

                          <button
                            onClick={() => {
                              setSelectedBlog(blog);
                              window.scrollTo({
                                top: 0,
                                behavior: "smooth",
                              });
                            }}
                            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-[#A77B35] transition hover:gap-2.5 sm:text-sm"
                          >
                            Read Article
                            <ChevronRight size={17} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="mt-9 rounded-2xl border border-dashed border-[#D9C49A] bg-white px-5 py-12 text-center sm:py-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F5F0]">
                  <Search size={29} className="text-[#B88A3B]" />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#101D32]">
                  No articles found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-gray-500">
                  We couldn't find articles matching your search. Try another
                  search term or choose a different category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#101D32] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#B88A3B]"
                >
                  Clear Filters
                  <X size={16} />
                </button>
              </div>
            )}
          </section>

          {/* BOTTOM CTA */}

          <section className="relative overflow-hidden bg-[#101D32] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border border-[#E8D5A3]/10 sm:h-96 sm:w-96" />

            <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-[#B88A3B]/10 blur-3xl" />

            <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#E8D5A3] sm:text-xs">
                  <span className="h-px w-7 bg-[#E8D5A3]" />
                  Susheen Techno Power Systems
                </span>

                <h2 className="mt-4 text-2xl font-bold leading-tight text-white min-[375px]:text-3xl sm:text-4xl">
                  Looking for the right electrical solution?
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                  Talk to our team about your industrial electrical, power
                  distribution and automation requirements.
                </p>
              </div>

              <button
                onClick={() =>
                  handleWhatsAppEnquiry("Electrical Products and Services")
                }
                className="group inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-7 py-4 text-sm font-bold text-[#101D32] shadow-lg transition hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:w-auto"
              >
                Get in Touch
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>
          </section>
        </>
      )}
    </main>
  );
}
