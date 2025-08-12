import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MessageCircle, Users, TrendingUp, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const forumCategories = [
  {
    id: 1,
    title: "General Health Discussion",
    description: "Open discussions about men's health topics",
    posts: 1245,
    members: 3500,
    icon: MessageCircle,
    isPrivate: false
  },
  {
    id: 2,
    title: "Success Stories",
    description: "Share your transformation journey",
    posts: 456,
    members: 2100,
    icon: TrendingUp,
    isPrivate: false
  },
  {
    id: 3,
    title: "Expert Q&A",
    description: "Ask questions to certified professionals",
    posts: 789,
    members: 4200,
    icon: Users,
    isPrivate: false
  },
  {
    id: 4,
    title: "Premium Members Only",
    description: "Exclusive discussions for premium members",
    posts: 234,
    members: 850,
    icon: Lock,
    isPrivate: true
  }
];

const recentPosts = [
  {
    id: 1,
    title: "New research on natural enhancement methods",
    author: "Dr. Johnson",
    category: "General Health",
    replies: 24,
    timeAgo: "2 hours ago",
    isPinned: true
  },
  {
    id: 2,
    title: "My 6-month transformation journey",
    author: "HealthSeeker42",
    category: "Success Stories",
    replies: 18,
    timeAgo: "4 hours ago",
    isPinned: false
  },
  {
    id: 3,
    title: "Best practices for stress management",
    author: "WellnessExpert",
    category: "Expert Q&A",
    replies: 32,
    timeAgo: "6 hours ago",
    isPinned: false
  },
  {
    id: 4,
    title: "Advanced techniques discussion",
    author: "ProMember",
    category: "Premium Only",
    replies: 12,
    timeAgo: "8 hours ago",
    isPinned: false
  }
];

export default function Forum() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="py-24 bg-gradient-primary">
          <div className="container text-center text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Community Forum
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Connect with others, share experiences, and get expert advice in our supportive community
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Forum Categories */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Forum Categories</h2>
                <div className="space-y-4">
                  {forumCategories.map((category) => (
                    <Card key={category.id} className="hover:shadow-elegant transition-smooth">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-lg bg-primary/10">
                            <category.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-lg font-semibold">{category.title}</h3>
                              {category.isPrivate && (
                                <Badge variant="outline" className="text-gold border-gold">
                                  Premium
                                </Badge>
                              )}
                            </div>
                            <p className="text-muted-foreground mb-3">{category.description}</p>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span>{category.posts} posts</span>
                              <span>{category.members} members</span>
                            </div>
                          </div>
                          <Button variant="outline">
                            {category.isPrivate ? "Upgrade" : "Enter"}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {recentPosts.map((post) => (
                      <div key={post.id} className="border-b border-border last:border-0 pb-3 last:pb-0">
                        <div className="flex items-start gap-2 mb-1">
                          {post.isPinned && (
                            <Badge variant="outline" className="text-xs">Pinned</Badge>
                          )}
                          <h4 className="text-sm font-medium leading-tight">{post.title}</h4>
                        </div>
                        <div className="text-xs text-muted-foreground space-y-1">
                          <p>by {post.author}</p>
                          <div className="flex items-center justify-between">
                            <span>{post.replies} replies</span>
                            <span>{post.timeAgo}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Members</span>
                      <span className="font-semibold">12,450</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Posts Today</span>
                      <span className="font-semibold">127</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Active Now</span>
                      <span className="font-semibold">89</span>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-primary text-white">
                  <CardContent className="p-6 text-center">
                    <Users className="h-8 w-8 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Join the Community</h3>
                    <p className="text-white/80 text-sm mb-4">
                      Connect with thousands of men on their health journey
                    </p>
                    <Button variant="secondary" className="w-full">
                      Sign Up Free
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}