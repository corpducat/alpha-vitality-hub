import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PlayCircle, Users, Award, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const courses = [
  {
    id: 1,
    title: "Complete Men's Health Mastery",
    instructor: "Dr. Michael Johnson",
    description: "Comprehensive course covering all aspects of male health and vitality enhancement",
    duration: "8 weeks",
    lessons: 24,
    students: 1250,
    rating: 4.9,
    price: "€199",
    level: "Beginner to Advanced",
    featured: true
  },
  {
    id: 2,
    title: "Natural Enhancement Techniques",
    instructor: "Prof. Sarah Williams",
    description: "Learn proven natural methods for enhancing male performance and confidence",
    duration: "6 weeks",
    lessons: 18,
    students: 890,
    rating: 4.8,
    price: "€149",
    level: "Intermediate",
    featured: false
  },
  {
    id: 3,
    title: "Confidence & Mental Strength",
    instructor: "Dr. Robert Chen",
    description: "Build unshakeable confidence and mental resilience for all areas of life",
    duration: "4 weeks",
    lessons: 12,
    students: 650,
    rating: 4.7,
    price: "€99",
    level: "Beginner",
    featured: false
  },
  {
    id: 4,
    title: "Advanced Performance Optimization",
    instructor: "Dr. Maria Rodriguez",
    description: "Advanced strategies for peak performance and long-term health optimization",
    duration: "10 weeks",
    lessons: 30,
    students: 420,
    rating: 4.9,
    price: "€299",
    level: "Advanced",
    featured: false
  }
];

export default function Courses() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Expert Courses
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Learn from leading experts with our comprehensive courses designed to transform your health and confidence
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-8">
              {courses.map((course) => (
                <Card key={course.id} className={`hover:shadow-elegant transition-smooth ${
                  course.featured ? "ring-2 ring-gold shadow-lg" : ""
                }`}>
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        {course.featured && (
                          <Badge className="bg-gold text-navy mb-2">Featured Course</Badge>
                        )}
                        <CardTitle className="text-xl mb-2">{course.title}</CardTitle>
                        <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">{course.price}</p>
                        <p className="text-xs text-muted-foreground">{course.level}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">{course.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="flex flex-col items-center">
                        <Clock className="h-5 w-5 text-primary mb-1" />
                        <p className="text-sm font-medium">{course.duration}</p>
                        <p className="text-xs text-muted-foreground">Duration</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <PlayCircle className="h-5 w-5 text-primary mb-1" />
                        <p className="text-sm font-medium">{course.lessons}</p>
                        <p className="text-xs text-muted-foreground">Lessons</p>
                      </div>
                      <div className="flex flex-col items-center">
                        <Users className="h-5 w-5 text-primary mb-1" />
                        <p className="text-sm font-medium">{course.students}</p>
                        <p className="text-xs text-muted-foreground">Students</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-gold" />
                        <span className="text-sm font-medium">{course.rating} Rating</span>
                      </div>
                      <Badge variant="outline">Certificate Included</Badge>
                    </div>

                    <Button 
                      variant={course.featured ? "hero" : "outline"} 
                      className="w-full"
                    >
                      Enroll Now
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
              <Award className="h-12 w-12 text-gold mx-auto mb-6" />
              <h2 className="text-3xl font-bold mb-4">Why Choose Our Courses?</h2>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <PlayCircle className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Expert Instructors</h3>
                  <p className="text-sm text-muted-foreground">Learn from certified professionals with years of experience</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Community Support</h3>
                  <p className="text-sm text-muted-foreground">Join a supportive community of like-minded individuals</p>
                </div>
                <div className="text-center">
                  <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Certification</h3>
                  <p className="text-sm text-muted-foreground">Receive a certificate upon successful completion</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}