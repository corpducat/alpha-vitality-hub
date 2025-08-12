import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Calendar, Clock, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const newsArticles = [
  {
    id: 1,
    title: "New Research: The Impact of Sleep on Male Hormones",
    excerpt: "Recent studies reveal how sleep quality directly affects testosterone production and overall male health.",
    date: "March 15, 2024",
    readTime: "5 min read",
    category: "Research",
    image: "/placeholder.svg"
  },
  {
    id: 2,
    title: "Breakthrough in Natural Enhancement Methods",
    excerpt: "Scientists discover new natural compounds that support male vitality without side effects.",
    date: "March 12, 2024",
    readTime: "7 min read",
    category: "Science",
    image: "/placeholder.svg"
  },
  {
    id: 3,
    title: "The Truth About Popular Male Health Myths",
    excerpt: "Debunking common misconceptions about male enhancement and health optimization.",
    date: "March 10, 2024",
    readTime: "6 min read",
    category: "Health",
    image: "/placeholder.svg"
  },
  {
    id: 4,
    title: "Stress and Male Performance: What You Need to Know",
    excerpt: "Understanding the connection between stress levels and intimate health performance.",
    date: "March 8, 2024",
    readTime: "4 min read",
    category: "Wellness",
    image: "/placeholder.svg"
  }
];

export default function News() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Latest News
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Stay updated with the latest research, breakthroughs, and insights in men's health
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {newsArticles.map((article) => (
                <Card key={article.id} className="hover:shadow-elegant transition-smooth">
                  <div className="aspect-video bg-muted rounded-t-lg"></div>
                  <CardHeader>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                      <span className="bg-primary/10 text-primary px-2 py-1 rounded">{article.category}</span>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {article.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {article.readTime}
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-lg leading-tight">{article.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{article.excerpt}</p>
                    <Button variant="outline" className="w-full">
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container text-center">
            <div className="max-w-2xl mx-auto">
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Stay Informed</h2>
              <p className="text-muted-foreground mb-8">
                Subscribe to our newsletter to receive the latest news and research updates directly in your inbox.
              </p>
              <Button variant="hero" size="lg">
                Subscribe to Newsletter
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}