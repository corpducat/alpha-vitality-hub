import { ArrowRight, Shield, Zap, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Фон */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/6deeae3b-927b-47cf-9654-34e15f687287.png" 
          alt="Men's Health and Vitality" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-transparent"></div>
      </div>

      {/* Контент */}
      <div className="relative container">
        <div className="max-w-2xl">
          <div className="space-y-6">
            {/* Бейдж */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold/10 border border-gold/20 text-gold-dark text-sm font-medium">
              <Zap className="h-4 w-4 mr-2" />
              Boost Your Vitality & Confidence
            </div>

            {/* Заголовок */}
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Reclaim Your 
              <span className="text-gold"> Strength</span>
            </h1>

            {/* Описание */}
            <p className="text-xl text-white/80 leading-relaxed">
              Science-backed methods to enhance men's health, vitality and intimate life quality. 
              Join a community of men who prioritize their wellbeing.
            </p>

            {/* Преимущества */}
            <div className="flex flex-wrap gap-6 text-white/70">
              <div className="flex items-center">
                <Shield className="h-5 w-5 mr-2 text-gold" />
                <span>Science-Based</span>
              </div>
              <div className="flex items-center">
                <Heart className="h-5 w-5 mr-2 text-gold" />
                <span>Confidential</span>
              </div>
              <div className="flex items-center">
                <Zap className="h-5 w-5 mr-2 text-gold" />
                <span>Results</span>
              </div>
            </div>

            {/* Кнопки */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="gold" size="lg" className="text-lg px-8">
                Get Free Guide
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              <Button variant="hero" size="lg" className="text-lg px-8">
                Learn More
              </Button>
            </div>

            {/* Статистика */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold text-gold">15,000+</div>
                <div className="text-sm text-white/70">Satisfied Clients</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">98%</div>
                <div className="text-sm text-white/70">Positive Reviews</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gold">5</div>
                <div className="text-sm text-white/70">Years Experience</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}