import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground className="text-foreground/8" />

      <LoaderMonogramDraw label="Pearls Beauty Studio" onComplete={() => {}} />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          imageSrc="https://storage.googleapis.com/webild/users/user_3NYyvU6cVpfDF5goyCXVZeQetTG/uploaded-1797442277344-cd00p7sn.png"
          imageAlt="Pearls Beauty Studio lash treatment session"
          signaturePaths={[]}
          eyebrow="Artisanal Eyelash Styling & Academy"
          title="Pearls Beauty Studio"
          serifTitle="Exquisite Lashes & Masterclasses"
          primaryButton={{
            text: "Book Instantly",
            href: "https://booking.pearlsbeautystudio.com",
          }}
          secondaryButton={{
            text: "Explore Menu & Courses",
            href: "#services",
          }}
          marquee={[
            "For others, lash extension is a routine — for us, eyelash styling is fine art",
            "Certified professional lash extension courses and masterclasses",
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          heavyTitle="SERVICES &"
          serifTitle="Courses"
          caption="Scroll left and right to explore our full menu of custom lash sets and professional training masterclasses. Select any item to add to your cart or check out immediately."
        />
      </div>
    </>
  );
}
