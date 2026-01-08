import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SqlInjection from "./pages/SqlInjection";
import Xss from "./pages/Xss";
import Clickjacking from "./pages/Clickjacking";
import CommandInjection from "./pages/CommandInjection";
import Csrf from "./pages/Csrf";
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
          <Route path="/sql-injection" element={<SqlInjection />} />
          <Route path="/xss" element={<Xss />} />
          <Route path="/clickjacking" element={<Clickjacking />} />
          <Route path="/command-injection" element={<CommandInjection />} />
          <Route path="/csrf" element={<Csrf />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
