import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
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
            text: "Book Session",
            href: "#contact",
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

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Lash Menu &"
          serifTitle="Course Pricing"
          description="Transparent studio pricing for individual lash services and comprehensive academy certification programs."
          items={[
            {
              name: "Hybrid Set",
              price: "$130",
              period: "per full set · 2 Hours",
              description: "Clean customized lash styling combining classic and volume extensions for effortless textured fullness.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NYyvU6cVpfDF5goyCXVZeQetTG/uploaded-1797448733587-2aus0khb.png?_wi=2",
              imageAlt: "Hybrid lash set styling",
              features: [
                "Custom eye mapping consultation",
                "Seamless hybrid fan blending",
                "Premium lightweight fibers",
                "Nourishing lash sealant treatment",
              ],
              cta: {
                text: "Select Service",
                href: "#services",
              },
            },
            {
              name: "Volume Set",
              price: "$135",
              period: "per full set · 2.5 Hours",
              description: "Full, glamorous volume fans crafted for soft texture and long retention.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NYyvU6cVpfDF5goyCXVZeQetTG/uploaded-1797449160615-50uqd8ac.png?_wi=3",
              imageAlt: "Volume Set lash styling",
              features: [
                "Handmade soft volume fans",
                "Tailored lengths and curls",
                "Rich texture and volume",
                "Extended 4-week retention formula",
              ],
              featured: true,
              badge: "Most chosen",
              cta: {
                text: "Select Service",
                href: "#services",
              },
            },
            {
              name: "Megavolume Set",
              price: "$140",
              period: "per full set · 2.5 Hours",
              description: "Maximum density lash set engineered for ultimate volume and dark lash line drama.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NYyvU6cVpfDF5goyCXVZeQetTG/uploaded-1797451874358-mz408p7c.png?_wi=2",
              imageAlt: "Megavolume Set lash styling",
              features: [
                "Ultra-fine lightweight micro-fans",
                "Maximum density dark lash line",
                "Bespoke style design",
                "Retention protective seal",
              ],
              cta: {
                text: "Select Service",
                href: "#services",
              },
            },
            {
              name: "Lash Certification Course",
              price: "$1,200.00",
              period: "2-Day Intensive Academy Program",
              description: "Comprehensive certification course with instructor Imogen Sullivan. Starter kit included.",
              imageSrc: "https://images.pexels.com/photos/35013077/pexels-photo-35013077.jpeg?auto=compress&cs=tinysrgb&h=650&w=940&id=35013077",
              imageAlt: "Front view of female friends using mascara",
              features: [
                "Professional starter kit included",
                "Live model practical training",
                "Sanitation & safety protocols",
                "Official Studio Certification",
              ],
              badge: "Academy Certification",
              cta: {
                text: "Checkout Course",
                href: "#services",
              },
            },
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="PB"
          label="Our Philosophy"
          text="At Pearls Beauty Studio, we believe beauty lies in the finer details. Effortless lashes, timeless elegance, and a touch of luxury."
          serifWords={["details", "elegance", "luxury"]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Studio & Academy"
          titleSerif="Answers"
          description="Find clear answers regarding our lash extension sets, booking cart, course enrollment, and lash care."
          linkText="Call Studio Direct"
          items={[
            {
              title: "How do I add services or courses to my cart and check out?",
              description: "Simply browse our scrollable card menu in the Services section and click 'Add to Cart' or 'Book / Checkout'. Your cart will keep track of all selected lash sets and training courses, allowing you to proceed directly to checkout.",
            },
            {
              title: "How long do your lash extension sets last?",
              description: "With our proper aftercare routine and premium retention sealant, our lash sets maintain full volume for 3 to 4 weeks before requiring a fill.",
            },
            {
              title: "What is included in the Lash Certification Course?",
              description: "The 2-day course includes a professional lash kit, live model hands-on practical training, sanitation certification, and ongoing mentorship.",
            },
            {
              title: "Can I book a Gentle Lash Removal before getting a new set?",
              description: "Yes! You can add Gentle Lash Removal ($30) along with your desired lash set to your booking cart to reserve both during the same session.",
            },
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Reserve Your"
          serifTitle="Session or Course"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true,
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true,
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              required: false,
            },
            {
              name: "interest",
              label: "Selected Services / Courses",
              type: "text",
              required: false,
            },
            {
              name: "message",
              label: "Special Requests or Date Preferences",
              type: "textarea",
              required: true,
            },
          ]}
          submitText="Send Booking Request"
          successText="Thank you. Your selection has been received! We will contact you shortly to confirm your booking."
          sendingText="Processing booking request..."
          errorText="Unable to send request online. Please call our studio directly."
        />
      </div>
    </>
  );
}
