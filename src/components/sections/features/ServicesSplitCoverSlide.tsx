import StackingCards3D, { type StackItem, type Tone } from "@/components/showcase/StackingCards3D";

type Offer = {
  serif?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  linkText?: string;
  tone?: Tone;
};

type ServicesSplitCoverSlideProps = {
  items?: Offer[];
  coverImageSrc?: string;
  coverImageAlt?: string;
  caption?: string;
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Offer[] = [
  {
    serif: "Our",
    title: "STYLES",
    description: "Lash artist Hannah Okafor crafts sets from $130 to $140 with $30 removal.",
    imageSrc: "https://img.b2bpic.net/free-photo/bride-with-flower-crown_1157-813.jpg",
    imageAlt: "Bride with flower crown",
    href: "#pricing-silver-tiers",
    linkText: "View Menu",
  },
  {
    serif: "Lash",
    title: "TRAINING",
    description: "Instructor Imogen Sullivan teaches professional lash extension courses.",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-going-through-microblading-treatment_23-2149238659.jpg",
    imageAlt: "Beautiful young woman going through a microblading treatment",
    href: "#contact-form-portrait",
    linkText: "Learn More",
  },
];

const ServicesSplitCoverSlide = ({
  items = DEFAULT_ITEMS,
  coverImageSrc,
  coverImageAlt = "",
  caption,
  linkText = "Discover",
  ariaLabel,
  className,
}: ServicesSplitCoverSlideProps) => {
  const cardItems: StackItem[] = items.map((item, idx) => ({
    serif: item.serif,
    title: item.title,
    description: item.description,
    imageSrc: item.imageSrc || coverImageSrc || "https://img.b2bpic.net/free-photo/woman-enjoying-her-beauty-routine-with-golden-eye-patches_23-2150166404.jpg",
    imageAlt: item.imageAlt ?? "",
    href: item.href,
    linkText: item.linkText ?? linkText,
    tone: item.tone ?? (idx === 0 ? "tint" : idx === 1 ? "secondary" : "card"),
  }));

  if (coverImageSrc && !items.some((i) => i.imageSrc === coverImageSrc)) {
    cardItems.push({
      serif: "Pearls",
      title: "STUDIO",
      description: caption || "Bespoke lash artistry and professional training crafted to highlight your natural beauty.",
      imageSrc: coverImageSrc,
      imageAlt: coverImageAlt || "Lash studio treatment room",
      href: "#pricing-silver-tiers",
      linkText: linkText || "Explore",
      tone: "card",
    });
  }

  return (
    <StackingCards3D
      items={cardItems}
      label="Our Offerings"
      serifTitle="Our"
      heavyTitle="SERVICES"
      layout="split"
      ariaLabel={ariaLabel ?? "Services"}
      className={className}
    />
  );
};

export default ServicesSplitCoverSlide;
