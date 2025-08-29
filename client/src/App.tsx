import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect, createContext, useContext } from "react";
import AuthPage from "@/pages/auth";
import Dashboard from "@/pages/dashboard";
import CropDetails from "@/pages/crop-details";
import Marketplace from "@/pages/marketplace";
import NotFound from "@/pages/not-found";
import type { User } from "@shared/schema";

interface AuthContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Return a default context instead of throwing error
    return {
      user: null,
      setUser: () => {},
      isLoading: false
    } as AuthContextType;
  }
  return context;
};

function Router() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  // If user is logged in, redirect to dashboard from root
  return (
    <Switch>
      <Route path="/">
        {user ? <Dashboard /> : <AuthPage />}
      </Route>
      <Route path="/dashboard">
        {user ? <Dashboard /> : <AuthPage />}
      </Route>
      <Route path="/crop/:id">
        {user ? <CropDetails /> : <AuthPage />}
      </Route>
      <Route path="/marketplace">
        {user ? <Marketplace /> : <AuthPage />}
      </Route>
      <Route><NotFound /></Route>
    </Switch>
  );
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem("agrinext-user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error parsing saved user:", error);
        localStorage.removeItem("agrinext-user");
      }
    }
    setIsLoading(false);
  }, []);

  const contextValue: AuthContextType = {
    user,
    setUser: (newUser) => {
      setUser(newUser);
      if (newUser) {
        localStorage.setItem("agrinext-user", JSON.stringify(newUser));
      } else {
        localStorage.removeItem("agrinext-user");
      }
    },
    isLoading
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
