import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, Video, Users, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const categories = [
  {
    icon: BookOpen,
    title: "Scientific Articles",
    description: "Research and scientific facts about men's health",
    count: "120+ articles"
  },
  {
    icon: Video,
    title: "Videos & Podcasts",
    description: "Expert interviews and educational materials",
    count: "50+ videos"
  },
  {
    icon: Users,
    title: "Success Stories",
    description: "Real results from our users",
    count: "200+ stories"
  },
  {
    icon: TrendingUp,
    title: "Myths & Facts",
    description: "Debunking popular misconceptions",
    count: "30+ breakdowns"
  }
];

export default function Education() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Education Center
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Evidence-based information about men's health from leading experts
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((category, index) => (
                <Card key={index} className="hover:shadow-elegant transition-smooth">
                  <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                      <category.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-muted-foreground mb-4">{category.description}</p>
                    <p className="text-sm font-medium text-gold">{category.count}</p>
                    <Button variant="outline" size="sm" className="mt-4 w-full">
                      Explore
                    </Button>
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