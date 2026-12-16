import { useState } from "react";
import { HeartHandshake, GraduationCap } from "lucide-react";
import JetexTitle from "@/components/kit/JetexTitle";
import { useCart } from "@/components/cart/BookingCartContext";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceCourseCard = SpatialCardItem;

const ALL_ITEMS: ServiceCourseCard[] = [
  {
    id: "no-hybrid-set",
    title: "No Hybrid Set",
    serif: "Clean & Precise",
    category: "service",
    price: "$130",
    priceValue: 130,
    duration: "2 Hours",
    description: "Clean customized lash styling with zero hybrid gaps. Individual lash isolation for refined, natural weightless volume.",
    features: ["Custom mapping consultation", "Zero hybrid gaps", "Premium lightweight fibers", "Nourishing lash seal"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-going-through-microblading-treatment_23-2149238675.jpg?_wi=2",
    imageAlt: "Beautiful young woman going through a microblading treatment",
  },
  {
    id: "volume-set",
    title: "Signature Volume Set",
    serif: "Full & Glamorous",
    category: "service",
    badge: "Most Chosen",
    price: "$135",
    priceValue: 135,
    duration: "2.5 Hours",
    description: "Handmade volume fans engineered for soft texture, rich volume, and extended 4-week lash retention.",
    features: ["Handmade volume fans", "Lightweight soft texture", "Tailored lengths & curls", "Extended retention formula"],
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-sexy-stylish-caucasian-young-woman-model-with-pink-natural-lips_158538-7949.jpg",
    imageAlt: "portrait of beautiful sexy stylish Caucasian young woman model with pink natural lips",
  },
  {
    id: "megavolume-set",
    title: "Megavolume Set",
    serif: "Maximum Density",
    category: "service",
    price: "$140",
    priceValue: 140,
    duration: "2.5 Hours",
    description: "Ultra-fine micro fibers crafting maximum lash density and ultimate drama without damaging natural lashes.",
    features: ["Ultra-fine light lash fans", "Maximum lash density", "Customized style design", "Retention protective seal"],
    imageSrc: "https://img.b2bpic.net/free-photo/woman-before-after-eyelashes-extensions_23-2150039807.jpg",
    imageAlt: "Woman before and after eyelashes extensions",
  },
  {
    id: "lash-removal",
    title: "Gentle Lash Removal",
    serif: "Safe Care",
    category: "service",
    price: "$30",
    priceValue: 30,
    duration: "45 Mins",
    description: "Gentle adhesive dissolver process protecting natural lashes, followed by a nourishing restorative lash conditioning treatment.",
    features: ["Safe dissolver formula", "Zero natural lash damage", "Deep lash cleansing", "Restorative lash treatment"],
    imageSrc: "https://img.b2bpic.net/free-photo/woman-with-beauty-eye-patches_23-2148752539.jpg",
    imageAlt: "Woman with beauty under-eye patches",
  },
  {
    id: "lash-certification-course",
    title: "Lash Certification Course",
    serif: "2-Day Intensive",
    category: "course",
    badge: "Academy Program",
    price: "$499",
    priceValue: 499,
    duration: "2-Day Course",
    description: "Comprehensive hands-on course taught by Imogen Sullivan. Master isolation, fan building, sanitation, and business setup. Full starter kit included.",
    features: ["Professional starter kit included", "Live model practical training", "Sanitation & safety protocols", "Official Pearls Studio Certificate"],
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-women-looking-mirror_23-2148398698.jpg",
    imageAlt: "Beautiful women looking in the mirror",
  },
  {
    id: "volume-masterclass",
    title: "Advanced Volume Masterclass",
    serif: "1-Day Masterclass",
    category: "course",
    price: "$350",
    priceValue: 350,
    duration: "1-Day Intensive",
    description: "Master rapid fan creation, retention secrets, layer mapping, and client retention strategies to elevate your lash career.",
    features: ["Speed fanning techniques", "Custom layering secrets", "Retention optimization", "Ongoing alumni mentoring"],
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-hands-holding-eyelashes_23-2149628062.jpg",
    imageAlt: "Side view hands holding eyelashes",
  },
];

type ServicesSplitCoverSlideProps = {
  heavyTitle?: string;
  serifTitle?: string;
  caption?: string;
  ariaLabel?: string;
  className?: string;
  items?: Partial<ServiceCourseCard>[];
};

export default function ServicesSplitCoverSlide({
  heavyTitle = "SERVICES &",
  serifTitle = "Courses",
  caption = "Drag or use the controls below to explore our curved 3D menu of custom lash sets and professional training masterclasses.",
  ariaLabel = "Services and Courses",
  className,
}: ServicesSplitCoverSlideProps) {
  const [filter, setFilter] = useState<"all" | "service" | "course">("all");
  const { addToCart, setIsOpen } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredItems = ALL_ITEMS.filter((item) => {
    if (filter === "service") return item.category === "service";
    if (filter === "course") return item.category === "course";
    return true;
  });

  const handleAddToCart = (item: ServiceCourseCard, openImmediately = false) => {
    addToCart({
      id: item.id,
      title: item.title,
      category: item.category,
      price: item.price,
      priceValue: item.priceValue,
      duration: item.duration,
      imageSrc: item.imageSrc,
      imageAlt: item.imageAlt,
      description: item.description,
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);

    if (openImmediately) {
      setIsOpen(true);
    }
  };

  return (
    <section
      aria-label={ariaLabel}
      className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {/* Header and Filter Navigation */}
        <div className="mb-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-[clamp(0.5rem,1vw,0.75rem)] text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Artisanal Menu & Academy
            </p>
            <JetexTitle heavy={heavyTitle} serif={serifTitle} />
            {caption && (
              <p className="mt-[clamp(0.5rem,1vw,1rem)] max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {caption}
              </p>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-[clamp(0.75rem,1.5vw,1.25rem)]">
            <div className="inline-flex rounded-[var(--radius-button)] border border-border bg-card p-1">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={cn(
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium cursor-pointer",
                  filter === "all" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                All ({ALL_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("service")}
                className={cn(
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium cursor-pointer flex items-center gap-1.5",
                  filter === "service" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <HeartHandshake className="h-3.5 w-3.5" />
                Lash Sets
              </button>
              <button
                type="button"
                onClick={() => setFilter("course")}
                className={cn(
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium cursor-pointer flex items-center gap-1.5",
                  filter === "course" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Courses
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Curved 3D Spatial Card Carousel Container */}
      <SpatialCardSlider
        key={filter}
        items={filteredItems}
        curve={28}
        prevLabel="Prev"
        nextLabel="Next"
        ariaLabel="3D Curved Services Carousel"
        onAddToCart={handleAddToCart}
        addedId={addedId}
      />
    </section>
  );
}
