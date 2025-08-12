import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Target, Clock, CheckCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const methods = [
  {
    id: 1,
    title: "Natural Enhancement Techniques",
    description: "Proven methods using body's natural mechanisms",
    duration: "4-8 weeks",
    difficulty: "Beginner",
    effectiveness: 4.8,
    techniques: ["Breathing exercises", "Physical training", "Mindfulness"],
    featured: true
  },
  {
    id: 2,
    title: "Advanced Performance Training",
    description: "Comprehensive program for experienced practitioners",
    duration: "8-12 weeks",
    difficulty: "Advanced",
    effectiveness: 4.9,
    techniques: ["Specialized exercises", "Mental conditioning", "Advanced techniques"],
    featured: false
  },
  {
    id: 3,
    title: "Holistic Wellness Approach",
    description: "Complete lifestyle transformation for optimal health",
    duration: "12+ weeks",
    difficulty: "Intermediate",
    effectiveness: 4.7,
    techniques: ["Nutrition planning", "Exercise routines", "Stress management"],
    featured: false
  },
  {
    id: 4,
    title: "Quick Start Method",
    description: "Fast-track approach for immediate improvements",
    duration: "2-4 weeks",
    difficulty: "Beginner",
    effectiveness: 4.5,
    techniques: ["Simple exercises", "Lifestyle adjustments", "Basic techniques"],
    featured: false
  }
];

export default function Methods() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Proven Methods
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Science-backed techniques and methods to enhance your vitality and performance naturally
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid md:grid-cols-2 gap-8">
              {methods.map((method) => (
                <Card key={method.id} className={`hover:shadow-elegant transition-smooth ${
                  method.featured ? "ring-2 ring-gold shadow-lg" : ""
                }`}>
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      {method.featured && (
                        <Badge className="bg-gold text-navy">Featured</Badge>
                      )}
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-gold text-gold" />
                        <span className="text-sm font-medium">{method.effectiveness}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl">{method.title}</CardTitle>
                    <p className="text-muted-foreground">{method.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Duration</p>
                          <p className="text-sm text-muted-foreground">{method.duration}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-primary" />
                        <div>
                          <p className="text-sm font-medium">Level</p>
                          <p className="text-sm text-muted-foreground">{method.difficulty}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">What's Included:</p>
                      <ul className="space-y-1">
                        {method.techniques.map((technique, index) => (
                          <li key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-3 w-3 text-green-500" />
                            {technique}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button 
                      variant={method.featured ? "hero" : "outline"} 
                      className="w-full"
                    >
                      Learn More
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
              <h2 className="text-3xl font-bold mb-4">Ready to Start?</h2>
              <p className="text-muted-foreground mb-8">
                Get personalized recommendations based on your goals and experience level.
              </p>
              <Button variant="hero" size="lg">
                Take Assessment
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}