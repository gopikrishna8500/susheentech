
// import { useEffect, useMemo, useState } from "react";
// import {
//   SlidersHorizontal,
//   Search,
//   AlertCircle,
//   BatteryCharging,
//   Zap,
//   ShieldCheck,
//   Activity,
//   ChevronRight,
//   X,
//   Package,
//   Folder,
// } from "lucide-react";

// import { supabase, type Product } from "@/lib/supabase";
// import { useRouter } from "@/lib/router";
// import { ProductCard } from "@/components/ProductCard";
// import { Reveal } from "@/lib/useReveal";

// /* =========================================
//    PRODUCT CATALOGUE
//    Main Category → Products

//    Subcategories are used internally only.
//    They will NOT appear in the sidebar.
// ========================================= */

// type SubCategoryItem = {
//   name: string;
//   products: string[];
// };

// type MainCategoryItem = {
//   name: string;
//   dbCategories: string[];
//   products: string[];
//   subcategories: SubCategoryItem[];
// };

// const catalogue: MainCategoryItem[] = [
//   {
//     name: "Batteries",
//     dbCategories: ["Batteries"],
//     products: [],
//     subcategories: [
//       {
//         name: "Tubular Batteries",
//         products: [
//           "STPS Tubular Batteries",
//           "Tall Tubular Batteries",
//         ],
//       },
//       {
//         name: "SMF Batteries",
//         products: [],
//       },
//       {
//         name: "Lithium Batteries",
//         products: [],
//       },
//     ],
//   },

//   {
//     name: "Electric Generator",
//     dbCategories: ["Electric Generator"],
//     products: [],
//     subcategories: [
//       {
//         name: "NXEG Series",
//         products: [
//           "Electric Generator NxEG990 G4 (40kVA-200kVA) (3:3)",
//           "Electric Generator NXEG900R (6KVA)",
//           "Electric Generator NXEG990R (6KVA-40KVA)",
//         ],
//       },
//     ],
//   },

//   {
//     name: "Inverters",
//     dbCategories: ["Inverters"],
//     products: [],
//     subcategories: [
//       {
//         name: "Inbuilt Lithium Inverter",
//         products: [
//           "Inbuilt Lithium Inverter",
//         ],
//       },
//       {
//         name: "Lithium Inverter",
//         products: [
//           "NHU Plus Series",
//         ],
//       },
//     ],
//   },

//   {
//     name: "LINE INTERACTIVE",
//     dbCategories: ["LINE INTERACTIVE"],
//     products: [
//       "NX 200LI (400VA - 3000VA)",
//     ],
//     subcategories: [],
//   },

//   {
//     name: "LINE INTERACTIVE UPS",
//     dbCategories: ["Off-Line UPS", "LINE INTERACTIVE UPS"],
//     products: [],
//     subcategories: [
//       {
//         name: "Off-Line UPS",
//         products: [],
//       },
//       {
//         name: "Line Interactive UPS",
//         products: [],
//       },
//     ],
//   },

//   {
//     name: "Power Protective Device (PPD)",
//     dbCategories: [
//       "Power Protective Device (PPD)",
//       "Power Protective Device-PPD",
//     ],
//     products: [
//       "Power Protective Device-PPD",
//     ],
//     subcategories: [],
//   },

//   {
//     name: "Power Quality Solution",
//     dbCategories: ["Power Quality Solution"],
//     products: [
//       "Static Var Generator Module",
//       "Active Power Filter",
//     ],
//     subcategories: [],
//   },

//   {
//     name: "Solar Inverters",
//     dbCategories: ["Solar Inverters"],
//     products: [],
//     subcategories: [
//       {
//         name: "Hybrid",
//         products: [
//           "NX HI Solar Inverter Double Output",
//           "NX HI Solar Inverter",
//           "NXHI Solar 30kw",
//         ],
//       },
//       {
//         name: "Off-Grid",
//         products: [
//           "NXHI Off-Grid Inverter",
//           "NXHI Solar Off-Grid Inverter",
//         ],
//       },
//     ],
//   },
//   {
//     name: "Stabilizers",
//     dbCategories: ["Stabilizers"],
//     products: [],
//     subcategories: [
//       {
//         name: "General Voltage Stabilizers",
//         products: [],
//       },
//       {
//         name: "Static Voltage Stabilizers",
//         products: [
//           "DS SERIES (5kVA-40kVA)(1:1)",
//           "DS SERIES (5kVA-90kVA)(3:3)",
//           "DS SERIES (100kVA-300kVA)(3:3)",
//           "DHS SERIES (100kVA-2000kVA) (3:3)",
//         ],
//       },
//       {
//         name: "Servo Voltage Stabilizers",
//         products: [
//           "DSP Servo Stabilizer (1kVA-40kVA)(1:1)",
//           "DSP Servo Stabilizer (3kVA-3500kVA) (Air & Oil Cooled)(3:3)",
//         ],
//       },
//     ],
//   },

//   {
//     name: "Test",
//     dbCategories: ["Test"],
//     products: [],
//     subcategories: [],
//   },

//   {
//     name: "Transformer",
//     dbCategories: ["Transformer"],
//     products: [
//       "Isolation Transformer (3kva)",
//       "Isolation Transformer (up to 1500 kVA)(3Ph)",
//     ],
//     subcategories: [],
//   },

//   {
//   name: "UPS",
//   dbCategories: ["UPS"],
//   products: [],
//   subcategories: [
//     {
//       name: "ONLINE UPS",
//       products: [
//         "DOU Series (RT)LI (1kVA-3kVA)",
//         "DOU Series (1kVA-10KVA)(1:1)",
//         "DOU Series RT G4(1kVA-3kVA)",
//         "DOU Series (RT) G4 (5 kVA~10 KVA)",
//         "DOU Series G3 (1kva -3kva)",
//         "Online UPS NX900RT G4(10-20kVA )(3:1/1:1)",
//         "Online UPS 990 G5 RT(10kVA-60kVA)(3:3)",
//         "Online UPS Nx800 (10kVA-30kVA)(3:1)",
//         "Online UPS Nx890 A(10kVA-120kVA)(3:3)",
//         "Online UPS Nx890 B(80kVA-600kVA)(3:3)",
//         "Online UPS Nx900 G5(10 kVA-20 kVA)(3:1/1:1)",
//         "Online UPS Nx990 G5(10kVA-60kVA)(3:3/3:1)",
//         "Online UPS Nx990 G4(40kVA-200 kVA)(3:3)",
//         "Online UPS Nx7910-79600(10kVA-600kVA)",
//         "Online UPS Nx310 (10 kVA-120 kVA) (3:3)(3:1)",
//         "Online UPS Nx300 (3kVA-50kVA) (1:1)(3:1)",
//       ],
//     },
//     {
//       name: "ADP MACHINES",
//       products: [
//         "ADP Machines DOU Series (1kVA - 10KVA) (1:1)",
//         "ADP Machines Nx660B (50kVA - 600kVA)",
//         "ADP Machines NX660A (20 kVA - 200kVA)",
//         "ADP Machines Nx660C (400kVA - 1200kVA)",
//         "ADP Machines Nx890A (10kVA -120kVA)",
//         "ADP Machines Nx990 G5 (10 kVA - 60 kVA)(3:3)",
//         "ADP Machines Nx990 G4 (40 kVA - 200 kVA)(3:3)",
//         "ADP Machines Nx900 G5 (10 kVA - 20 kVA)(3:1/1:1)",
//       ],
//     },
//     {
//       name: "MODULAR UPS",
//       products: [
//         "Modular UPS Nx660 A(20 kVA-200kVA)",
//         "Modular UPS Nx660 B(50kVA-600kVA)",
//         "Modular UPS Nx660 C(400 kVA-1200kVA)",
//         "Modular UPS NX600 D (10KVA-200KVA)",
//       ],
//     },
//     {
//       name: "HOME UPS",
//       products: [
//         "DHU Series (2kVA-7.5kVA)",
//         "DHU Series (1kVA-1.5kVA)",
//       ],
//     },
//   ],
// },
// ];

