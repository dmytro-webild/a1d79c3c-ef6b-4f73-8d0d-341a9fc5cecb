import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";
import { CartProvider } from "@/components/cart/CartProvider";
import { BookingCartDrawer } from "@/components/cart/BookingCartDrawer";

export default function Layout() {
  return (
    <CartProvider>
      <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="none">
        <header data-webild-section="Header">
          <NavbarMonogramSilver
            brand="Pearls Beauty Studio"
            navItems={[
              {
                name: "About",
                href: "#about"
              },
              {
                name: "Services & Courses",
                href: "#services"
              },
              {
                name: "Pricing & Tiers",
                href: "#pricing-silver-tiers"
              },
              {
                name: "Client Stories",
                href: "#testimonial"
              },
              {
                name: "FAQ",
                href: "#faq-two-voice-accordion"
              }
            ]}
            primaryButton={{
              text: "Book / Checkout",
              href: "#services"
            }}
            contact={[
              {
                label: "hello@pearlsbeautystudio.com",
                href: "mailto:hello@pearlsbeautystudio.com"
              },
              {
                label: "+1 (415) 892-3410",
                href: "tel:+14158923410"
              },
              {
                label: "450 Sutter St, Suite 800, San Francisco, CA",
                href: "#contact-form-portrait"
              }
            ]}
          />
        </header>
        <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="none">
          <Outlet />
        </main>
        <footer data-webild-section="Footer" id="footer" data-section="footer">
          <FooterTabPanel
            titleHeavy="Pearls Beauty"
            titleSerif="Studio."
            imageSrc="https://img.b2bpic.net/free-photo/beautiful-young-woman-going-through-microblading-treatment_23-2149238675.jpg?_wi=1"
            imageAlt="Beautiful young woman going through a microblading treatment"
            pagesTitle="Navigation"
            pages={[
              {
                label: "Home",
                href: "#hero"
              },
              {
                label: "About Studio",
                href: "#about"
              },
              {
                label: "Services & Courses",
                href: "#services"
              },
              {
                label: "Pricing & Packages",
                href: "#pricing-silver-tiers"
              }
            ]}
            socialsTitle="Socials"
            socials={[
              {
                label: "Instagram",
                href: "#"
              },
              {
                label: "Facebook",
                href: "#"
              },
              {
                label: "YouTube",
                href: "#"
              },
              {
                label: "Pinterest",
                href: "#"
              }
            ]}
            buttonText="Call Studio Now"
            buttonHref="tel:+14158923410"
            legal={[
              {
                label: "Privacy Policy",
                href: "#"
              },
              {
                label: "Terms of Service",
                href: "#"
              }
            ]}
          />
        </footer>
        <BookingCartDrawer />
      </div>
    </CartProvider>
  );
}
