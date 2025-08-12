import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heart, Users, Brain, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const topics = [
  {
    icon: Heart,
    title: "Relationship Enhancement",
    description: "Strengthen emotional and physical connections with your partner",
    articles: 45,
    color: "text-red-500"
  },
  {
    icon: Brain,
    title: "Mental Wellness",
    description: "Overcome performance anxiety and build confidence",
    articles: 32,
    color: "text-blue-500"
  },
  {
    icon: Users,
    title: "Communication Skills",
    description: "Learn to express needs and desires effectively",
    articles: 28,
    color: "text-green-500"
  },
  {
    icon: Shield,
    title: "Health & Safety",
    description: "Essential information for safe and healthy intimacy",
    articles: 38,
    color: "text-orange-500"
  }
];

const guides = [
  {
    title: "Building Confidence in Intimate Relationships",
    description: "A comprehensive guide to overcoming insecurities and building lasting confidence.",
    readTime: "15 min read",
    category: "Confidence"
  },
  {
    title: "The Science of Attraction and Connection",
    description: "Understanding the psychological and biological factors behind intimate attraction.",
    readTime: "12 min read",
    category: "Science"
  },
  {
    title: "Communication in Intimate Relationships",
    description: "Essential communication skills for deeper connection and understanding.",
    readTime: "10 min read",
    category: "Communication"
  }
];

export default function Intimacy() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Intimacy & Relationships
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Expert guidance for building meaningful connections and enhancing intimate relationships
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
              {topics.map((topic, index) => (
                <Card key={index} className="hover:shadow-elegant transition-smooth text-center">
                  <CardHeader>
                    <div className={`mx-auto w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mb-4`}>
                      <topic.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg">{topic.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{topic.description}</p>
                    <p className="text-sm font-medium text-gold mb-4">{topic.articles} articles</p>
                    <Button variant="outline" size="sm" className="w-full">
                      Explore
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Featured Guides</h2>
              <div className="space-y-6">
                {guides.map((guide, index) => (
                  <Card key={index} className="hover:shadow-elegant transition-smooth">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                              {guide.category}
                            </span>
                            <span className="text-xs text-muted-foreground">{guide.readTime}</span>
                          </div>
                          <h3 className="text-xl font-semibold mb-2">{guide.title}</h3>
                          <p className="text-muted-foreground">{guide.description}</p>
                        </div>
                        <Button variant="outline">
                          Read Guide
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container text-center">
            <div className="max-w-2xl mx-auto">
              <Heart className="h-12 w-12 text-red-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Private Consultation</h2>
              <p className="text-muted-foreground mb-8">
                Get personalized advice from certified relationship and intimacy experts in a confidential setting.
              </p>
              <Button variant="hero" size="lg">
                Book Consultation
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}