// /* =========================================
//    HELPERS
// ========================================= */

// function normalizeName(value: string | null | undefined) {
//   return (value || "")
//     .toLowerCase()
//     .replace(/[^a-z0-9]/g, "");
// }

// function productMatchesName(product: Product, name: string) {
//   return normalizeName(product.name) === normalizeName(name);
// }

// /*
//   Collect all products belonging to a main category.

//   This checks:
//   1. The database category.
//   2. Product names listed directly in the catalogue.
//   3. Product names inside all internal subcategories.

//   Subcategory names are NOT used as sidebar filters.
// */


// function getCategoryProducts(
//   products: Product[],
//   category: MainCategoryItem
// ) {
//   const catalogueNames = [
//     ...category.products,
//     ...category.subcategories.flatMap((sub) => sub.products),
//   ];

//   const categoryNames = category.dbCategories.map(normalizeName);

//   const subcategoryNames = category.subcategories.map((sub) =>
//     normalizeName(sub.name)
//   );

//   if (category.name === "UPS") {
//     return products.filter((product) =>
//       subcategoryNames.includes(normalizeName(product.subcategory))
//     );
//   }

//   return products.filter((product) => {
//     const dbCategory = normalizeName(product.category);
//     const dbSubcategory = normalizeName(product.subcategory);

//     const categoryMatch = categoryNames.includes(dbCategory);
//     const subcategoryMatch = subcategoryNames.includes(dbSubcategory);

//     const nameMatch = catalogueNames.some((name) =>
//       productMatchesName(product, name)
//     );

//     return categoryMatch || subcategoryMatch || nameMatch;
//   });
// }

// /* =========================================
//    ANIMATED POWER SHOWCASE
// ========================================= */

// function ProductPowerVisual() {
//   return (
//     <div className="product-showcase relative mx-auto flex min-h-[350px] w-full max-w-[490px] items-center justify-center overflow-hidden rounded-[28px] border border-[#E8D5A3]/20 bg-[#101D32] p-8 shadow-2xl">
//       <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B88A3B]/15 blur-3xl" />

//       <div className="product-energy-ring absolute h-64 w-64 rounded-full border border-dashed border-[#E8D5A3]/30" />
//       <div className="product-energy-ring-reverse absolute h-48 w-48 rounded-full border border-[#E8D5A3]/20" />

//       <div className="product-power-core relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-[30px] border border-[#E8D5A3]/40 bg-[#192B46] shadow-[0_0_55px_rgba(184,138,59,0.2)]">
//         <div className="absolute inset-2 rounded-[23px] border border-white/5" />

//         <BatteryCharging className="product-charge-icon h-14 w-14 text-[#E8D5A3]" />

//         <span className="mt-2 text-[10px] font-black tracking-[0.25em] text-white/75">
//           STPS POWER
//         </span>
//       </div>

//       <div className="product-node product-node-one">
//         <Zap className="h-5 w-5 shrink-0 text-[#E8D5A3]" />
//         <span>UPS SYSTEMS</span>
//       </div>

//       <div className="product-node product-node-two">
//         <BatteryCharging className="h-5 w-5 shrink-0 text-[#E8D5A3]" />
//         <span>BATTERIES</span>
//       </div>

//       <div className="product-node product-node-three">
//         <ShieldCheck className="h-5 w-5 shrink-0 text-[#E8D5A3]" />
//         <span>STABILIZERS</span>
//       </div>

//       <div className="product-energy-pulse absolute bottom-10 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />

//       <div className="product-spark absolute left-[18%] top-[24%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

//       <div className="product-spark product-spark-two absolute bottom-[23%] right-[18%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

//       <div className="absolute bottom-5 right-6 flex items-center gap-2 text-[9px] font-bold tracking-[0.2em] text-white/45">
//         <Activity className="h-3.5 w-3.5 text-[#E8D5A3]" />
//         POWERING PERFORMANCE
//       </div>
//     </div>
//   );
// }

// /* =========================================
//    PRODUCTS PAGE
// ========================================= */

// export function ProductsPage() {
//   const { path, navigate } = useRouter();

//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

// const [selectedCategory, setSelectedCategory] = useState("All");
// const [Mobile1CategoriesOpen, setMobile1CategoriesOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [refresh, setRefresh] = useState(0);

//   /* ---------------------------------------
//      READ CATEGORY FROM URL
//   --------------------------------------- */

//   useEffect(() => {
//     const params = new URLSearchParams(path.split("?")[1] || "");
//     const urlCategory = params.get("category");

//     if (!urlCategory || urlCategory === "All") {
//       setSelectedCategory("All");
//     } else {
//       const matching = catalogue.find(
//         (item) => item.name === urlCategory
//       );

//       setSelectedCategory(matching ? urlCategory : "All");
//     }
//   }, [path]);

//   /* ---------------------------------------
//      FETCH PRODUCTS FROM SUPABASE
//   --------------------------------------- */

//   useEffect(() => {
//     let cancelled = false;

//     async function fetchProducts() {
//       setLoading(true);
//       setError("");

//       try {
//         const { data, error: fetchError } = await supabase
//           .from("products")
//           .select("*")
//           .order("display_order", { ascending: true });

//         if (cancelled) return;

//         if (fetchError) {
//           setProducts([]);
//           setError(fetchError.message);
//           return;
//         }

//         setProducts((data as Product[]) ?? []);
//       } catch (err) {
//         if (cancelled) return;

//         setProducts([]);

//         setError(
//           err instanceof Error
//             ? err.message
//             : "Unable to load products."
//         );
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }

//     fetchProducts();

//     return () => {
//       cancelled = true;
//     };
//   }, [refresh]);

//   /* ---------------------------------------
//      FILTER PRODUCTS

//      Only two filters:
//      1. Main category
//      2. Search

//      All internal catalogue groupings are
//      combined into their main category.
//   --------------------------------------- */

//   const filteredProducts = useMemo(() => {
//     let result = [...products];

//     // Main category filter
//     if (selectedCategory !== "All") {
//       const category = catalogue.find(
//         (item) => item.name === selectedCategory
//       );

//       if (category) {
//         result = getCategoryProducts(result, category);
//       }
//     }

//     // Search filter
//     if (search.trim()) {
//       const searchText = normalizeName(search);

//       result = result.filter((product) => {
//         const searchableText = normalizeName(
//           [
//             product.name,
//             product.category,
//             product.subcategory,
//             product.short_description,
//             product.long_description,
//             product.capacity,
//           ]
//             .filter(Boolean)
//             .join(" ")
//         );

//         return searchableText.includes(searchText);
//       });
//     }

//     return result;
//   }, [products, selectedCategory, search]);

//   /* ---------------------------------------
//      CATEGORY ACTIONS
//   --------------------------------------- */

