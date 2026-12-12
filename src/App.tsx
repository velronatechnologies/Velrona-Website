import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Culture from "./pages/Culture";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import ContentPage from "./pages/ContentPage";
import InitiativesPage from "./pages/InitiativesPage";
import PostDetail from "./pages/PostDetail";
import InvestorSignPage from "./pages/InvestorSignPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin@velrona" element={<Admin />} />
          <Route path="/admin%40velrona" element={<Admin />} />
          <Route path="/admin-velrona" element={<Admin />} />
          <Route path="/community/csr" element={<InitiativesPage type="csr" />} />
          <Route path="/community/non-csr" element={<InitiativesPage type="non-csr" />} />
          <Route path="/press-release" element={<ContentPage title="Press Release" category="press" description="Making an Impact: Velrona Group’s Commitment to Create a Better World Together" />} />
          <Route path="/investors" element={<ContentPage title="Investors" category="investors" />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="/sign/:id" element={<InvestorSignPage />} />
          <Route path="/investor-sign/:id" element={<InvestorSignPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
