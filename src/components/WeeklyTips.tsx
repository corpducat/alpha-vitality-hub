import { Lightbulb, Calendar, ArrowRight, Target, Brain, Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const tips = [
  {
    icon: Target,
    title: "Kegel Exercises",
    description: "Daily exercises to strengthen pelvic floor muscles improve control and endurance.",
    difficulty: "Easy",
    time: "10 min/day"
  },
  {
    icon: Brain,
    title: "Meditation & Breathing",
    description: "Deep breathing techniques reduce stress and improve blood circulation.",
    difficulty: "Medium",
    time: "15 min/day"
  },
  {
    icon: Dumbbell,
    title: "Cardio Workouts",
    description: "Regular cardio exercises improve cardiovascular system and vitality.",
    difficulty: "Medium",
    time: "30 min/3x week"
  }
];

export function WeeklyTips() {
  return (
    <section className="py-24 bg-gradient-dark">
      <div className="container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold/20 border border-gold/30 text-gold mb-6">
            <Calendar className="h-4 w-4 mr-2" />
            Weekly Tips
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Practical Tips for Daily Application
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Simple and effective techniques you can implement today
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {tips.map((tip, index) => (
            <Card key={index} className="bg-white/5 border-white/10 hover:bg-white/10 transition-smooth group">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center mb-4 group-hover:scale-110 transition-spring">
                  <tip.icon className="h-8 w-8 text-graphite-dark" />
                </div>
                <CardTitle className="text-white text-lg">
                  {tip.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center">
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  {tip.description}
                </p>
                
                <div className="flex justify-center space-x-4 text-xs text-white/50 mb-4">
                  <div className="flex items-center">
                    <Target className="h-3 w-3 mr-1" />
                    {tip.difficulty}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {tip.time}
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full text-white border-white/20 hover:bg-white/10">
                  Try It
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8 max-w-2xl mx-auto">
            <Lightbulb className="h-12 w-12 text-gold mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">
              Want to receive weekly tips?
            </h3>
            <p className="text-white/70 mb-6">
              Subscribe to our newsletter and get personalized recommendations every week
            </p>
            <Button variant="gold" size="lg">
              Subscribe for Free
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}