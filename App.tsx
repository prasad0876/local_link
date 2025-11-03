import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MapView from "./pages/MapView";
import ProviderProfile from "./pages/ProviderProfile";
import Booking from "./pages/Booking";
import BookingConfirmed from "./pages/BookingConfirmed";
import Profile from "./pages/Profile";
import Placeholder from "./pages/Placeholder";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/map" element={<MapView />} />
          <Route path="/provider/:id" element={<ProviderProfile />} />
          <Route path="/booking/:providerId" element={<Booking />} />
          <Route
            path="/booking-confirmed/:bookingId"
            element={<BookingConfirmed />}
          />
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/chat/:id"
            element={
              <Placeholder
                title="Chat with Provider"
                description="Real-time messaging with your service provider."
              />
            }
          />
          <Route
            path="/become-provider"
            element={
              <Placeholder
                title="Become a Provider"
                description="Join our network of trusted professionals and start earning."
              />
            }
          />
          <Route
            path="/signin"
            element={
              <Placeholder
                title="Sign In"
                description="Log in to your LocalLink account."
              />
            }
          />
          <Route
            path="/signup"
            element={
              <Placeholder
                title="Create Account"
                description="Sign up for LocalLink and get started."
              />
            }
          />
          <Route
            path="/about"
            element={
              <Placeholder
                title="About LocalLink"
                description="Learn more about our mission and values."
              />
            }
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

const initializeApp = () => {
  const container = document.getElementById("root");
  if (!container) return;

  // Use window to persist across HMR reloads
  if (!(window as any).__LOCALLINK_ROOT__) {
    (window as any).__LOCALLINK_ROOT__ = createRoot(container);
  }

  const root = (window as any).__LOCALLINK_ROOT__;
  root.render(<App />);
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

// Handle HMR updates
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    initializeApp();
  });
}
