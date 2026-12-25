import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import UfuqLanding from "./pages/UfuqLanding";
import TashkeelLanding from "./pages/TashkeelLanding";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename="/zyadwael-portfolio-flutter">
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ufuq" element={<UfuqLanding />} />
          <Route path="/ufuq/" element={<UfuqLanding />} />
          <Route path="/tashkeel" element={<TashkeelLanding />} />
          <Route path="/tashkeel/" element={<TashkeelLanding />} />
          <Route path="/work/:id" element={<ProjectDetailPage />} />
          <Route path="/work/:id/" element={<ProjectDetailPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
