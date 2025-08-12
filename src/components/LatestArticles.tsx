import { Clock, ArrowRight, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const articles = [
  {
    id: 1,
    title: "7 Natural Ways to Boost Testosterone",
    excerpt: "Scientifically proven methods to naturally increase testosterone levels without medications.",
    category: "Hormones",
    readTime: "8 min",
    trending: true,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=200&fit=crop"
  },
  {
    id: 2,
    title: "Nutrition for Men's Health: Complete Guide",
    excerpt: "Which foods improve vitality and overall wellbeing in men.",
    category: "Nutrition",
    readTime: "12 min",
    trending: false,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Psychology of Confidence in Intimate Relationships",
    excerpt: "How to overcome anxiety and become more confident in intimate situations.",
    category: "Psychology",
    readTime: "10 min",
    trending: true,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop"
  }
];

export function LatestArticles() {
  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
            Latest Articles
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Expert knowledge about men's health, based on scientific research
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {articles.map((article) => (
            <Card key={article.id} className="group hover:shadow-card transition-smooth cursor-pointer border-0 shadow-sm">
              <div className="relative overflow-hidden rounded-t-lg">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-smooth"
                />
                {article.trending && (
                  <div className="absolute top-4 left-4 flex items-center px-3 py-1 bg-gold/90 rounded-full text-xs font-medium text-graphite-dark">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    Trending
                  </div>
                )}
                <div className="absolute top-4 right-4 px-3 py-1 bg-navy/90 rounded-full text-xs font-medium text-white">
                  {article.category}
                </div>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-lg leading-tight group-hover:text-navy transition-smooth">
                  {article.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="pt-0">
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {article.readTime}
                  </div>
                  <div className="flex items-center text-navy group-hover:text-gold transition-smooth">
                    Read more
                    <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-smooth" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg">
            All Articles
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}