//    /* ---------------------------------------
//      CATEGORY ACTIONS
//   --------------------------------------- */

//   const selectAllCategories = () => {
//     setSelectedCategory("All");
//     setSearch("");
//     setMobile1CategoriesOpen(false);
//   };

//   const selectMainCategory = (name: string) => {
//     setSelectedCategory(name);
//     setSearch("");
//     setMobile1CategoriesOpen(false);
//   };

//   const clearFilters = () => {
//     selectAllCategories();
//   };

//   const hasActiveFilters =
//     selectedCategory !== "All" || search.trim() !== "";

//   // Reusable category buttons for desktop and Mobile1
//   const categoryButtons = (
//     <>
//       <button
//         type="button"
//         onClick={selectAllCategories}
//         className={`mb-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold transition ${
//           selectedCategory === "All"
//             ? "bg-[#B88A3B] text-white"
//             : "text-[#101D32] hover:bg-[#E8D5A3]/30"
//         }`}
//       >
//         <Package className="h-4 w-4" />

//         <span className="flex-1">All Categories</span>

//         <span className="text-xs">{products.length}</span>
//       </button>

//       <div className="space-y-1">
//         {catalogue.map((main) => {
//           const isSelected = selectedCategory === main.name;
//           const listedCount = getCategoryProducts(products, main).length;

//           return (
//             <button
//               key={main.name}
//               type="button"
//               onClick={() => selectMainCategory(main.name)}
//               className={`flex w-full items-center gap-2 rounded-xl px-3 py-3 text-left text-sm font-bold transition-all duration-200 ${
//                 isSelected
//                   ? "bg-[#101D32] text-[#E8D5A3] shadow-sm"
//                   : "text-[#101D32] hover:bg-[#F7F5F0]"
//               }`}
//             >
//               <Folder
//                 className={`h-4 w-4 shrink-0 ${
//                   isSelected ? "text-[#E8D5A3]" : "text-[#B88A3B]"
//                 }`}
//               />

//               <span className="flex-1">{main.name}</span>

//               <span className="rounded-full bg-[#B88A3B]/10 px-2 py-0.5 text-[10px] font-bold text-[#B88A3B]">
//                 {loading ? "..." : listedCount}
//               </span>
//             </button>
//           );
//         })}
//       </div>
//     </>
//   );
//   /* =======================================
//      PAGE UI
//   ======================================= */

//   return (
//     <div className="min-h-screen bg-white pb-24 pt-32">
//       <div className="mx-auto max-w-7xl px-5 sm:px-6">

//         {/* HERO */}

//         <div className="grid items-center gap-12 lg:grid-cols-2">
//           <Reveal variant="up">
//             <div>
//               <span className="inline-flex items-center gap-2 rounded-full border border-[#B88A3B]/30 bg-white px-4 py-2 text-[10px] font-black tracking-[0.22em] text-[#B88A3B]">
//                 <Zap className="h-3.5 w-3.5" />
//                 ENGINEERED FOR POWER
//               </span>

//               <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-[#101D32] sm:text-5xl lg:text-6xl">
//                 Our Product
//                 <span className="mt-2 block text-[#B88A3B]">
//                   Collection.
//                 </span>
//               </h1>

//               <p className="mt-6 max-w-xl text-base leading-8 text-[#192B46]/65">
//                 Discover dependable power protection and energy
//                 solutions from Susheen Techno Power Systems.
//                 Explore our range of UPS systems, batteries,
//                 inverters and voltage stabilizers.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-3">
//                 <div className="flex items-center gap-2 rounded-xl border border-[#101D32]/10 bg-white px-4 py-3 text-xs font-bold text-[#192B46]">
//                   <ShieldCheck className="h-4 w-4 text-[#B88A3B]" />
//                   Quality Solutions
//                 </div>

//                 <div className="flex items-center gap-2 rounded-xl border border-[#101D32]/10 bg-white px-4 py-3 text-xs font-bold text-[#192B46]">
//                   <Zap className="h-4 w-4 text-[#B88A3B]" />
//                   Reliable Performance
//                 </div>
//               </div>

//               <div className="mt-9 flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#101D32] text-[#E8D5A3]">
//                   <Package className="h-5 w-5" />
//                 </div>

//                 <div>
//                   <p className="text-sm font-extrabold text-[#101D32]">
//                     Explore Our Solutions
//                   </p>

//                   <p className="text-xs text-[#192B46]/55">
//                     Find the right power product for your needs
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </Reveal>

//           <Reveal variant="scale" delay="delay-2">
//             <ProductPowerVisual />
//           </Reveal>
//         </div>

//         {/* CATALOGUE HEADING */}

//         <Reveal variant="up">
//           <div className="mb-8 mt-20">
//             <span className="text-[10px] font-black uppercase tracking-[0.22em] text-[#B88A3B]">
//               Browse Our Catalogue
//             </span>

//             <h2 className="mt-2 text-2xl font-black text-[#101D32] sm:text-3xl">
//               Find Your Power Solution
//             </h2>

//             <p className="mt-2 text-sm text-[#192B46]/60">
//               Choose a main category to view all its available products.
//             </p>
//           </div>
//         </Reveal>

//         {/* SEARCH */}

//         <div className="mb-8 rounded-2xl border border-[#101D32]/10 bg-white p-4 shadow-sm">
//           <div className="relative">
//             <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B88A3B]" />

//             <input
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search products by name, category or capacity..."
//               aria-label="Search products"
//               className="w-full rounded-xl border border-[#101D32]/15 bg-white py-3.5 pl-11 pr-11 text-sm text-[#101D32] outline-none transition focus:border-[#B88A3B] focus:ring-2 focus:ring-[#B88A3B]/10"
//             />

//             {search && (
//               <button
//                 type="button"
//                 onClick={() => setSearch("")}
//                 aria-label="Clear search"
//                 className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[#192B46]/50 hover:bg-[#E8D5A3]/30"
//               >
//                 <X className="h-4 w-4" />
//               </button>
//             )}
//           </div>
//         </div>

//         {/* SIDEBAR + PRODUCTS */}

//                {/* SIDEBAR + PRODUCTS */}

//         {/* Mobile1 CATEGORY BUTTON */}
//         <div className="mb-4 lg:hidden">
//           <button
//             type="button"
//             onClick={() => setMobile1CategoriesOpen(true)}
//             className="flex w-full items-center justify-between rounded-xl border border-[#101D32]/10 bg-white px-4 py-3.5 text-sm font-extrabold text-[#101D32] shadow-sm"
//             aria-expanded={Mobile1CategoriesOpen}
//             aria-controls="Mobile1-product-categories"
//           >
//             <span className="flex items-center gap-2">
//               <SlidersHorizontal className="h-4 w-4 text-[#B88A3B]" />
//               Categories
//             </span>

//             <span className="flex items-center gap-2 text-xs font-bold text-[#B88A3B]">
//               {selectedCategory === "All"
//                 ? "All Products"
//                 : selectedCategory}
//               <ChevronRight className="h-4 w-4" />
//             </span>
//           </button>
//         </div>

//         {/* Mobile1 SLIDE-OUT CATEGORY DRAWER */}
//         {Mobile1CategoriesOpen && (
//           <div className="fixed inset-0 z-[100] lg:hidden">
//             {/* Background overlay */}
//             <button
//               type="button"
//               aria-label="Close categories menu"
//               onClick={() => setMobile1CategoriesOpen(false)}
//               className="absolute inset-0 bg-[#101D32]/60"
//             />

