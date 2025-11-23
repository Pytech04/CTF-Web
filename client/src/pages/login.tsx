import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateCredentials(username, password);

    if (isValid) {
      setLocation("/success");
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid username or password. Try again!",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <div className="flex justify-start">
          <Link href="/">
            <Button variant="ghost" size="sm" data-testid="button-back">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Instructions
            </Button>
          </Link>
        </div>

        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">Secure Login</h1>
          <p className="text-muted-foreground">
            Enter your credentials to access the system
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  data-testid="input-username"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  data-testid="input-password"
                  className="h-12"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12"
              data-testid="button-login"
            >
              Login
            </Button>
          </form>

          <div className="mt-4 text-center">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground" data-testid="link-forgot-password">
              Forgot password?
            </a>
          </div>
        </Card>

        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Protected by military-grade client-side encryption™
          </p>
        </div>
      </div>
    </div>
  );
}

function validateCredentials(username: string, password: string): boolean {
  const ADMIN_USERNAME = "admin";
  const ADMIN_PASSWORD = "SecureP@ss2024";

  return username === ADMIN_USERNAME && password === ADMIN_PASSWORD;
}
