import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, X, Plus, Minus, Trash2, CheckCircle2, PhoneCall, Calendar } from "lucide-react";
import { useCart } from "./BookingCartContext";
import Media from "@/components/kit/Media";

export function BookingCartDrawer() {
  const { items, isOpen, setIsOpen, removeFromCart, updateQuantity, clearCart, totalCount, subtotal } = useCart();
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "confirmation">("cart");

  const handleCheckout = () => {
    setCheckoutStep("confirmation");
  };

  const handleFinishBooking = () => {
    clearCart();
    setCheckoutStep("cart");
    setIsOpen(false);
    const contactElement = document.getElementById("contact-form-portrait");
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Open Booking Cart with ${totalCount} items`}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[var(--radius-button)] border border-border bg-card px-5 py-3 text-card-foreground shadow-2xl backdrop-blur-xl hover:border-primary transition-all duration-[var(--dur-fast)]"
      >
        <div className="relative">
          <ShoppingBag className="h-5 w-5 text-foreground" />
          {totalCount > 0 && (
            <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
              {totalCount}
            </span>
          )}
        </div>
        <span className="text-[length:var(--text-label)] font-bold uppercase tracking-[var(--label-tracking)]">
          {totalCount > 0 ? `Cart (${totalCount}) · $${subtotal}` : "Booking Cart"}
        </span>
      </motion.button>

      {/* Slide-Over Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            />

            <div className="fixed inset-y-0 right-0 flex max-w-full pl-6 md:pl-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="w-screen max-w-md kit-card border-l border-border text-card-foreground shadow-2xl flex flex-col h-full"
              >
                {/* Header */}
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <ShoppingBag className="h-5 w-5 text-accent" />
                    <h2 className="font-serif text-[length:var(--text-h3)] font-normal text-foreground">
                      {checkoutStep === "confirmation" ? "Booking Reserved" : "Your Selection"}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-[var(--radius-button)] p-2 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Body Content */}
                {checkoutStep === "confirmation" ? (
                  <div className="p-6 flex-1 flex flex-col items-center justify-center text-center gap-4">
                    <CheckCircle2 className="h-14 w-14 text-accent" />
                    <h3 className="font-serif text-[length:var(--text-h2)] font-normal"></h3>
                    <p className="text-[length:var(--text-body)] text-muted-foreground leading-relaxed max-w-xs">
                      Your requested items subtotaling <strong className="text-foreground">${subtotal}</strong> are reserved. Our team will contact you or connect you with direct booking now.
                    </p>
                    <div className="pt-4 flex flex-col w-full gap-3">
                      <a
                        href="https://booking.pearlsbeautystudio.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary w-full text-center flex items-center justify-center gap-2"
                      >
                        <Calendar className="h-4 w-4" />
                        Book Instantly Online
                      </a>
                      <a
                        href="tel:+17038011658"
                        className="btn-secondary w-full text-center flex items-center justify-center gap-2"
                      >
                        <PhoneCall className="h-4 w-4" />
                        Call Studio (703-801-1658)
                      </a>
                      <button
                        type="button"
                        onClick={handleFinishBooking}
                        className="text-[length:var(--text-small)] text-muted-foreground hover:text-foreground underline pt-2"
                      >
                        Close & Reset Cart
                      </button>
                    </div>
                  </div>
                ) : items.length === 0 ? (
                  <div className="p-6 flex-1 flex flex-col items-center justify-center text-center gap-4">
                    <div className="rounded-[var(--radius-card)] bg-secondary/50 p-6">
                      <ShoppingBag className="h-10 w-10 text-muted-foreground" />
                    </div>
                    <h3 className="font-serif text-[length:var(--text-h3)] font-normal">Your cart is empty</h3>
                    <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xs">
                      Browse our scrollable lash menu and training courses to add services to your cart.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="btn-secondary text-[length:var(--text-small)]"
                    >
                      Browse Offerings
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Item List */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 divide-y divide-border/40">
                      {items.map((item) => (
                        <div key={item.id} className="pt-4 first:pt-0 flex gap-4 items-center">
                          <div className="relative h-16 w-16 rounded-[var(--radius-image)] overflow-hidden shrink-0 bg-muted">
                            <Media
                              src={item.imageSrc}
                              alt={item.imageAlt || item.title}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                                {item.category === "course" ? "Masterclass" : "Lash Service"}
                              </span>
                              <span className="font-heading font-bold text-[length:var(--text-body)]">{item.price}</span>
                            </div>
                            <h4 className="font-serif text-[length:var(--text-body-lg)] font-normal text-foreground truncate">
                              {item.title}
                            </h4>
                            {item.duration && (
                              <p className="text-[length:var(--text-small)] text-muted-foreground">
                                {item.duration}
                              </p>
                            )}

                            {/* Quantity Control */}
                            <div className="flex items-center justify-between mt-2 pt-1">
                              <div className="flex items-center gap-1 border border-border rounded-[var(--radius-button)] bg-background/50 px-1">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="px-2 text-xs font-bold">{item.quantity}</span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                                aria-label="Remove item"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Footer / Summary */}
                    <div className="p-6 border-t border-border bg-card/50 space-y-4">
                      <div className="flex items-center justify-between text-[length:var(--text-body-lg)]">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-heading font-extrabold text-[length:var(--text-h3)] text-foreground">
                          ${subtotal}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <button
                          type="button"
                          onClick={clearCart}
                          className="btn-secondary text-[length:var(--text-small)]"
                        >
                          Clear
                        </button>
                        <button
                          type="button"
                          onClick={handleCheckout}
                          className="btn-primary text-[length:var(--text-small)]"
                        >
                          Book Now
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