//             {/* Slide-out panel */}
//             <aside
//               id="Mobile1-product-categories"
//               className="absolute left-0 top-0 flex h-full w-[min(88vw,360px)] flex-col bg-white shadow-2xl"
//             >
//               <div className="flex items-center justify-between bg-[#101D32] px-5 py-4">
//                 <div className="flex items-center gap-2 text-[#E8D5A3]">
//                   <SlidersHorizontal className="h-4 w-4" />

//                   <h3 className="text-sm font-black uppercase tracking-wider">
//                     Product Categories
//                   </h3>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={() => setMobile1CategoriesOpen(false)}
//                   aria-label="Close categories"
//                   className="rounded-lg p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
//                 >
//                   <X className="h-5 w-5" />
//                 </button>
//               </div>

//               <div className="flex-1 overflow-y-auto p-3">
//                 {categoryButtons}
//               </div>
//             </aside>
//           </div>
//         )}

//         {/* DESKTOP SIDEBAR + PRODUCT AREA */}
//         <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[290px_minmax(0,1fr)]">

//           {/* DESKTOP LEFT SIDEBAR */}
//           <aside className="hidden overflow-hidden rounded-2xl border border-[#101D32]/10 bg-white shadow-sm lg:sticky lg:top-28 lg:block">
//             <div className="bg-[#101D32] px-5 py-4">
//               <div className="flex items-center gap-2 text-[#E8D5A3]">
//                 <SlidersHorizontal className="h-4 w-4" />

//                 <h3 className="text-sm font-black uppercase tracking-wider">
//                   Product Categories
//                 </h3>
//               </div>
//             </div>

//             <div className="max-h-[75vh] overflow-y-auto p-3">
//               {categoryButtons}
//             </div>
//           </aside>



//           {/* RIGHT PRODUCT AREA */}

//           <section className="min-w-0">
//             <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#101D32]/15 pb-5 sm:flex-row sm:items-center">
//               <div>
//                 <div className="flex items-center gap-2">
//                   <Package className="h-5 w-5 text-[#B88A3B]" />

//                   <h3 className="text-lg font-extrabold text-[#101D32]">
//                     {selectedCategory === "All"
//                       ? "All Products"
//                       : selectedCategory}
//                   </h3>
//                 </div>

//                 <p className="mt-1 text-xs text-[#192B46]/55">
//                   {loading
//                     ? "Loading products..."
//                     : `${filteredProducts.length} product${filteredProducts.length !== 1 ? "s" : ""
//                     } found`}
//                 </p>
//               </div>

//               {hasActiveFilters && (
//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B88A3B] hover:text-[#101D32]"
//                 >
//                   <X className="h-3.5 w-3.5" />
//                   Clear Filters
//                 </button>
//               )}
//             </div>

//             {/* LOADING */}

//             {loading && (
//               <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//                 {Array.from({ length: 6 }).map((_, i) => (
//                   <div
//                     key={i}
//                     className="overflow-hidden rounded-2xl border border-[#101D32]/10"
//                   >
//                     <div className="h-48 animate-pulse bg-[#EAE6DD]" />

//                     <div className="space-y-3 p-5">
//                       <div className="h-4 w-3/4 animate-pulse rounded bg-[#EAE6DD]" />
//                       <div className="h-3 w-1/2 animate-pulse rounded bg-[#EAE6DD]" />
//                       <div className="h-9 animate-pulse rounded bg-[#EAE6DD]" />
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* ERROR */}

//             {!loading && error && (
//               <div className="rounded-2xl border border-red-200 p-8 text-center">
//                 <AlertCircle className="mx-auto h-10 w-10 text-red-500" />

//                 <h3 className="mt-4 text-xl font-bold text-[#101D32]">
//                   Unable to Load Products
//                 </h3>

//                 <p className="mt-3 break-words text-sm text-red-600">
//                   {error}
//                 </p>

//                 <button
//                   type="button"
//                   onClick={() => setRefresh((value) => value + 1)}
//                   className="mt-6 rounded-lg bg-[#101D32] px-7 py-3 text-sm font-bold text-[#E8D5A3]"
//                 >
//                   Try Again
//                 </button>
//               </div>
//             )}

//             {/* EMPTY */}

//             {!loading && !error && filteredProducts.length === 0 && (
//               <div className="rounded-2xl border border-[#101D32]/10 px-6 py-16 text-center">
//                 <Search className="mx-auto h-9 w-9 text-[#B88A3B]" />

//                 <h3 className="mt-5 text-xl font-extrabold text-[#101D32]">
//                   No Products Found
//                 </h3>

//                 <p className="mt-3 text-sm text-[#192B46]/60">
//                   There are no products matching this selection in your product database yet.
//                 </p>

//                 <button
//                   type="button"
//                   onClick={clearFilters}
//                   className="mt-6 rounded-lg bg-[#101D32] px-7 py-3 text-sm font-bold text-[#E8D5A3]"
//                 >
//                   View All Products
//                 </button>
//               </div>
//             )}

//             {/* PRODUCT CARDS */}

//            {/* PRODUCT CARDS */}

// {!loading && !error && filteredProducts.length > 0 && (
//   selectedCategory === "Stabilizers" || selectedCategory === "UPS" ? (
//     <div className="space-y-10">
//       {catalogue
//         .find((item) => item.name === selectedCategory)
//         ?.subcategories
//         .filter((subcategory) => subcategory.products.length > 0)
//         .map((subcategory) => {
//           const groupProducts = filteredProducts.filter(
//             (product) =>
//               normalizeName(product.subcategory) ===
//                 normalizeName(subcategory.name) ||
//               subcategory.products.some((name) =>
//                 productMatchesName(product, name)
//               )
//           );

//           if (groupProducts.length === 0) return null;

//           return (
//             <section key={subcategory.name}>
//               <div className="mb-5 border-b border-[#B88A3B]/30 pb-3">
//                 <h4 className="text-xl font-black text-[#101D32]">
//                   {subcategory.name}
//                 </h4>

//                 <p className="mt-1 text-xs text-[#192B46]/55">
//                   {groupProducts.length} product
//                   {groupProducts.length !== 1 ? "s" : ""}
//                 </p>
//               </div>

//               <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//                 {groupProducts.map((product, i) => (
//                   <Reveal
//                     key={product.id}
//                     delay={`delay-${(i % 4) + 1}`}
//                     variant="up"
//                   >
//                     <ProductCard product={product} />
//                   </Reveal>
//                 ))}
//               </div>
//             </section>
//           );
//         })}
//     </div>
//   ) : (
//     <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
//       {filteredProducts.map((product, i) => (
//         <Reveal
//           key={product.id}
//           delay={`delay-${(i % 4) + 1}`}
//           variant="up"
//         >
//           <ProductCard product={product} />
//         </Reveal>
//       ))}
//     </div>
//   )
// )}

//           </section>
//         </div>

//         {/* BOTTOM CTA */}

//         {!loading && !error && (
//           <Reveal variant="up">
//             <div className="mt-20 overflow-hidden rounded-3xl bg-[#101D32] p-8 text-center sm:p-12">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#E8D5A3]/30 bg-[#192B46]">
//                 <ShieldCheck className="h-7 w-7 text-[#E8D5A3]" />
//               </div>

//               <h2 className="mt-6 text-2xl font-black text-white sm:text-3xl">
//                 Need Help Choosing the Right Product?
//               </h2>

