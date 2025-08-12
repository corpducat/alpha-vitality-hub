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
  "Fast-acting natural formula (30-40 minutes)",
  "Suitable for both men and women",
  "No chemical additives",
  "Made from premium natural herbs",
  "Supports energy and vitality",
  "Traditional Turkish recipe"
];

const ingredients = [
  "Strained Flower Honey",
  "Glucose Syrup", 
  "Mulberry Molasses",
  "Pollen",
  "Epimedium (0.79%)",
  "Carob",
  "Oat",
  "Ginger",
  "Lesser galangal",
  "Cinnamon",
  "Maca",
  "American Ginseng",
  "Nettle",
  "Siberian ginseng",
  "Ginkgo biloba",
  "Red Ginseng",
  "Pumpkin",
  "Tribulus terrestris-fruit",
  "Cola nut",
  "Vanilla flavor",
  "Royal jelly"
];

export default function ProductPage() {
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
                  alt="Themra Epimedium Macun"
                  className="aspect-square object-cover rounded-lg w-full"
                />
                <div className="grid grid-cols-3 gap-2">
                  {productImages.map((image, index) => (
                    <img 
                      key={index} 
                      src={image}
                      alt={`Themra Epimedium Macun ${index + 1}`}
                      className="aspect-square object-cover rounded-lg cursor-pointer hover:ring-2 hover:ring-primary transition-all"
                    />
                  ))}
                </div>
              </div>

              {/* Product Info */}
              <div className="space-y-6">
                <div>
                  <Badge className="bg-gold text-navy mb-2">Best Seller</Badge>
                  <h1 className="text-3xl font-bold mb-2">Themra Epimedium Macun</h1>
                  <p className="text-lg text-muted-foreground">Ginseng Herbal Paste - 240g</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">(Based on 3 reviews)</span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-3xl font-bold text-primary">€89.99</span>
                  <span className="text-lg text-muted-foreground line-through">€119.99</span>
                  <Badge variant="destructive">25% OFF</Badge>
                </div>

                <p className="text-muted-foreground leading-relaxed">
                  Premium herbal honey paste combining traditional Turkish recipes with modern quality standards. 
                  This natural aphrodisiac contains carefully selected herbs including epimedium, ginseng, and 
                  royal jelly to support energy and vitality.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-green-500" />
                    <span className="text-sm">100% Natural - No Chemical Additives</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span className="text-sm">Fast Acting - Effects in 30-40 minutes</span>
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
                    <strong>Important:</strong> Not recommended for individuals with blood pressure, heart conditions, or diabetes. 
                    This product may accelerate blood circulation.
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
                      Themra Epimedium herbal honey paste, also known as natural Turkish aphrodisiac macun, 
                      is naturally obtained by combining premium herbs. This Turkish macun is produced naturally 
                      using traditional methods with no chemical additives.
                    </p>
                    <p>
                      The herbal paste acts quickly thanks to its active ingredients, showing effects within 
                      30-40 minutes after consumption. It's suitable for all ages and both men and women, 
                      making it one of the most demanded natural supplements due to its fast effect and 
                      chemical-free composition.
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
                    <CardTitle>Natural Ingredients</CardTitle>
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
                        <li>After opening the Themra epimedium honey paste, mix it well with a spoon</li>
                        <li>Consume 1 dessert spoon (approximately 5-7g)</li>
                        <li>Take 30-40 minutes before intended use</li>
                        <li>Effects typically appear within 30-40 minutes</li>
                      </ol>
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Important Notes:</h4>
                      <ul className="list-disc list-inside space-y-1 text-sm">
                        <li>Suitable for both men and women</li>
                        <li>Store in a cool, dry place</li>
                        <li>Keep out of reach of children</li>
                        <li>Do not exceed recommended dosage</li>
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
                      <p className="text-muted-foreground">Based on 3 reviews</p>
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