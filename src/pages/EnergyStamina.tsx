import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Star, ShoppingCart, Heart, Shield, Truck, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const productImages = [
  "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
  "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png",
  "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png"
];

const benefits = [
  "Boosts daily energy naturally",
  "Enhances physical endurance",
  "Reduces fatigue and tiredness",
  "Supports mental clarity",
  "Natural caffeine-free formula",
  "Quick absorption technology"
];

const ingredients = [
  "Rhodiola Rosea Extract",
  "Cordyceps Mushroom", 
  "Coenzyme Q10",
  "B-Complex Vitamins",
  "Iron Bisglycinate",
  "Magnesium Glycinate",
  "Siberian Ginseng",
  "Schisandra Berry",
  "Alpha-Lipoic Acid",
  "Beetroot Extract",
  "Green Tea Extract",
  "Guarana Seed",
  "Tyrosine",
  "Vitamin C",
  "Chromium Picolinate"
];

export default function EnergyStamina() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Product Images */}
              <div className="space-y-4">
                <img 
                  src="/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png" 
                  alt="Energy & Stamina Formula"
                  className="aspect-square object-cover rounded-lg w-full"
                />
                <div className="grid grid-cols-3 gap-2">
                  {productImages.map((image, index) => (
                    <img 
                      key={index} 
                      src={image}
                      alt={`Energy & Stamina Formula ${index + 1}`}
                      className="aspect-square object-cover rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all"
                    />
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-gold text-navy mb-2">Sale</Badge>
                  <h1 className="text-3xl font-bold mb-2">Energy & Stamina Formula</h1>
                  <p className="text-lg text-muted-foreground">Natural Energy Boost - 120 Capsules</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(Based on 67 reviews)</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-primary">€39.99</span>
                  <span className="text-lg text-muted-foreground line-through">€54.99</span>
                  <Badge variant="destructive">27% OFF</Badge>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  Natural energy and stamina formula designed to boost your daily energy 
                  and endurance without the crash. Contains adaptogenic herbs and essential 
                  nutrients to support sustained energy throughout the day.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Caffeine-Free Natural Formula</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">No Crash, Sustained Energy</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="h-5 w-5 text-blue-500" />
                    <span className="text-sm">Free Worldwide Shipping</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1" variant="hero" size="lg">
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="lg">
                    <Heart className="h-5 w-5" />
                  </Button>
                </div>

                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <p className="text-sm text-orange-800">
                    <strong>Important:</strong> Suitable for daily use. 
                    Consult healthcare provider if pregnant, nursing, or taking medications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 border-t">
          <div className="container">
            <Tabs defaultValue="description" className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="ingredients">Ingredients</TabsTrigger>
                <TabsTrigger value="usage">How to Use</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Product Description</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p>
                      Energy & Stamina Formula is a comprehensive natural supplement designed 
                      to provide sustained energy and endurance throughout your day. Unlike 
                      caffeine-based products, this formula works at the cellular level.
                    </p>
                    <p>
                      Featuring adaptogenic herbs and essential nutrients, this formula helps 
                      your body naturally produce and maintain energy while supporting recovery 
                      from physical and mental fatigue.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mt-6">
                      <div>
                        <h4 className="font-semibold mb-2">Key Benefits:</h4>
                        <ul className="space-y-1">
                          {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm">
                              <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="ingredients" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Energy-Boosting Ingredients</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {ingredients.map((ingredient, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 bg-muted/30 rounded">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          <span className="text-sm">{ingredient}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="usage" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>How to Use</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Usage Instructions:</h4>
                      <ol className="list-decimal list-inside space-y-2 text-sm">
                        <li>Take 2 capsules in the morning with breakfast</li>
                        <li>Can take additional 1 capsule in afternoon if needed</li>
                        <li>Best taken with food for optimal absorption</li>
                        <li>Effects build over 1-2 weeks of consistent use</li>
                      </ol>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Important Notes:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Suitable for adults 18+ years</li>
                        <li>Store in a cool, dry place</li>
                        <li>Keep out of reach of children</li>
                        <li>Do not exceed 3 capsules per day</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center py-8">
                      <p className="text-muted-foreground">Based on 67 reviews</p>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                        ))}
                      </div>
                      <Button variant="outline" className="mt-4">
                        Write a Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}