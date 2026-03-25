import { Coffee, MapPin, Phone, Mail, Globe, MessageCircle, Share2 } from "lucide-react";

export default function FooterMenu() {
  return (
    <footer id="contact" className="w-full bg-[#110c08] text-brand-cream py-24 px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Coffee className="w-8 h-8 text-brand-coffee" />
            <span className="font-serif text-3xl font-bold tracking-wider uppercase">Veloura</span>
          </div>
          <p className="font-sans text-brand-cream/70 text-sm leading-relaxed max-w-sm">
            Crafting the perfect cup since 1998. We source the finest beans from sustainable farms worldwide, roasting them to perfection in our artisanal roastery.
          </p>
          <div className="flex gap-4 mt-2 text-brand-coffee">
            <a href="#" className="hover:text-brand-cream transition-colors"><Globe className="w-5 h-5" /></a>
            <a href="#" className="hover:text-brand-cream transition-colors"><MessageCircle className="w-5 h-5" /></a>
            <a href="#" className="hover:text-brand-cream transition-colors"><Share2 className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Menu Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-xl tracking-widest uppercase text-brand-coffee">Our Menu</h3>
          <ul className="flex flex-col gap-4 font-sans text-sm text-brand-cream/80">
            <li><a href="#" className="hover:text-brand-cream hover:translate-x-1 inline-block transition-transform">Classic Espresso</a></li>
            <li><a href="#" className="hover:text-brand-cream hover:translate-x-1 inline-block transition-transform">Signature Blends</a></li>
            <li><a href="#" className="hover:text-brand-cream hover:translate-x-1 inline-block transition-transform">Cold Brews</a></li>
            <li><a href="#" className="hover:text-brand-cream hover:translate-x-1 inline-block transition-transform">Seasonal Specials</a></li>
            <li><a href="#" className="hover:text-brand-cream hover:translate-x-1 inline-block transition-transform">Pastries & Bites</a></li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-xl tracking-widest uppercase text-brand-coffee">Visit Us</h3>
          <ul className="flex flex-col gap-4 font-sans text-sm text-brand-cream/80">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-coffee shrink-0 mt-1" />
              <span>124 Roastery Avenue, <br />Coffee District, NY 10012</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-coffee shrink-0" />
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-brand-coffee shrink-0" />
              <span>hello@velouracoffee.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-xl tracking-widest uppercase text-brand-coffee">Stay Awake</h3>
          <p className="font-sans text-brand-cream/70 text-sm">
            Subscribe to our newsletter for exclusive offers, brewing tips, and new arrivals.
          </p>
          <form className="flex flex-col gap-3">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent border-b border-brand-coffee/50 py-2 px-1 text-sm text-brand-cream focus:outline-none focus:border-brand-coffee transition-colors placeholder:text-brand-cream/30"
            />
            <button type="button" className="self-start mt-2 px-6 py-2 bg-brand-coffee text-brand-cream font-sans text-xs tracking-widest uppercase hover:bg-brand-cream hover:text-brand-coffee transition-colors">
              Subscribe
            </button>
          </form>
        </div>
        
      </div>

      <div className="mt-24 pt-8 border-t border-brand-coffee/20 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-sans text-brand-cream/50">
        <p>&copy; {new Date().getFullYear()} Veloura Coffee. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-brand-cream transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-brand-cream transition-colors">Terms of Service</a>
        </div>
      </div>

      {/* Decorative large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-cursive text-brand-cream/5 whitespace-nowrap pointer-events-none z-0">
        Veloura
      </div>
    </footer>
  );
}
