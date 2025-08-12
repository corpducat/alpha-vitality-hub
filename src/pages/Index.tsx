import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LatestArticles } from "@/components/LatestArticles";
import { TopProducts } from "@/components/TopProducts";
import { WeeklyTips } from "@/components/WeeklyTips";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <LatestArticles />
        <TopProducts />
        <WeeklyTips />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
