import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Education", href: "/education" },
  { name: "News", href: "/news" },
  { name: "Shop", href: "/shop" },
  { name: "Methods", href: "/methods" },
  { name: "Intimacy", href: "/intimacy" },
  { name: "Courses", href: "/courses" },
  { name: "Forum", href: "/forum" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Логотип */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-primary"></div>
          <span className="text-xl font-bold text-navy">Confidex</span>
        </Link>

        {/* Навигация для десктопа */}
        <nav className="hidden md:flex items-center space-x-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="text-sm font-medium text-foreground/70 hover:text-navy transition-smooth hover:scale-105"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Действия */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" className="hidden sm:flex">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="hidden sm:flex">
            <User className="h-4 w-4 mr-2" />
            Sign In
          </Button>
          <Button variant="hero" size="sm" className="hidden sm:flex">
            Subscribe
          </Button>

          {/* Мобильное меню */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {/* Мобильная навигация */}
      <div className={cn(
        "md:hidden border-t border-border/50 bg-background/95 backdrop-blur",
        isOpen ? "block" : "hidden"
      )}>
        <div className="container py-4 space-y-2">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="block py-2 text-sm font-medium text-foreground/70 hover:text-navy transition-smooth"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 space-y-2">
            <Button variant="outline" size="sm" className="w-full">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button variant="hero" size="sm" className="w-full">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}