//               <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60">
//                 Our team can help you identify a suitable power solution
//                 based on your application and requirements.
//                 Get in touch with Susheen Techno Power Systems.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => navigate("/contact")}
//                 className="mt-8 inline-flex items-center gap-3 rounded-xl bg-[#E8D5A3] px-7 py-3.5 text-sm font-extrabold text-[#101D32] transition-all hover:-translate-y-1 hover:bg-white"
//               >
//                 Contact Our Team
//                 <ChevronRight className="h-4 w-4" />
//               </button>
//             </div>
//           </Reveal>
//         )}
//       </div>

//       {/* ANIMATION STYLES */}

//       <style>{`
//         .product-energy-ring {
//           animation: productRingRotate 18s linear infinite;
//         }

//         .product-energy-ring-reverse {
//           animation: productRingRotate 13s linear infinite reverse;
//         }

//         .product-power-core {
//           animation: productCoreFloat 4s ease-in-out infinite;
//         }

//         .product-charge-icon {
//           animation: productChargePulse 2s ease-in-out infinite;
//         }

//         .product-node {
//           position: absolute;
//           z-index: 20;
//           display: flex;
//           align-items: center;
//           gap: 9px;
//           padding: 12px 15px;
//           border: 1px solid rgba(232, 213, 163, 0.3);
//           border-radius: 14px;
//           background: rgba(25, 43, 70, 0.94);
//           color: white;
//           font-size: 9px;
//           font-weight: 800;
//           letter-spacing: 0.12em;
//           box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
//           white-space: nowrap;
//           animation: productNodeFloat 4s ease-in-out infinite;
//         }

//         .product-node-one {
//           top: 16%;
//           left: 5%;
//         }

//         .product-node-two {
//           right: 4%;
//           top: 43%;
//           animation-delay: 0.8s;
//         }

//         .product-node-three {
//           bottom: 15%;
//           left: 9%;
//           animation-delay: 1.5s;
//         }

//         .product-energy-pulse {
//           animation: productEnergyPulse 2.5s ease-in-out infinite;
//         }

//         .product-spark {
//           animation: productSpark 2s ease-in-out infinite;
//         }

//         .product-spark-two {
//           animation-delay: 1s;
//         }

//         @keyframes productRingRotate {
//           to { transform: rotate(360deg); }
//         }

//         @keyframes productCoreFloat {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-9px); }
//         }

//         @keyframes productChargePulse {
//           0%, 100% {
//             opacity: 0.65;
//             filter: drop-shadow(0 0 2px #E8D5A3);
//           }
//           50% {
//             opacity: 1;
//             filter: drop-shadow(0 0 12px #E8D5A3);
//           }
//         }

//         @keyframes productNodeFloat {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-8px); }
//         }

//         @keyframes productEnergyPulse {
//           0%, 100% {
//             opacity: 0.25;
//             transform: translateX(-50%) scaleX(0.65);
//           }
//           50% {
//             opacity: 1;
//             transform: translateX(-50%) scaleX(1);
//           }
//         }

//         @keyframes productSpark {
//           0%, 100% {
//             opacity: 0.25;
//             transform: scale(0.7);
//           }
//           50% {
//             opacity: 1;
//             transform: scale(1.5);
//           }
//         }

//         @media (max-width: 480px) {
//           .product-showcase {
//             min-height: 310px;
//           }

//           .product-energy-ring {
//             width: 210px;
//             height: 210px;
//           }

//           .product-energy-ring-reverse {
//             width: 165px;
//             height: 165px;
//           }

//           .product-node {
//             padding: 9px 10px;
//             gap: 6px;
//             font-size: 8px;
//           }

//           .product-node-one { left: 2%; }
//           .product-node-two { right: 2%; }
//           .product-node-three { left: 3%; }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .product-energy-ring,
//           .product-energy-ring-reverse,
//           .product-power-core,
//           .product-charge-icon,
//           .product-node,
//           .product-energy-pulse,
//           .product-spark {
//             animation: none !important;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }

import { useState, type ReactNode } from "react";
import type { Product } from "@/lib/supabase";
import { ProductCard } from "@/components/ProductCard";

import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Gauge,
  ShieldCheck,
  Sun,
  Zap,
} from "lucide-react";

import { useRouter } from "@/lib/router";

// =========================================
// TYPES
// =========================================

type ProductItem = {
  name: string;
  description: string;
  href: string;
  external?: boolean;
  capacities?: string[];
  icon: ReactNode;
  tag?: string;
  image?: string;
};

// =========================================
// PRODUCT IMAGE URLS
// =========================================

const PRODUCT_IMAGES = {
  numaxDOU:
    "https://5.imimg.com/data5/SELLER/Default/2023/11/361560621/LP/HT/LI/2528267/whatsapp-image-2023-11-18-at-2-26-27-pm-500x500.jpeg",

  numaxRTG4:
    "https://www.servershyderabad.in/upload/big/numax-dou-series-rt-g4-1kva-3kva-ups.webp",

  numaxDOU10:
    "https://pub-c8cd941c93a448729d74db28e92d0f8a.r2.dev/migrated-uKwJqsLN5AIlZ7_JSzXBX.png",

  numaxModular:
    "https://5.imimg.com/data5/SELLER/PDFImage/2024/1/374640765/CC/JW/SC/2528267/igbt-online-ups-1000x1000.png",

  numaxNX900:
    "https://5.imimg.com/data5/SELLER/Default/2025/1/478405315/HX/JN/UO/2528267/online-ups-manufacturers-pan-in-hyderabad-numax-1000x1000.jpg",

  numaxNX990:
    "https://5.imimg.com/data5/SELLER/PDFImage/2024/3/402458532/AH/GL/SL/2528267/numax-nx9940-40-kva-three-phase-online-ups-1000x1000.png",

  lentoZector:
    "https://lentoindia.com/storage/blogs/20KVA%20UPS%20Price%20in%20India%20Everything%20You%20Need%20to%20Know%20Before%20Buying.webp",

  lentoOnline:
    "https://lentoindia.com/storage/products/Online%20UPS.webp",

  lentoRector:
    "https://lentoindia.com/storage/products/Online%20UPS.webp",

  alfa:
    "https://d3nut88kxhmnud.cloudfront.net/2023/12/Alfa-3.75VA-TO-5VA-800x800.jpeg",

  mars:
    "https://5.imimg.com/data5/SELLER/Default/2024/7/437401275/ZZ/ZS/VO/75301453/mars-online-solar-pcu-3ph-in-1ph-out-15-240-500x500.jpg",

  star:
    "https://d3nut88kxhmnud.cloudfront.net/2020/08/STAR-Online-Solar-PCU.jpg",

  hbl:
    "https://static1.industrybuying.com/products/electrical/stabilizers-inverters-ups-and-batteries/inverter-battery/ELE.INV.520869563_1692253134366.webp",

  exide:
    "https://nice-power.com/catalog-media/products/product-exide-powersafe-plus-vrla-ups-battery.jpg",

  amaron:
    "https://prasa-pl.com/wp-content/uploads/2022/06/HWS_product.png",
};

// =========================================
// ONLINE UPS PRODUCTS
// =========================================

