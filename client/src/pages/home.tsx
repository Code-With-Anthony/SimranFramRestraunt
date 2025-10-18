import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Phone, MapPin, Star, Menu as MenuIcon, X, ShoppingCart } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { CartDrawer } from "@/components/CartDrawer";
import { getSessionId } from "@/lib/sessionId";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { MenuCategory } from "@shared/schema";

import heroImage from "@assets/generated_images/Elegant_restaurant_exterior_at_dusk_af707f03.png";
import interiorImage from "@assets/generated_images/Elegant_restaurant_interior_ambiance_c2d98ad1.png";
import tableSettingImage from "@assets/generated_images/Elegant_table_setting_detail_7dfc4614.png";
import muttonImage from "@assets/generated_images/Gourmet_mutton_curry_dish_6b024615.png";
import tawaImage from "@assets/generated_images/Sizzling_tawa_chicken_specialty_0920ba93.png";
import biryaniImage from "@assets/generated_images/Luxurious_biryani_rice_dish_e6aa5368.png";
import breadImage from "@assets/generated_images/Artisan_Indian_bread_assortment_723f6873.png";
import dalImage from "@assets/generated_images/Traditional_dal_curry_dish_9a5af70b.png";

const galleryImages = [
  { src: tawaImage, alt: "Sizzling Tawa Special" },
  { src: interiorImage, alt: "Elegant Dining Space" },
  { src: muttonImage, alt: "Gourmet Mutton Curry" },
  { src: biryaniImage, alt: "Luxurious Biryani" },
  { src: tableSettingImage, alt: "Fine Dining Setup" },
  { src: dalImage, alt: "Traditional Dal" },
  { src: breadImage, alt: "Artisan Breads" },
];

