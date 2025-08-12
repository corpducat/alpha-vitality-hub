import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Minus, Plus, X, ShoppingCart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const cartItems = [
  {
    id: 1,
    name: "Themra Epimedium Macun",
    price: 89.99,
    originalPrice: 119.99,
    quantity: 1,
    image: "/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png"
  }
];

export default function Cart() {
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 0; // Free shipping
  const total = subtotal + shipping;
  const savings = cartItems.reduce((total, item) => total + ((item.originalPrice - item.price) * item.quantity), 0);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-16">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <Card key={item.id}>
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-lg font-bold text-primary">€{item.price.toFixed(2)}</span>
                            <span className="text-sm text-muted-foreground line-through">€{item.originalPrice.toFixed(2)}</span>
                            <Badge variant="destructive" className="text-xs">
                              {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                            </Badge>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center border rounded-lg">
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="px-3 py-1 text-sm font-medium">{item.quantity}</span>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-700">
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                
                {cartItems.length === 0 && (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
                      <p className="text-muted-foreground mb-6">Add some products to your cart to continue shopping</p>
                      <Button variant="hero" size="lg">
                        Continue Shopping
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <Card className="sticky top-8">
                  <CardHeader>
                    <CardTitle>Order Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal ({cartItems.length} item{cartItems.length !== 1 ? 's' : ''})</span>
                        <span>€{subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping</span>
                        <span className="text-green-600 font-medium">Free</span>
                      </div>
                      {savings > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>You save</span>
                          <span>-€{savings.toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                    
                    <Separator />
                    
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span>€{total.toFixed(2)}</span>
                    </div>

                    <div className="space-y-3 pt-4">
                      <Button variant="hero" size="lg" className="w-full">
                        Proceed to Checkout
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                      <Button variant="outline" className="w-full">
                        Continue Shopping
                      </Button>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                      <p className="text-sm text-green-800">
                        <strong>Free worldwide shipping</strong> on all orders
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                      <p className="text-sm text-blue-800">
                        <strong>30-day money-back guarantee</strong> on all products
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}