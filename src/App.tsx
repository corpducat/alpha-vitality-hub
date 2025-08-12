import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Education from "./pages/Education";
import News from "./pages/News";
import Shop from "./pages/Shop";
import Methods from "./pages/Methods";
import Intimacy from "./pages/Intimacy";
import Courses from "./pages/Courses";
import Forum from "./pages/Forum";
import ProductPage from "./pages/ProductPage";
import VitalityComplex from "./pages/VitalityComplex";
import TestosteroneBooster from "./pages/TestosteroneBooster";
import EnergyStamina from "./pages/EnergyStamina";
import Cart from "./pages/Cart";
import SignSubscribe from "./pages/SignSubscribe";
import FreeGuide from "./pages/FreeGuide";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/education" element={<Education />} />
          <Route path="/news" element={<News />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/methods" element={<Methods />} />
          <Route path="/intimacy" element={<Intimacy />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/forum" element={<Forum />} />
          <Route path="/product/themra-epimedium-macun" element={<ProductPage />} />
          <Route path="/product/vitality-complex" element={<VitalityComplex />} />
          <Route path="/product/testosterone-booster" element={<TestosteroneBooster />} />
          <Route path="/product/energy-stamina" element={<EnergyStamina />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/sign-subscribe" element={<SignSubscribe />} />
          <Route path="/free-guide" element={<FreeGuide />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