export default function Home() {
  const sessionId = getSessionId();
  const { toast } = useToast();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { data: menuCategories = [], isLoading: isLoadingMenu } = useQuery<MenuCategory[]>({
    queryKey: ["/api/menu"],
  });

  const addToCartMutation = useMutation({
    mutationFn: async ({ menuItemId, quantity }: { menuItemId: number; quantity: number }) => {
      return await apiRequest("POST", "/api/cart", {
        sessionId,
        menuItemId,
        quantity,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart", sessionId] });
      toast({ title: "Added to cart!" });
    },
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-primary/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
        }`}
        data-testid="nav-header"
      >
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1
              className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground cursor-pointer"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              data-testid="text-nav-logo"
            >
              Simran Farm & Restaurant
            </h1>

            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection("menu")}
                className="text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-nav-menu"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("reservation")}
                className="text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-nav-reservation"
              >
                Reserve
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-nav-gallery"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-nav-contact"
              >
                Contact
              </button>
            </div>

            <button
              className="md:hidden text-primary-foreground"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4" data-testid="mobile-menu">
              <button
                onClick={() => scrollToSection("menu")}
                className="block w-full text-left text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-mobile-menu"
              >
                Menu
              </button>
              <button
                onClick={() => scrollToSection("reservation")}
                className="block w-full text-left text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-mobile-reservation"
              >
                Reserve
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className="block w-full text-left text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-mobile-gallery"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block w-full text-left text-primary-foreground hover:text-accent transition-colors font-medium"
                data-testid="link-mobile-contact"
              >
                Contact
              </button>
            </div>
          )}
        </div>
      </nav>

      <section
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
        data-testid="section-hero"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-primary-foreground mb-6 tracking-wide" data-testid="text-hero-title">
            Simran Farm & Restaurant
          </h1>
          <div className="h-1 w-24 bg-accent mx-auto mb-8" />
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-4 font-light">
            Where Tradition Meets Luxury
          </p>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
            Experience royal hospitality and authentic flavors crafted with passion
          </p>
          <Button
            size="lg"
            variant="default"
            className="text-lg px-8 py-6 shadow-2xl hover:shadow-accent/20 min-h-12"
            onClick={() => scrollToSection("menu")}
            data-testid="button-order-now-hero"
          >
            Order Now
          </Button>
        </div>
      </section>

      <section id="menu" className="py-24 px-4 bg-background" data-testid="section-menu">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-menu-title">
              Our Menu
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our exquisite selection of authentic Indian delicacies
            </p>
          </div>

          {isLoadingMenu ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading menu...</p>
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-4" data-testid="accordion-menu">
              {menuCategories.map((category) => (
                <AccordionItem
                  key={category.id}
                  value={category.id}
                  className="border-none"
                  data-testid={`accordion-item-${category.id}`}
                >
                  <AccordionTrigger 
                    className="bg-card hover:bg-card/80 px-8 py-6 rounded-lg shadow-sm border border-card-border hover-elevate"
                    data-testid={`accordion-trigger-${category.id}`}
                  >
                    <span className="font-serif text-2xl font-semibold text-accent">
                      {category.name}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pt-6 px-2">
                    <div className="grid gap-4">
                      {category.items.map((item) => (
                        <Card
                          key={item.id}
                          className="hover-elevate active-elevate-2 transition-all duration-300"
                          data-testid={`card-menu-item-${item.id}`}
                        >
                          <CardContent className="p-6">
                            <div className="flex justify-between items-start gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <h3 className="font-semibold text-lg text-foreground" data-testid={`text-item-name-${item.id}`}>
                                    {item.name}
                                  </h3>
                                  {item.isChefSpecial && (
                                    <Star className="w-5 h-5 fill-accent text-accent" data-testid={`icon-chef-special-${item.id}`} />
                                  )}
                                </div>
                                {item.description && (
                                  <p className="text-muted-foreground text-sm mb-3" data-testid={`text-item-description-${item.id}`}>
                                    {item.description}
                                  </p>
                                )}
                                <p className="text-2xl font-semibold text-accent" data-testid={`text-item-price-${item.id}`}>
                                  ₹{item.price}
                                </p>
                              </div>
                              <Button
                                onClick={() => addToCartMutation.mutate({ menuItemId: item.id, quantity: 1 })}
                                disabled={addToCartMutation.isPending}
                                className="gap-2"
                                data-testid={`button-add-to-cart-${item.id}`}
                              >
                                <ShoppingCart className="w-4 h-4" />
                                Add
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          )}
        </div>
      </section>

      <section id="gallery" className="py-24 px-4 bg-card/30" data-testid="section-gallery">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-gallery-title">
              Gallery
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg">
              A glimpse into our culinary artistry and elegant ambiance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group aspect-[4/3]"
                onClick={() => setSelectedImage(image.src)}
                data-testid={`gallery-image-${index}`}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-primary-foreground font-medium p-4">
                    {image.alt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl p-0 overflow-hidden" data-testid="dialog-lightbox">
          {selectedImage && (
            <img
              src={selectedImage}
              alt="Gallery"
              className="w-full h-auto"
              data-testid="image-lightbox"
            />
          )}
        </DialogContent>
      </Dialog>

      <section id="contact" className="py-24 px-4 bg-background" data-testid="section-contact">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4" data-testid="text-contact-title">
              Visit Us
            </h2>
            <div className="h-1 w-20 bg-accent mx-auto mb-6" />
            <p className="text-muted-foreground text-lg">
              We look forward to welcoming you
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <Card data-testid="card-contact-info">
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Get in Touch</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Address</h3>
                      <p className="text-muted-foreground" data-testid="text-address">
                        Near [Add Location]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Phone</h3>
                      <a
                        href="tel:+918160324476"
                        className="text-muted-foreground hover:text-accent transition-colors"
                        data-testid="link-phone"
                      >
                        +91 81603 24476
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <SiWhatsapp className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-1">WhatsApp</h3>
                      <button
                        className="text-muted-foreground hover:text-accent transition-colors underline"
                        onClick={() => window.open("https://wa.me/918160324476", "_blank")}
                        data-testid="button-whatsapp-contact"
                      >
                        Chat on WhatsApp
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="rounded-lg overflow-hidden shadow-lg h-[400px]" data-testid="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.865!2d77.59456!3d12.97194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE5LjAiTiA3N8KwMzUnNDAuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Simran Farm & Restaurant Location"
                data-testid="iframe-map"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground py-12 px-4" data-testid="footer">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="font-serif text-3xl font-bold mb-4">Simran Farm & Restaurant</h3>
          <p className="text-primary-foreground/80 mb-6">
            Experience the finest in authentic Indian cuisine
          </p>
          <div className="flex justify-center gap-8 mb-6">
            <a
              href="tel:+918160324476"
              className="hover:text-accent transition-colors"
              data-testid="link-footer-phone"
            >
              <Phone className="w-6 h-6" />
            </a>
            <a
              href="https://wa.me/918160324476"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              data-testid="link-footer-whatsapp"
            >
              <SiWhatsapp className="w-6 h-6" />
            </a>
          </div>
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Simran Farm & Restaurant. All rights reserved.
          </p>
        </div>
      </footer>

      <CartDrawer />
    </div>
  );
}
