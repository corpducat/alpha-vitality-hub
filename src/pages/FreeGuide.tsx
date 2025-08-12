import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Download, CheckCircle, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const guideFeatures = [
  "Complete 50-page comprehensive guide",
  "Evidence-based natural enhancement methods", 
  "Step-by-step exercise routines",
  "Nutrition and lifestyle recommendations",
  "Mental health and confidence building",
  "Expert tips from certified professionals",
  "Bonus: Quick reference charts"
];

const testimonials = [
  {
    name: "Michael R.",
    age: 34,
    text: "This guide changed my life completely. The natural methods actually work!"
  },
  {
    name: "David L.", 
    age: 28,
    text: "Finally, honest information backed by science. Highly recommend!"
  },
  {
    name: "James K.",
    age: 41, 
    text: "The confidence techniques alone are worth downloading this guide."
  }
];

export default function FreeGuide() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <BookOpen className="h-16 w-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Free Ultimate Guide
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Download our comprehensive guide to natural male enhancement and transform your confidence today
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Guide Preview */}
              <div>
                <div className="aspect-[3/4] bg-muted rounded-lg shadow-lg mb-6 flex items-center justify-center">
                  <div className="text-center">
                    <BookOpen className="h-24 w-24 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold">Guide Preview</p>
                    <p className="text-muted-foreground">50 Pages of Expert Content</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold mb-3">What's Inside:</h3>
                  {guideFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download Form */}
              <div>
                <Card className="shadow-lg">
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Get Your Free Guide</CardTitle>
                    <p className="text-muted-foreground">
                      Join over 10,000 men who have transformed their lives
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                      </div>
                      <div>
                        <Label htmlFor="age">Age (Optional)</Label>
                        <Input id="age" type="number" placeholder="Your age" />
                      </div>
                    </div>

                    <Button className="w-full" variant="hero" size="lg">
                      <Download className="h-5 w-5 mr-2" />
                      Download Free Guide
                    </Button>

                    <p className="text-xs text-muted-foreground text-center">
                      We respect your privacy. Your email will never be shared or sold.
                    </p>
                  </CardContent>
                </Card>

                {/* Social Proof */}
                <div className="mt-8 text-center">
                  <div className="flex items-center justify-center gap-2 mb-4">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="font-semibold">10,847 downloads this month</span>
                  </div>
                  <div className="flex justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-2 h-2 bg-gold rounded-full"></div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">4.9/5 based on 2,341 reviews</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Readers Say</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">Age {testimonial.age}</p>
                      </div>
                    </div>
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