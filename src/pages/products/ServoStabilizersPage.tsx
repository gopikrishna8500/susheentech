
import ProductCategoryPage from "./ProductCategoryPage";
import {
  Settings,
  Building2,
  Factory,
  Home,
  ShieldCheck,
  Zap,
} from "lucide-react";

export default function ServoStabilizersPage() {
  return (
    <ProductCategoryPage
      eyebrow="POWER CONDITIONING SOLUTIONS"
      title="Servo Stabilizers"
      subtitle="Reliable Voltage Regulation for Every Application"
      description="Explore servo voltage stabilizers designed to help protect electrical equipment against voltage fluctuations and support stable power supply across residential, commercial and industrial applications."
      icon={Settings}
      products={[
        {
          name: "Residential Servo Stabilizers",
          description:
            "Servo stabilizer solutions for residential electrical loads and household equipment.",
          image:
            "https://www.servokon.com/images/servo-voltage-stabilizer-single-phase-img.png",
          features: [
            "Automatic voltage correction",
            "Designed for residential applications",
            "Helps protect connected equipment",
          ],
          icon: Home,
        },
        {
          name: "Air-Cooled Servo Stabilizers",
          description:
            "Air-cooled servo stabilizer solutions for applications requiring regulated voltage supply.",
          image:
            "https://servomax.in/wp-content/uploads/2023/12/Servostabilizer_aircooled.jpg",
          features: [
            "Air-cooled design",
            "Automatic voltage regulation",
            "Suitable for commercial and industrial use",
          ],
          icon: Zap,
        },
        {
          name: "Oil-Cooled Servo Stabilizers",
          description:
            "Oil-cooled servo stabilizer solutions for suitable electrical and industrial installations.",
          image:
            "https://static1.industrybuying.com/products/electrical/stabilizers-inverters-ups-and-batteries/stabilizer/ELE.STA.631061016_1744367813745.webp",
          features: [
            "Oil-cooled construction",
            "Voltage stabilization",
            "Designed for demanding applications",
          ],
          icon: Factory,
        },
        {
          name: "Single-Phase Servo Stabilizers",
          description:
            "Single-phase voltage stabilization solutions for compatible electrical loads.",
          image:
            "https://www.servolink.in/public/assets/images/products/single-air-servo-product-image.webp",
          features: [
            "Single-phase application",
            "Automatic voltage correction",
            "Suitable for compatible equipment",
          ],
          icon: Building2,
        },
      ]}
      applications={[
        "Residential buildings",
        "Commercial establishments",
        "Industrial facilities",
        "Electrical equipment installations",
        "Manufacturing applications",
      ]}
    />
  );
}
