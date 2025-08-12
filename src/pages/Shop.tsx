import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Themra Epimedium Macun",
    description: "Premium herbal paste with ginseng and natural aphrodisiacs",
    price: "€89.99",
    originalPrice: "€119.99",
    rating: 4.8,
    reviews: 156,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "Best Seller",
    link: "/product/themra-epimedium-macun"
  },
  {
    id: 2,
    name: "Vitality Enhancement Complex",
    description: "Advanced formula for energy and performance",
    price: "€59.99",
    originalPrice: "€79.99",
    rating: 4.6,
    reviews: 89,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "New",
    link: "/product/vitality-complex"
  },
  {
    id: 3,
    name: "Natural Testosterone Booster",
    description: "Plant-based formula to support healthy hormone levels",
    price: "€49.99",
    originalPrice: "€64.99",
    rating: 4.7,
    reviews: 124,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "Popular",
    link: "/product/testosterone-booster"
  },
  {
    id: 4,
    name: "Energy & Stamina Formula",
    description: "Boost your daily energy and endurance naturally",
    price: "€39.99",
    originalPrice: "€54.99",
    rating: 4.5,
    reviews: 67,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "Sale",
    link: "/product/energy-stamina"
  },
  {
    id: 5,
    name: "Men's Vitality Course",
    description: "Online program with exercises and techniques to enhance vitality",
    price: "€69.90",
    originalPrice: "€99.90",
    rating: 4.9,
    reviews: 156,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "Course",
    link: "/courses"
  },
  {
    id: 6,
    name: "Longevity Secrets Book",
    description: "Complete guide to men's health from leading experts",
    price: "€19.90",
    originalPrice: "€29.90",
    rating: 4.7,
    reviews: 89,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    badge: "Recommended",
    link: "/free-guide"
  }
];

export default function Shop() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Premium Products
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Carefully selected natural products to enhance your vitality and well-being
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="hover:shadow-elegant transition-smooth group">
                  <CardHeader className="p-0">
                    <Link to={product.link}>
                      <div className="relative">
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="aspect-square object-cover rounded-t-lg w-full group-hover:scale-105 transition-smooth"
                        />
                        {product.badge && (
                          <Badge className="absolute top-2 left-2 bg-gold text-navy">
                            {product.badge}
                          </Badge>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 hover:bg-white"
                        >
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </Link>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < Math.floor(product.rating)
                              ? "fill-gold text-gold"
                              : "text-muted-foreground"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-muted-foreground ml-1">
                        ({product.reviews})
                      </span>
                    </div>
                    <Link to={product.link}>
                      <CardTitle className="text-lg mb-2 leading-tight hover:text-primary transition-colors">
                        {product.name}
                      </CardTitle>
                    </Link>
                    <p className="text-sm text-muted-foreground mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-lg font-bold text-primary">
                        {product.price}
                      </span>
                      <span className="text-sm text-muted-foreground line-through">
                        {product.originalPrice}
                      </span>
                    </div>
                    <Link to="/cart">
                      <Button className="w-full" variant="hero">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}