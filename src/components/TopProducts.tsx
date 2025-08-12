import { Star, ShoppingCart, Badge, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Themra Epimedium Macun",
    description: "Premium herbal paste with ginseng and natural aphrodisiacs",
    price: "£89.99",
    originalPrice: "£119.99",
    rating: 4.8,
    reviews: 156,
    badge: "Best Seller",
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    link: "/product/themra-epimedium-macun"
  },
  {
    id: 2,
    name: "Men's Vitality Course",
    description: "Online program with exercises and techniques to enhance vitality",
    price: "£69.90",
    originalPrice: "£99.90",
    rating: 4.9,
    reviews: 156,
    badge: "New",
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    link: "/courses"
  },
  {
    id: 3,
    name: "Longevity Secrets Book",
    description: "Complete guide to men's health from leading experts",
    price: "£19.90",
    originalPrice: "£29.90",
    rating: 4.7,
    reviews: 89,
    badge: "Recommended",
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
    link: "/free-guide"
  }
];

export function TopProducts() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Top Products
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Proven solutions to improve men's health and quality of life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-elegant transition-spring border-0 shadow-sm overflow-hidden">
              <Link to={product.link}>
                <div className="relative">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gold rounded-full text-xs font-medium text-graphite-dark">
                    {product.badge}
                  </div>
                  <div className="absolute top-4 right-4 p-2 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-smooth">
                    <Zap className="h-4 w-4 text-gold" />
                  </div>
                </div>
              </Link>
              
              <CardHeader className="pb-3">
                <Link to={product.link}>
                  <CardTitle className="text-lg leading-tight group-hover:text-navy transition-smooth">
                    {product.name}
                  </CardTitle>
                </Link>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'text-gold fill-gold' : 'text-border'}`} 
                      />
                    ))}
                    <span className="text-sm text-muted-foreground ml-2">
                      {product.rating} ({product.reviews})
                    </span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-navy">{product.price}</span>
                    <span className="text-sm text-muted-foreground line-through">{product.originalPrice}</span>
                  </div>
                  <div className="text-xs text-gold font-medium bg-gold/10 px-2 py-1 rounded">
                    -25%
                  </div>
                </div>

                <Link to="/cart">
                  <Button variant="hero" className="w-full">
                    <ShoppingCart className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/shop">
            <Button variant="premium" size="lg">
              Open Shop
              <Badge className="h-4 w-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}