const onlineUPS: ProductItem[] = [
  {
    name: "DOU Series (RT)LI",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)LI%20(1kVA-3kVA)/69aa7e3645a6df5f838829ba",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU,
  },
  {
    name: "DOU Series",
    description: "1kVA – 10KVA (1:1)",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(1kVA-10KVA)(1%3A1)/67d55a54b7cc770b8b9b1116",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU10,
  },
  {
    name: "DOU Series RT G4",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20RT%20G4(1kVA-3kVA)/67e299aa5271ffb5062d4b45",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxRTG4,
  },
  {
    name: "DOU Series (RT) G4",
    description: "5kVA – 10kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20(RT)%20G4%20(5%20kVA~10%20KVA)/67e3b3c9fb768865acc2dc45",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxDOU,
  },
  {
    name: "DOU Series G3",
    description: "1kVA – 3kVA",
    href: "https://www.numaxups.co.in/products/DOU%20Series%20G3%20(1kva%20-3kva)/69b9290ce2b2e51a0a377dd3",
    external: true,
    icon: <Zap />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxRTG4,
  },
  {
    name: "Online UPS NX900RT G4",
    description: "10kVA – 20kVA (3:1 / 1:1)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20NX900RT%20G4(10-20kVA%20)(3%3A1%2F1%3A1)/67e3d00accaaa5e281341c15",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX900,
  },
  {
    name: "Online UPS 990 G5 RT",
    description: "10kVA – 60kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20990%20G5%20RT(10kVA-60kVA)(3%3A3)/67e4fce5a37d836f3cb5c5f0",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
  {
    name: "Online UPS Nx800",
    description: "10kVA – 30kVA (3:1)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx800%20(10kVA-30kVA)(3%3A1)/67d7caab074542eec10787f4",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx890 A",
    description: "10kVA – 120kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20A(10kVA-120kVA)(3%3A3)/67d7e94be01be48a01cedc94",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx890 B",
    description: "80kVA – 600kVA (3:3)",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx890%20B(80kVA-600kVA)(3%3A3)/67d7d7d59a7e9062c1bcaac6",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxModular,
  },
  {
    name: "Online UPS Nx900 G5",
    description: "10kVA – 20kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx900%20G5(10%20kVA-20%20kVA)(3%3A1%2F1%3A1)%20/67e126a3ee56d2ad7164b75a",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX900,
  },
  {
    name: "Online UPS Nx990 G5",
    description: "10kVA – 60kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20Nx990%20G5(10kVA-60kVA)(3%3A3%2F3%3A1)%20/67e136c2caca99dcb219dfca",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
  {
    name: "Online UPS Nx990 G4",
    description: "40kVA – 200kVA",
    href: "https://www.numaxups.co.in/products/Online%20UPS%20%20Nx990%20G4(40kVA-200%20kVA)(3%3A3)/67e25a7c3b3a83b8f4753b1a",
    external: true,
    icon: <Cpu />,
    tag: "Online UPS",
    image: PRODUCT_IMAGES.numaxNX990,
  },
];

// =========================================
// LENTO PRODUCTS
// =========================================

const lentoProducts: ProductItem[] = [
  {
    name: "Lento Zector Series",
    description: "Online UPS – 1kVA to 3kVA",
    href: "/products/lento-zector-1-3kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoZector,
  },
  {
    name: "Lento Rector Series",
    description: "Online UPS – 10kVA to 120kVA",
    href: "/products/lento-rector-10-120kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoRector,
  },
  {
    name: "Lento Zector Series",
    description: "Online UPS – 6kVA to 10kVA",
    href: "/products/lento-zector-6-10kva",
    icon: <Zap />,
    tag: "Lento Online UPS",
    image: PRODUCT_IMAGES.lentoOnline,
  },
];

// =========================================
// SOLAR PCU PRODUCTS
// =========================================

const solarProducts: ProductItem[] = [
  {
    name: "Alfa Online Solar PCU",
    description: "Reliable solar power conversion solution",
    href: "/products/alfa-online-solar-pcu",
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.alfa,
  },
  {
    name: "Mars Online Solar PCU",
    description: "Available in multiple capacity options",
    href: "/products/mars-online-solar-pcu",
    capacities: ["5", "8", "10", "15", "20"],
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.mars,
  },
  {
    name: "Star Online Solar PCU",
    description: "High-capacity solar power solution",
    href: "/products/star-online-solar-pcu",
    capacities: ["30", "40", "50", "60", "80", "100", "120"],
    icon: <Sun />,
    tag: "Solar PCU",
    image: PRODUCT_IMAGES.star,
  },
];

// =========================================
// BATTERY PRODUCTS
// =========================================

const batteryProducts: ProductItem[] = [
  {
    name: "HBL – VRLA 12V",
    description: "Optimuz Range – Sealed Maintenance-Free Battery",
    href: "/products/hbl-vrla-12v",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.hbl,
  },
  {
    name: "EXIDE – Powersafe Plus",
    description: "VRLA 12V – Sealed Maintenance-Free Battery",
    href: "/products/exide-powersafe-plus",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.exide,
  },
  {
    name: "AMARON QUANTA",
    description: "VRLA 12V – Industrial SMF Battery",
    href: "/products/amaron-quanta",
    icon: <BatteryCharging />,
    tag: "VRLA Battery",
    image: PRODUCT_IMAGES.amaron,
  },
];

// =========================================
// GET PRODUCT IMAGE
// =========================================

function getProductImage(product: ProductItem): string {
  return product.image || PRODUCT_IMAGES.numaxDOU;
}

// =========================================
// ANIMATED POWER SHOWCASE
// =========================================

function ProductPowerVisual() {
  return (
    <div className="product-showcase relative mx-auto flex min-h-[300px] w-full max-w-[490px] items-center justify-center overflow-hidden rounded-2xl border border-[#E8D5A3]/20 bg-[#101D32] p-4 shadow-2xl sm:min-h-[390px] sm:rounded-[28px] sm:p-8">
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B88A3B]/15 blur-3xl sm:h-64 sm:w-64" />

      <div className="product-energy-ring absolute left-1/2 top-1/2 h-52 w-52 rounded-full border border-dashed border-[#E8D5A3]/30 sm:h-64 sm:w-64" />

      <div className="product-energy-ring-reverse absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-[#E8D5A3]/20 sm:h-48 sm:w-48" />

      <div className="product-power-core relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-3xl border border-[#E8D5A3]/40 bg-[#192B46] shadow-[0_0_55px_rgba(184,138,59,0.2)] sm:h-36 sm:w-36 sm:rounded-[30px]">
        <div className="absolute inset-2 rounded-[23px] border border-white/5" />

        <BatteryCharging className="product-charge-icon h-11 w-11 text-[#E8D5A3] sm:h-14 sm:w-14" />

        <span className="mt-2 text-[9px] font-black tracking-[0.2em] text-white/75 sm:text-[10px] sm:tracking-[0.25em]">
          STPS POWER
        </span>
      </div>

      <div className="product-node product-node-one">
        <Zap className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>UPS SYSTEMS</span>
      </div>

      <div className="product-node product-node-two">
        <BatteryCharging className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>BATTERIES</span>
      </div>

      <div className="product-node product-node-three">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#E8D5A3] sm:h-5 sm:w-5" />
        <span>STABILIZERS</span>
      </div>

      <div className="product-energy-pulse absolute bottom-10 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#E8D5A3] to-transparent" />

      <div className="product-spark absolute left-[18%] top-[24%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

      <div className="product-spark product-spark-two absolute bottom-[23%] right-[18%] h-2 w-2 rounded-full bg-[#E8D5A3]" />

      <div className="absolute bottom-3 right-3 flex items-center gap-1.5 text-[8px] font-bold tracking-[0.15em] text-white/45 sm:bottom-5 sm:right-6 sm:gap-2 sm:text-[9px] sm:tracking-[0.2em]">
        <Activity className="h-3 w-3 text-[#E8D5A3] sm:h-3.5 sm:w-3.5" />
        POWERING PERFORMANCE
      </div>
    </div>
  );
}


