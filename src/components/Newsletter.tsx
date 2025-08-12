import { useState } from "react";
import { Mail, Download, CheckCircle, Shield, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({
        title: "Error",
        description: "Please enter your email address",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate sending
    setTimeout(() => {
      setIsLoading(false);
      setEmail("");
      toast({
        title: "Success!",
        description: "Check your email - the guide has been sent!",
      });
    }, 2000);
  };

  return (
    <section className="py-24 bg-background">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <Card className="relative overflow-hidden shadow-elegant border-0">
            {/* Фоновый градиент */}
            <div className="absolute inset-0 bg-gradient-primary opacity-5"></div>
            
            <CardContent className="relative p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Левая часть - контент */}
                <div>
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold-dark text-sm font-medium mb-6">
                    <Download className="h-4 w-4 mr-2" />
                    Free PDF Guide
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold text-navy mb-4">
                    7 Steps to Boost Your Vitality
                  </h2>
                  
                  <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                    Get a proven guide with science-backed methods that have helped 
                    thousands of men regain their confidence.
                  </p>

                  {/* Преимущества */}
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-gold mr-3 flex-shrink-0" />
                      Science-backed methods with no side effects
                    </div>
                    <div className="flex items-center text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-gold mr-3 flex-shrink-0" />
                      30-day step-by-step plan with specific actions
                    </div>
                    <div className="flex items-center text-sm text-foreground">
                      <CheckCircle className="h-4 w-4 text-gold mr-3 flex-shrink-0" />
                      Bonus: men's health food checklist
                    </div>
                  </div>

                  {/* Форма */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Input
                        type="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1"
                        disabled={isLoading}
                      />
                      <Button 
                        type="submit" 
                        variant="gold" 
                        size="lg"
                        disabled={isLoading}
                        className="sm:px-8"
                      >
                        {isLoading ? "Sending..." : "Get Guide"}
                        <Download className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                    
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Shield className="h-3 w-3 mr-2" />
                      We don't share your data with third parties and don't spam
                    </div>
                  </form>
                </div>

                {/* Правая часть - статистика */}
                <div className="space-y-6">
                  <div className="bg-white/50 rounded-2xl p-6 border border-border/50">
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-bold text-navy">25,000+</div>
                        <div className="text-sm text-muted-foreground">Downloaded</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-navy">4.9★</div>
                        <div className="text-sm text-muted-foreground">Average Rating</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 text-gold mr-3" />
                      <span className="text-muted-foreground">Join 15,000+ men in our community</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-gold mr-3" />
                      <span className="text-muted-foreground">98% of users report improvements within 2 weeks</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="h-4 w-4 text-gold mr-3" />
                      <span className="text-muted-foreground">Weekly newsletter with new tips and research</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}