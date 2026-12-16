import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShoppingBag, Check, Clock, GraduationCap, HeartHandshake } from "lucide-react";
import Media from "@/components/kit/Media";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useCart } from "@/components/cart/BookingCartContext";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ServiceCourseCard = {
  id: string;
  title: string;
  serif?: string;
  category: "service" | "course";
  price: string;
  priceValue: number;
  duration?: string;
  badge?: string;
  description: string;
  features?: string[];
  imageSrc: string;
  imageAlt?: string;
};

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
    imageSrc: "https://img.b2bpic.net/free-photo/front-view-bride-getting-ready_23-2149860787.jpg",
    imageAlt: "Clean customized lash extension set",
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
    imageSrc: "https://img.b2bpic.net/free-photo/lovely-woman-with-shimmer-eye-shadow_23-2148398542.jpg",
    imageAlt: "Full volume eyelash extension set",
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
    imageSrc: "https://img.b2bpic.net/free-photo/woman-wearing-eye-patches-high-angle_23-2149627122.jpg",
    imageAlt: "Megavolume eyelash extension treatment",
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
    imageSrc: "https://img.b2bpic.net/free-photo/woman-enjoying-her-beauty-routine-with-golden-eye-patches_23-2150166404.jpg",
    imageAlt: "Gentle lash removal treatment",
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
    imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-getting-her-eyebrows-done-by-clinician_23-2148845988.jpg",
    imageAlt: "Professional lash extension training course",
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
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-going-through-microblading-treatment_23-2149238659.jpg",
    imageAlt: "Advanced volume lash masterclass",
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
  caption = "Scroll left and right to explore our full menu of custom lash sets and professional training masterclasses. Select any item to add to your cart or check out immediately.",
  ariaLabel = "Services and Courses",
  className,
}: ServicesSplitCoverSlideProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<"all" | "service" | "course">("all");
  const { addToCart, setIsOpen } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredItems = ALL_ITEMS.filter((item) => {
    if (filter === "service") return item.category === "service";
    if (filter === "course") return item.category === "course";
    return true;
  });

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -380 : 380;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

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
        {/* Header and Scroll Navigation */}
        <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-[clamp(0.75rem,1.5vw,1rem)] text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Artisanal Menu & Academy
            </p>
            <JetexTitle heavy={heavyTitle} serif={serifTitle} />
            {caption && (
              <p className="mt-[clamp(0.75rem,1.5vw,1.25rem)] max-w-[34rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
                {caption}
              </p>
            )}
          </div>

          {/* Filter Pills & Navigation Buttons */}
          <div className="flex flex-wrap items-center gap-[clamp(0.75rem,1.5vw,1.25rem)]">
            {/* Category Filters */}
            <div className="inline-flex rounded-[var(--radius-button)] border border-border bg-card p-1">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={cn(
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium",
                  filter === "all" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                All ({ALL_ITEMS.length})
              </button>
              <button
                type="button"
                onClick={() => setFilter("service")}
                className={cn(
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium flex items-center gap-1.5",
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
                  "px-4 py-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-all rounded-[var(--radius-button)] font-medium flex items-center gap-1.5",
                  filter === "course" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Courses
              </button>
            </div>

            {/* Left & Right Arrow Navigation */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="flex size-11 items-center justify-center rounded-[var(--radius-button)] border border-border bg-card text-foreground hover:bg-primary hover:text-primary-foreground transition-colors shadow-sm"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Left & Right Cards Container */}
        <div
          ref={scrollRef}
          className="flex gap-[var(--gap)] overflow-x-auto snap-x snap-mandatory pb-6 pt-2 scrollbar-none scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {filteredItems.map((item, idx) => (
            <div key={item.id} className="w-[320px] md:w-[360px] shrink-0 snap-start">
              <ColorBlockReveal
                flow
                direction="right"
                colorClassName="bg-current"
                delay={idx * 0.08}
                className="h-full rounded-[var(--radius-card)]"
                contentClassName="kit-card flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-border/70 shadow-md group"
              >
                {/* Media Header */}
                <div className="relative h-56 w-full overflow-hidden bg-muted">
                  <Media
                    src={item.imageSrc}
                    alt={item.imageAlt || item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                  {/* Badge Overlay */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-[var(--radius-image)] bg-background/90 backdrop-blur-md px-3 py-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground border border-border/60">
                      {item.category === "course" ? "Academy Course" : "Lash Service"}
                    </span>
                    {item.badge && (
                      <span className="rounded-[var(--radius-image)] bg-primary text-primary-foreground px-3 py-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-bold shadow-sm">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  {/* Duration Tag */}
                  {item.duration && (
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-[length:var(--text-small)] text-foreground/90 bg-background/80 backdrop-blur-md px-3 py-1 rounded-[var(--radius-image)] border border-border/50">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      <span>{item.duration}</span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-[clamp(1.25rem,2vw,1.75rem)] flex-1 flex flex-col gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      {item.serif && (
                        <span className="font-serif italic text-muted-foreground text-[length:var(--text-body)] block mb-1">
                          {item.serif}
                        </span>
                      )}
                      <h3 className="font-serif text-[length:var(--text-h3)] font-normal text-card-foreground leading-tight">
                        {item.title}
                      </h3>
                    </div>
                    <span className="font-heading font-extrabold uppercase tracking-[var(--heading-tracking)] text-[length:var(--text-h3)] text-foreground shrink-0">
                      {item.price}
                    </span>
                  </div>

                  <p className="text-[length:var(--text-body)] text-muted-foreground leading-[1.5] line-clamp-3">
                    {item.description}
                  </p>

                  {/* Highlights List */}
                  {item.features && item.features.length > 0 && (
                    <ul className="space-y-2 border-t border-border/40 pt-4 flex-1">
                      {item.features.map((feature, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2 text-[length:var(--text-small)] text-foreground/80">
                          <Check className="h-3.5 w-3.5 text-accent shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Card Action Buttons */}
                  <div className="pt-2 mt-auto grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(item, false)}
                      className={cn(
                        "btn-secondary w-full text-center text-[length:var(--text-small)]",
                        addedId === item.id ? "border-emerald-600 text-emerald-600" : ""
                      )}
                    >
                      {addedId === item.id ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" />
                          Add to Cart
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAddToCart(item, true)}
                      className="btn-primary w-full text-center text-[length:var(--text-small)]"
                    >
                      Book / Checkout
                    </button>
                  </div>
                </div>
              </ColorBlockReveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
