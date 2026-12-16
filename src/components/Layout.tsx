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
                name: "Services & Courses",
                href: "#services"
              }
            ]}
            primaryButton={{
              text: "Book Instantly",
              href: "https://booking.pearlsbeautystudio.com"
            }}
            contact={[
              {
                label: "Perlamaciel0416@gmail.com",
                href: "mailto:hello@pearlsbeautystudio.com"
              },
              {
                label: "703-801-1658",
                href: "tel:+14158923410"
              },
              {
                label: "Alexandria VA 22304 ",
                href: "#services"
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
            imageSrc="https://storage.googleapis.com/webild/users/user_3NYyvU6cVpfDF5goyCXVZeQetTG/uploaded-1797458205912-qe4boi32.png"
            imageAlt="Lash training session at Pearls Beauty Studio"
            pagesTitle="Navigation"
            pages={[
              {
                label: "Home",
                href: "#hero"
              },
              {
                label: "Services & Courses",
                href: "#services"
              }
            ]}
            socialsTitle="Socials"
            socials={[
              {
                label: "Instagram",
                href: "https://www.instagram.com/pearlmaciel2"
              }
            ]}
            buttonText="Book Instantly"
            buttonHref="https://booking.pearlsbeautystudio.com"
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
