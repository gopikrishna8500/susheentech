
import ProductCategoryPage from "./ProductCategoryPage";
import {
  Factory,
  Cable,
  Zap,
  ShieldCheck,
} from "lucide-react";

export default function TransformersPage() {
  return (
    <ProductCategoryPage
      eyebrow="POWER TRANSFORMATION SOLUTIONS"
      title="Transformers"
      subtitle="Dependable Solutions for Power Distribution"
      description="Explore transformer and power conditioning solutions for industrial, commercial and specialized electrical applications."
      icon={Factory}
      products={[
        {
          name: "Ultra Isolation Transformers",
          description:
            "Isolation transformer solutions for electrical isolation and suitable sensitive equipment applications.",
          image:
            "https://www.sirio.com.co/images/aislamiento/sirio-aislamiento-6.jpg",
          features: [
            "Electrical isolation",
            "Designed for compatible equipment",
            "Suitable for industrial applications",
          ],
          icon: ShieldCheck,
        },
        {
          name: "Open Type Transformers",
          description:
            "Open-type transformer solutions for compatible three-phase and single-phase electrical applications.",
          image:
            "https://www.zbbtransformer.com/uploadfile/202504/10kVSG%28B%29-30~2500KVAseriesofnon-encapsulatedwindingenvironment-friendlydry-typetransformer.webp",
          features: [
            "Delta / Star and Star / Star connections",
            "Natural air or forced air cooling",
            "Three-phase and single-phase configurations",
            "Capacity range shown in the brochure up to 1500 kVA, 3-phase",
          ],
          icon: Factory,
        },
        {
          name: "Control Transformers",
          description:
            "Control transformer solutions for suitable control circuits and electrical equipment.",
          image:
            "https://cdn.automationdirect.com/images/products/large/l_86143.jpg",
          features: [
            "Step-down and step-up configurations",
            "Designed for control applications",
            "Multiple input and output configurations",
          ],
          icon: Cable,
        },
        {
          name: "Power Conditioners",
          description:
            "Power conditioning equipment designed to support improved power quality for connected applications.",
          image:
            "https://spectrumstab.com/images/resource/power-conditioner.png",
          features: [
            "Power conditioning solution",
            "Designed for electrical equipment protection",
            "Suitable for compatible commercial and industrial applications",
          ],
          icon: Zap,
        },
      ]}
      applications={[
        "Industrial control panels",
        "Printing machinery",
        "Textile machinery",
        "Scientific equipment",
        "Oil and gas installations",
        "Large computer installations",
        "Electrical and manufacturing facilities",
      ]}
    />
  );
}