// =========================================
// PRODUCT TILE WITH ENQUIRY AND CART
// =========================================

type ProductTileProps = {
  product: ProductItem;
  onNavigate: (url: string, external?: boolean) => void;
};

function ProductTile({ product, onNavigate }: ProductTileProps) {
  const cartProduct: Product = {
    id: `stps-${product.href}`,
    slug: product.href.startsWith("/products/")
      ? product.href.replace("/products/", "")
      : product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: product.name,
    category: product.tag || "Power Products",
    subcategory: null,
    short_description: product.description,
    long_description: product.description,
    capacity: product.capacities?.length
      ? product.capacities.map((capacity) => `${capacity} kVA`).join(", ")
      : product.description,
    capacity_options: (product.capacities || []).map(
      (capacity) => `${capacity} kVA`
    ),
    specs: [],
    image_url: getProductImage(product),
    featured: false,
    display_order: 0,
  };

  return (
    <ProductCard
      product={cartProduct}
      onViewProduct={() =>
        onNavigate(product.href, product.external)
      }
    />
  );
}


// =========================================
// SECTION HEADING
// =========================================

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  icon: ReactNode;
};

function SectionHeading({
  eyebrow,
  title,
  description,
  icon,
}: SectionHeadingProps) {
  return (
    <div className="mb-7 sm:mb-9">
      <div className="mb-3 flex items-center gap-2 text-[#B88A3B]">
        {icon}

        <span className="text-[9px] font-black uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em]">
          {eyebrow}
        </span>
      </div>

      <h2 className="text-2xl font-black tracking-tight text-[#101D32] sm:text-3xl md:text-4xl">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:text-sm">
        {description}
      </p>
    </div>
  );
}

// =========================================
// PRODUCTS PAGE
// =========================================

