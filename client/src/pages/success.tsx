import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle, Copy, Home, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Success() {
  const { toast } = useToast();
  const flag = "FLAG{cl13nt_s1d3_v4l1d4t10n_f41ls}";

  const copyFlag = () => {
    navigator.clipboard.writeText(flag);
    toast({
      title: "Flag Copied!",
      description: "The flag has been copied to your clipboard.",
    });
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">
            Congratulations!
          </h1>
          <p className="text-lg text-muted-foreground">
            You've successfully bypassed the authentication
          </p>
        </div>

        <Card className="p-8 space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-4">
              Your Flag
            </h2>
            <div className="bg-muted p-4 rounded-lg border border-border">
              <div className="flex items-center justify-between gap-4">
                <code className="font-mono text-xl text-foreground break-all" data-testid="text-flag">
                  {flag}
                </code>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={copyFlag}
                  data-testid="button-copy-flag"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              What You Discovered
            </h3>
            <div className="space-y-4 text-foreground/80 leading-relaxed">
              <p>
                This challenge demonstrated a critical security flaw: <strong>client-side authentication</strong>.
              </p>
              
              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-foreground">The Vulnerability:</h4>
                <p className="text-sm">
                  The login credentials were hardcoded directly in the JavaScript code, making them visible to anyone
                  who inspects the page source or uses browser Developer Tools.
                </p>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-foreground">Why It's Dangerous:</h4>
                <ul className="text-sm space-y-1 list-disc list-inside">
                  <li>All JavaScript code is sent to the client's browser</li>
                  <li>Anyone can read, modify, or bypass client-side validation</li>
                  <li>Sensitive data should never be stored in frontend code</li>
                  <li>Authentication MUST happen on the server, not the client</li>
                </ul>
              </div>

              <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                <h4 className="font-semibold text-foreground">The Fix:</h4>
                <p className="text-sm">
                  Always perform authentication on the server-side. The server should validate credentials
                  and return a secure session token. Never trust client-side validation for security decisions.
                </p>
              </div>

              <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
                <p className="text-sm font-medium text-foreground">
                  <strong>OWASP Classification:</strong> A07:2021 - Identification and Authentication Failures
                </p>
              </div>
            </div>
          </div>
        </Card>

        <div className="flex justify-center gap-4">
          <Link href="/">
            <Button variant="outline" data-testid="button-home">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Remember: Always implement security on the server-side!
          </p>
        </div>
      </div>
    </div>
  );
}
