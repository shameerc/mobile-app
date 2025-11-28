import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Layout } from "../components/Layout";
import { motion } from "framer-motion";
import { ChevronLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Signup() {
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Fake API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: "Account created!",
        description: "Welcome to Nexus.",
      });
      setLocation("/home");
    }, 1500);
  };

  return (
    <Layout className="bg-background">
      <div className="flex flex-col h-full p-6 safe-area-top">
        {/* Header */}
        <div className="flex items-center mb-6 pt-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full -ml-2 hover:bg-gray-100">
              <ChevronLeft className="h-6 w-6" />
            </Button>
          </Link>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold mb-2 text-foreground">Create Account</h1>
          <p className="text-muted-foreground mb-8 text-lg">Join the future today</p>

          <form onSubmit={handleSignup} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/70 font-medium">Full Name</Label>
              <Input 
                id="name" 
                placeholder="John Doe"
                className="input-native bg-gray-50 border-transparent focus:bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/70 font-medium">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="hello@example.com"
                className="input-native bg-gray-50 border-transparent focus:bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground/70 font-medium">Password</Label>
              <Input 
                id="password" 
                type="password" 
                className="input-native bg-gray-50 border-transparent focus:bg-white"
                required
              />
            </div>

             <div className="space-y-2">
              <Label htmlFor="confirm" className="text-foreground/70 font-medium">Confirm Password</Label>
              <Input 
                id="confirm" 
                type="password" 
                className="input-native bg-gray-50 border-transparent focus:bg-white"
                required
              />
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-lg mt-4 shadow-xl shadow-primary/25 bg-primary hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              ) : (
                "Create Account"
              )}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary font-semibold hover:opacity-80">
                Log in
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
