import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";

// Public Pages
import Home from "@/pages/Home";
import Booking from "@/pages/Booking";
import Login from "@/pages/Login";
import Services from "@/pages/Home"; // Reuse home for now, or create separate if time
import Contact from "@/pages/Home"; // Reuse home for now

// Protected Pages
import DashboardOverview from "@/pages/dashboard/Overview";
import DashboardAppointments from "@/pages/dashboard/Appointments";
import DashboardCustomers from "@/pages/dashboard/Customers";
import NotFound from "@/pages/not-found";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/services" component={Home} /> 
      <Route path="/contact" component={Home} />
      <Route path="/booking" component={Booking} />
      <Route path="/login" component={Login} />
      
      {/* Protected Routes */}
      <Route path="/dashboard">
        <ProtectedRoute component={DashboardOverview} />
      </Route>
      <Route path="/dashboard/appointments">
        <ProtectedRoute component={DashboardAppointments} />
      </Route>
      <Route path="/dashboard/customers">
        <ProtectedRoute component={DashboardCustomers} />
      </Route>
      {/* Fallback for other dashboard routes to overview for now */}
      <Route path="/dashboard/:any*">
        <ProtectedRoute component={DashboardOverview} />
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
