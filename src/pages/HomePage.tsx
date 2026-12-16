import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="Pearls Beauty Studio"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Artisanal Lash & Beauty Studio"
          title="Pearls Beauty Studio"
          serifTitle="Exquisite Lashes & Training"
          secondaryButton={{
            text: "View Services",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/lovely-woman-with-shimmer-eye-shadow_23-2148398542.jpg"
          imageAlt="empty lash studio treatment room"
          marquee={[
            "For others, lashes are a routine",
            "For us, eyelash styling is art"
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="PB"
          label="Our Philosophy"
          text="We craft bespoke lash artistry that highlights your natural beauty with precision."
          serifWords={[
            "bespoke",
            "artistry"
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "Our",
              title: "STYLES",
              description: "Lash artist Hannah Okafor crafts sets from $130 to $140 with $30 removal.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-bride-getting-ready_23-2149860787.jpg",
              imageAlt: "Front view bride getting ready",
              href: "#pricing-silver-tiers",
              linkText: "View Menu"
            },
            {
              serif: "Lash",
              title: "TRAINING",
              description: "Instructor Imogen Sullivan teaches professional lash extension courses.",
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-woman-getting-her-eyebrows-done-by-clinician_23-2148845988.jpg",
              imageAlt: "Side view of woman getting her eyebrows done by clinician",
              href: "#contact-form-portrait",
              linkText: "Learn More"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/woman-wearing-eye-patches-high-angle_23-2149627122.jpg"
          coverImageAlt="Woman wearing eye patches high angle"
          caption="Pearls Studio, 2026"
          linkText="Explore"
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Lash"
          serifTitle="Pricing & Sets"
          items={[
            {
              name: "No Hybrid Set",
              price: "$130",
              period: "per full set",
              description: "Clean customized lash styling with zero hybrid gaps.",
              features: [
                "Custom mapping consultation",
                "Individual lash isolation",
                "Premium lightweight fibers",
                "Aftercare guidance"
              ],
              cta: {
                text: "Call to book",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Volume Set",
              price: "$135",
              period: "per full set",
              description: "Full, glamorous volume fans for high-impact beauty.",
              features: [
                "Handmade volume fans",
                "Lightweight soft texture",
                "Tailored lengths and curls",
                "Long-lasting retention"
              ],
              featured: true,
              badge: "Most chosen",
              cta: {
                text: "Call to book",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Megavolume Set",
              price: "$140",
              period: "per full set",
              description: "Maximum density lash set for ultimate fullness.",
              features: [
                "Ultra-fine light lash fans",
                "Maximum lash density",
                "Customized style design",
                "Retention seal application"
              ],
              cta: {
                text: "Call to book",
                href: "#contact-form-portrait"
              }
            },
            {
              name: "Lash Removal",
              price: "$30",
              period: "per session",
              description: "Gentle and safe removal protecting natural lashes.",
              features: [
                "Safe adhesive dissolver",
                "Zero natural lash damage",
                "Deep lash cleansing",
                "Nourishing lash treatment"
              ],
              cta: {
                text: "Call to book",
                href: "#contact-form-portrait"
              }
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="Pearls Beauty Studio"
          heavyTitle="Client"
          serifTitle="Love & Reviews"
          items={[
            {
              quote: "The Volume lashes were weightless and gorgeous. Calling to book was quick and effortless.",
              name: "Kevin Carter",
              role: "Volume Lash Client",
              imageSrc: "https://img.b2bpic.net/free-photo/thai-asian-model-studio-with-silver-rain-disco-background-party-makeup-head-shoulders_633478-1557.jpg"
            },
            {
              quote: "I took the lash training course here and learned practical technique. Highly recommended!",
              name: "Imogen Sullivan",
              role: "Academy Graduate",
              imageSrc: "https://img.b2bpic.net/free-photo/adorable-young-lady-feeling-satisfied-happy_1163-3812.jpg"
            },
            {
              quote: "My Megavolume lashes look phenomenal. The calm studio atmosphere makes every visit relaxing.",
              name: "Connor Barnes",
              role: "Regular Lash Client",
              imageSrc: "https://img.b2bpic.net/free-photo/mixed-race-women-have-truthful-friendship-pose-making-selfie-modern-cafe-multiethnic-young-females-use-cell-phone-make-photo_273609-2691.jpg"
            },
            {
              quote: "Gentle lash removal with zero damage to my natural lashes. Professional and caring service.",
              name: "Olivia Walsh",
              role: "Lash Removal Client",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-woman-holding-cup_23-2149005452.jpg"
            },
            {
              quote: "The No Hybrid set looks incredibly clean and natural. I get compliments everywhere I go!",
              name: "Callum Murphy",
              role: "Lash Styling Client",
              imageSrc: "https://img.b2bpic.net/free-photo/brunette-woman-standing-smiling_23-2147750871.jpg"
            },
            {
              quote: "Detailed course modules and practical guidance gave me full confidence to start my career.",
              name: "Hannah Okafor",
              role: "Course Alumni",
              imageSrc: "https://img.b2bpic.net/free-photo/coronavirus-vaccination-campaign-concept-happy-healthy-girl-showing-shoulder-with-patch-after-getting-vaccine-from-covid-yellow-background_1258-300964.jpg"
            },
            {
              quote: "The studio environment is warm and welcoming. My lashes stay full for weeks after my appointment.",
              name: "Chloe Dawson",
              role: "Megavolume Client",
              imageSrc: "https://img.b2bpic.net/free-photo/crop-shot-shirtless-female_1301-2167.jpg"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Studio & Lash"
          titleSerif="Answers"
          description="Find clear answers about our professional eyelash styling, course enrollment, and lash care."
          linkText="Call Our Studio"
          items={[
            {
              title: "How long do your lash extensions usually last?",
              description: "With proper care, our eyelash extensions typically maintain full volume for three to four weeks before needing a refill."
            },
            {
              title: "How do I reserve a place in training?",
              description: "Please call Pearls Beauty Studio directly by phone to secure your seat in our upcoming professional lash training course."
            },
            {
              title: "Are your adhesive products safe for sensitive skin?",
              description: "We use professional-grade, gentle lash adhesives and premium materials suitable for sensitive eyes and skin types."
            },
            {
              title: "How do I schedule an appointment or Removal?",
              description: "Call our studio directly to book any service, including lash Removal for $30 or full lash set styling."
            }
          ]}
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Start Your"
          serifTitle="Lash Journey"
          fields={[
            {
              name: "name",
              label: "Full Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email Address",
              type: "email",
              required: true
            },
            {
              name: "phone",
              label: "Phone Number",
              type: "tel",
              required: false
            },
            {
              name: "interest",
              label: "Service or Course",
              type: "text",
              required: false
            },
            {
              name: "message",
              label: "Your Message",
              type: "textarea",
              required: true
            }
          ]}
          submitText="Send Message"
          successText="Thank you. We will get back to you shortly."
          sendingText="Sending message..."
          errorText="Unable to send. Please call us directly."
        />
      </div>
    </>
  );
}
