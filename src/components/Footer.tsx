import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const footerLinks = {
  company: [
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Careers", href: "/careers" },
    { name: "Partnership", href: "/partnership" },
  ],
  content: [
    { name: "Education", href: "/education" },
    { name: "Methods", href: "/methods" },
    { name: "News", href: "/news" },
    { name: "Forum", href: "/forum" },
  ],
  shop: [
    { name: "Supplements", href: "/shop/supplements" },
    { name: "Courses", href: "/courses" },
    { name: "Books", href: "/shop/books" },
    { name: "Consultations", href: "/consultations" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Returns & Exchanges", href: "/returns" },
    { name: "FAQ", href: "/faq" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-dark text-white">
      <div className="container py-16">
        <div className="grid lg:grid-cols-6 gap-8">
          {/* Брендинг */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="h-8 w-8 rounded-lg bg-gradient-gold"></div>
              <span className="text-xl font-bold">Confidex</span>
            </Link>
            
            <p className="text-white/70 mb-6 leading-relaxed">
              Science-backed solutions for men's health, vitality and intimate life quality. 
              Join a community of men who prioritize their wellbeing.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center text-sm text-white/70">
                <Mail className="h-4 w-4 mr-3 text-gold" />
                support@menshealth.co.uk
              </div>
              <div className="flex items-center text-sm text-white/70">
                <Phone className="h-4 w-4 mr-3 text-gold" />
                +44 20 7946 0958
              </div>
              <div className="flex items-center text-sm text-white/70">
                <MapPin className="h-4 w-4 mr-3 text-gold" />
                London, United Kingdom
              </div>
            </div>

            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="icon"
                  className="text-white/70 hover:text-gold hover:bg-white/10"
                  asChild
                >
                  <a href={social.href} aria-label={social.name}>
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          {/* Ссылки */}
          <div className="lg:col-span-4 grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gold mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-sm text-white/70 hover:text-white transition-smooth"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gold mb-4">Content</h3>
              <ul className="space-y-3">
                {footerLinks.content.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-sm text-white/70 hover:text-white transition-smooth"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gold mb-4">Shop</h3>
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-sm text-white/70 hover:text-white transition-smooth"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gold mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-sm text-white/70 hover:text-white transition-smooth"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Низ футера */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-white/50 mb-4 md:mb-0">
            © 2024 Confidex. All rights reserved.
          </p>
          
          <div className="flex items-center space-x-6 text-sm text-white/50">
            <span>🇬🇧 English</span>
            <span>•</span>
            <Link to="/ru" className="hover:text-white transition-smooth">
              🇷🇺 Русский
            </Link>
            <span>•</span>
            <Link to="/lv" className="hover:text-white transition-smooth">
              🇱🇻 Latviešu
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}