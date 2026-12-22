
import { useEffect, useState } from "react";

import { RouterProvider, useRouter } from "@/lib/router";
import { CartProvider } from "@/lib/cart";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer, CheckoutPage } from "@/components/CartDrawer";
import { FloatingContact } from "@/components/FloatingContact";

import { HomePage } from "@/pages/Home";
import { ProductsPage } from "@/pages/Products";
import { ProductDetailPage } from "@/pages/ProductDetail";
import { AboutPage } from "@/pages/About";
import { ServicesPage } from "@/pages/Services";
import { ContactPage } from "@/pages/Contact";
import { BlogsPage } from "@/pages/BlogsPage";

import HBLVRLA12VPage from "@/pages/products/HBLVRLA12VPage";
import AmaronQuantaPage from "@/pages/products/AmaronQuantaPage";
import ExidePowersafePlusPage from "@/pages/products/ExidePowersafePlusPage";

import AlfaOnlineSolarPCUPage from "@/pages/products/AlfaOnlineSolarPCUPage";
import MarsOnlineSolarPCUPage from "@/pages/products/MarsOnlineSolarPCUPage";
import StarOnlineSolarPCUPage from "@/pages/products/StarOnlineSolarPCUPage";

import LentoZector1To3KVA from "@/pages/products/LentoZector1To3KVA";
import LentoRector10To120KVA from "@/pages/products/LentoRector10To120KVA";
import LentoZector6To10KVA from "@/pages/products/LentoZector6To10KVA";


import SolarModulesPage from "./pages/products/SolarModulesPage";
import SolarInvertersPage from "./pages/products/SolarInvertersPage";
import SolarCalculatorPage from "./pages/products/SolarCalculatorPage";

import ServoStabilizersPage from "@/pages/products/ServoStabilizersPage";
import TransformersPage from "@/pages/products/TransformersPage";


function Routes() {
  const { path } = useRouter();
  const clean = path.split("?")[0];

  // HOME
  if (clean === "/") {
    return <HomePage />;
  }

  // PRODUCTS MAIN PAGE
  if (clean === "/products") {
    return <ProductsPage />;
  }

  // DEDICATED BATTERY PAGES
  if (clean === "/products/hbl-vrla-12v") {
    return <HBLVRLA12VPage />;
  }
  

  if (clean === "/products/amaron-quanta") {
    return <AmaronQuantaPage />;
  }

  if (clean === "/products/exide-powersafe-plus") {
    return <ExidePowersafePlusPage />;
  }
if (clean === "/products/alfa-online-solar-pcu") {
  return <AlfaOnlineSolarPCUPage />;
}
if (clean === "/products/mars-online-solar-pcu") {
  return <MarsOnlineSolarPCUPage />;
}

if (clean === "/products/star-online-solar-pcu") {
  return <StarOnlineSolarPCUPage />;
}
if (clean === "/products/lento-zector-1-3kva") {
  return <LentoZector1To3KVA />;
}
if (clean === "/products/lento-rector-10-120kva") {
  return <LentoRector10To120KVA />;
}
if (clean === "/products/lento-zector-6-10kva") {
  return <LentoZector6To10KVA />;
}
  // NEW SOLAR PAGES
  if (clean === "/products/solar-modules") {
    return <SolarModulesPage />;
  }

  if (clean === "/products/solar-inverters") {
    return <SolarInvertersPage />;
  }

  if (clean === "/solar-calculator") {
    return <SolarCalculatorPage />;
  }

  if (clean === "/products/servo-stabilizers") {
  return <ServoStabilizersPage />;
}

if (clean === "/products/transformers") {
  return <TransformersPage />;
}

  // GENERAL PRODUCT DETAILS
  if (clean.startsWith("/products/")) {
    return <ProductDetailPage slug={clean.split("/")[2]} />;
  }

  // ABOUT
  if (clean === "/about") {
    return <AboutPage />;
  }

  // SERVICES
  if (clean === "/services") {
    return <ServicesPage />;
  }

  // BLOGS
  if (clean === "/blogs") {
    return <BlogsPage />;
  }

  // CONTACT
  if (clean === "/contact") {
    return <ContactPage />;
  }

  // CHECKOUT
  if (clean === "/checkout") {
    return <CheckoutPage />;
  }

  // PAGE NOT FOUND
  return (
    <div className="pt-32 pb-20 min-h-screen text-center bg-white">
      <h1 className="text-3xl font-bold text-[#101D32]">
        Page not found
      </h1>

      <a
        href="/"
        className="text-[#B88A3B] font-semibold mt-4 inline-block"
      >
        Go home
      </a>
    </div>
  );
}

function PageWrapper({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  const [transitionKey, setTransitionKey] = useState(0);

  useEffect(() => {
    setTransitionKey((key) => key + 1);
  }, [path]);

  return (
    <div
      key={transitionKey}
      style={{
        animation: "slideInUp 0.5s cubic-bezier(0.16,1,0.3,1) both",
      }}
    >
      {children}
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <div className="min-h-screen bg-white text-[#101D32] font-sans antialiased">

          <Navbar />

          <PageWrapper>
            <Routes />
          </PageWrapper>

          <Footer />

          <FloatingContact />

          <CartDrawer />

        </div>
      </CartProvider>
    </RouterProvider>
  );
}