export function ProductsPage() {
  const { navigate } = useRouter();

  const [activeCategory, setActiveCategory] = useState("All");

  const go = (url: string, external = false) => {
    if (external || url.startsWith("http")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    navigate(url);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // PRODUCT CATEGORY FILTERS

  const categories = [
    "All",
    "Online UPS",
    "Lento",
    "Solar PCU",
    "Batteries",
  ];

  const showUPS =
    activeCategory === "All" ||
    activeCategory === "Online UPS";

  const showLento =
    activeCategory === "All" ||
    activeCategory === "Lento";

  const showSolar =
    activeCategory === "All" ||
    activeCategory === "Solar PCU";

  const showBatteries =
    activeCategory === "All" ||
    activeCategory === "Batteries";

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#F7F5F0] pb-14 pt-24 sm:pb-20 sm:pt-28">
      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-12 lg:py-20">
        <div className="grid min-w-0 items-center gap-9 sm:gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#B88A3B]/30 bg-white px-3 py-2 text-[9px] font-black tracking-[0.16em] text-[#B88A3B] shadow-sm sm:px-4 sm:text-[10px] sm:tracking-[0.22em]">
              <Zap className="h-3.5 w-3.5 shrink-0" />
              HOUSE OF POWER DEVICES
            </span>

            <h1 className="mt-5 text-3xl font-black leading-[1.12] tracking-tight text-[#101D32] min-[375px]:text-4xl sm:mt-7 sm:text-5xl lg:text-6xl">
              We Are Dealing With

              <span className="mt-2 block text-[#B88A3B]">
                Complete Power Solutions
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-[#192B46]/65 sm:mt-6 sm:text-base sm:leading-8">
              Explore our complete range of power protection and
              energy solutions. From advanced online UPS systems
              and Lento UPS products to solar PCUs and dependable
              industrial batteries, we help keep your operations powered.
            </p>

            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row sm:mt-8">
              <button
                type="button"
                onClick={() =>
                  document.getElementById("product-categories")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#101D32] px-5 py-3.5 text-sm font-extrabold text-[#E8D5A3] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88A3B] min-[420px]:w-auto sm:px-6 sm:py-4"
              >
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => go("/contact")}
                className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#101D32]/15 bg-white px-5 py-3.5 text-sm font-extrabold text-[#101D32] transition-all duration-300 hover:border-[#B88A3B] hover:text-[#B88A3B] min-[420px]:w-auto sm:px-6 sm:py-4"
              >
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:mt-10 sm:grid-cols-3 sm:gap-4">
              <div className="flex min-w-0 items-center gap-2">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Quality Products
                </span>
              </div>

              <div className="flex min-w-0 items-center gap-2">
                <Zap className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Reliable Power
                </span>
              </div>

              <div className="col-span-2 flex min-w-0 items-center gap-2 sm:col-span-1">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B88A3B]" />
                <span className="text-[11px] font-bold text-[#192B46] sm:text-xs">
                  Expert Support
                </span>
              </div>
            </div>
          </div>

          <div className="w-full min-w-0">
            <ProductPowerVisual />
          </div>
        </div>
      </section>

      {/* =====================================
          PRODUCT CATEGORY FILTER
      ===================================== */}

      <section
        id="product-categories"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-8 sm:scroll-mt-28 sm:px-6 sm:py-10"
      >
        <div className="mb-8 text-center sm:mb-10">
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#B88A3B] sm:text-[10px] sm:tracking-[0.22em]">
            Our Product Range
          </span>

          <h2 className="mt-3 text-2xl font-black text-[#101D32] min-[375px]:text-3xl sm:text-4xl">
            Explore Our Products
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:mt-4 sm:text-sm">
            Discover the right power solution for your home,
            business or industrial requirements.
          </p>
        </div>

        {/* CATEGORY BUTTONS */}

        <div className="mb-10 flex flex-wrap justify-center gap-2 sm:mb-14 sm:gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`min-h-10 rounded-xl px-3.5 py-2.5 text-[11px] font-extrabold transition-all duration-300 sm:px-5 sm:py-3 sm:text-xs ${
                activeCategory === category
                  ? "bg-[#101D32] text-[#E8D5A3] shadow-lg"
                  : "border border-[#101D32]/10 bg-white text-[#192B46] hover:border-[#B88A3B] hover:text-[#B88A3B]"
              }`}
            >
              {category === "All" ? "All Products" : category}
            </button>
          ))}
        </div>

        {/* ONLINE UPS SECTION */}

        {showUPS && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Power Protection"
              title="Online UPS Systems"
              description="Explore our range of online UPS systems for dependable power backup and protection across different applications and capacity requirements."
              icon={<Zap className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {onlineUPS.map((product) => (
                <ProductTile
                  key={product.href}
                  product={product}
                  onNavigate={go}
                />
              ))}
            </div>
          </section>
        )}

        {/* LENTO ONLINE UPS SECTION */}

        {showLento && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Lento Power Solutions"
              title="Lento Online UPS Systems"
              description="Explore Lento Zector and Rector series online UPS systems for reliable power backup and protection across different capacity requirements."
              icon={<Zap className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {lentoProducts.map((product) => (
                <ProductTile
                  key={product.href}
                  product={product}
                  onNavigate={go}
                />
              ))}
            </div>
          </section>
        )}

        {/* SOLAR PCU SECTION */}

        {showSolar && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Renewable Energy"
              title="UTL Online Solar PCU"
              description="Explore solar power conditioning solutions designed to support efficient energy conversion and reliable backup."
              icon={<Sun className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {solarProducts.map((product) => (
                <ProductTile
                  key={product.href}
                  product={product}
                  onNavigate={go}
                />
              ))}
            </div>
          </section>
        )}

        {/* BATTERY SECTION */}

        {showBatteries && (
          <section className="mb-14 sm:mb-20">
            <SectionHeading
              eyebrow="Energy Storage"
              title="Industrial VRLA Batteries"
              description="Discover dependable sealed maintenance-free battery solutions for UPS systems and other power backup applications."
              icon={<BatteryCharging className="h-4 w-4" />}
            />

            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {batteryProducts.map((product) => (
                <ProductTile
                  key={product.href}
                  product={product}
                  onNavigate={go}
                />
              ))}
            </div>
          </section>
        )}
      </section>

      {/* WHY CHOOSE US */}

      {activeCategory === "All" && (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
          <div className="overflow-hidden rounded-2xl bg-[#101D32] p-5 shadow-xl sm:rounded-[28px] sm:p-8 md:p-12">
            <div className="grid min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-2">
              <div className="min-w-0">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#B88A3B] sm:text-[10px] sm:tracking-[0.22em]">
                  Why Choose Us
                </span>

                <h2 className="mt-4 text-2xl font-black leading-tight text-white min-[375px]:text-3xl sm:text-4xl">
                  Your Trusted Partner for

                  <span className="block text-[#E8D5A3]">
                    Power Solutions
                  </span>
                </h2>

                <p className="mt-4 text-xs leading-7 text-white/60 sm:mt-5 sm:text-sm sm:leading-8">
                  Susheen Techno Power Systems provides power
                  protection and energy solutions for a wide range
                  of applications. We focus on dependable products,
                  suitable solutions and customer support.
                </p>

                <button
                  type="button"
                  onClick={() => go("/about")}
                  className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#E8D5A3] px-5 py-3.5 text-sm font-extrabold text-[#101D32] transition-all duration-300 hover:-translate-y-1 hover:bg-white min-[420px]:w-auto sm:mt-8 sm:px-6 sm:py-4"
                >
                  About Our Company
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <Zap className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Power Protection
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Solutions for reliable power continuity.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <BatteryCharging className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Battery Solutions
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Dependable energy storage options.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <Gauge className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Performance
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Products for different power requirements.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 sm:rounded-2xl sm:p-6">
                  <ShieldCheck className="h-7 w-7 text-[#E8D5A3] sm:h-8 sm:w-8" />
                  <h3 className="mt-4 text-xs font-extrabold text-white sm:mt-5 sm:text-sm">
                    Customer Support
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-white/50 sm:text-xs sm:leading-6">
                    Assistance in choosing suitable solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* BOTTOM ENQUIRY CTA */}

      <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-4">
        <div className="rounded-2xl border border-[#B88A3B]/20 bg-white px-5 py-9 text-center shadow-sm sm:rounded-[28px] sm:px-12 sm:py-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#101D32] text-[#E8D5A3] sm:h-14 sm:w-14">
            <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7" />
          </div>

          <h2 className="mt-5 text-xl font-black leading-tight text-[#101D32] min-[375px]:text-2xl sm:mt-6 sm:text-3xl">
            Looking for the Right Power Solution?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-7 text-[#192B46]/60 sm:mt-4 sm:text-sm">
            Tell us about your requirements. Our team can help
            you find a suitable UPS, solar PCU or battery solution.
          </p>

          <button
            type="button"
            onClick={() => go("/contact")}
            className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-[#101D32] px-6 py-3.5 text-sm font-extrabold text-[#E8D5A3] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B88A3B] min-[420px]:w-auto sm:mt-8 sm:px-7 sm:py-4"
          >
            Send An Enquiry
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* ANIMATION STYLES */}

      <style>{`
        .product-energy-ring {
          animation: productRingRotate 18s linear infinite;
          transform-origin: center;
        }

        .product-energy-ring-reverse {
          animation: productRingRotateReverse 13s linear infinite;
          transform-origin: center;
        }

        .product-power-core {
          animation: productCoreFloat 4s ease-in-out infinite;
        }

        .product-charge-icon {
          animation: productChargePulse 2s ease-in-out infinite;
        }

        .product-node {
          position: absolute;
          z-index: 20;
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 9px 10px;
          border: 1px solid rgba(232, 213, 163, 0.3);
          border-radius: 12px;
          background: rgba(25, 43, 70, 0.94);
          color: white;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.1em;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.2);
          white-space: nowrap;
          animation: productNodeFloat 4s ease-in-out infinite;
        }

        .product-node-one {
          top: 16%;
          left: 3%;
        }

        .product-node-two {
          right: 3%;
          top: 43%;
          animation-delay: 0.8s;
        }

        .product-node-three {
          bottom: 15%;
          left: 5%;
          animation-delay: 1.5s;
        }

        .product-energy-pulse {
          animation: productEnergyPulse 2.5s ease-in-out infinite;
        }

        .product-spark {
          animation: productSpark 2s ease-in-out infinite;
        }

        .product-spark-two {
          animation-delay: 1s;
        }

        @keyframes productRingRotate {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes productRingRotateReverse {
          from {
            transform: translate(-50%, -50%) rotate(0deg);
          }
          to {
            transform: translate(-50%, -50%) rotate(-360deg);
          }
        }

        @keyframes productCoreFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        @keyframes productChargePulse {
          0%, 100% {
            opacity: 0.8;
            filter: drop-shadow(0 0 2px rgba(232, 213, 163, 0.2));
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 12px rgba(232, 213, 163, 0.9));
          }
        }

        @keyframes productNodeFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-7px);
          }
        }

        @keyframes productEnergyPulse {
          0%, 100% {
            opacity: 0.2;
            transform: translateX(-50%) scaleX(0.7);
          }
          50% {
            opacity: 0.9;
            transform: translateX(-50%) scaleX(1);
          }
        }

        @keyframes productSpark {
          0%, 100% {
            opacity: 0.3;
            transform: scale(0.7);
            box-shadow: 0 0 0 rgba(232, 213, 163, 0);
          }
          50% {
            opacity: 1;
            transform: scale(1.4);
            box-shadow: 0 0 15px rgba(232, 213, 163, 0.9);
          }
        }

        @media (min-width: 481px) {
          .product-node {
            gap: 9px;
            padding: 12px 15px;
            font-size: 9px;
            letter-spacing: 0.12em;
          }

          .product-node-one {
            left: 5%;
          }

          .product-node-two {
            right: 4%;
          }

          .product-node-three {
            left: 9%;
          }
        }

        @media (max-width: 360px) {
          .product-node {
            gap: 5px;
            padding: 7px 8px;
            font-size: 7px;
          }

          .product-node svg {
            width: 13px;
            height: 13px;
          }

          .product-showcase {
            min-height: 280px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .product-energy-ring,
          .product-energy-ring-reverse,
          .product-power-core,
          .product-charge-icon,
          .product-node,
          .product-energy-pulse,
          .product-spark {
            animation: none !important;
          }
        }
      `}</style>
    </main>
  );
}