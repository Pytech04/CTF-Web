import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Code, Flag } from "lucide-react";

export default function Instructions() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <Shield className="w-10 h-10 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-foreground">
            CTF Security Challenge
          </h1>
          <p className="text-lg text-muted-foreground">
            Client-Side Authentication Bypass
          </p>
          <Badge variant="secondary" className="text-xs font-medium uppercase tracking-wide">
            Difficulty: Beginner
          </Badge>
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Challenge Objective
              </h2>
              <p className="text-base text-foreground/80 leading-relaxed">
                This challenge demonstrates a critical security vulnerability: client-side authentication.
                Your mission is to bypass the login page and capture the hidden flag.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                <Code className="w-5 h-5 text-primary" />
                What You'll Learn
              </h3>
              <ul className="space-y-3 text-foreground/80">
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">1.</span>
                  <span>Why client-side validation is insecure</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">2.</span>
                  <span>How to use browser Developer Tools for security testing</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-semibold">3.</span>
                  <span>Understanding OWASP A07:2021 - Identification and Authentication Failures</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" />
                Your Mission
              </h3>
              <div className="bg-muted p-4 rounded-lg space-y-2">
                <p className="text-foreground/80">
                  Access the login page and find a way to bypass the authentication without knowing the correct credentials.
                </p>
                <p className="text-sm text-muted-foreground italic">
                  Hint: Everything happens in your browser...
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-foreground flex items-center gap-2">
                <Flag className="w-5 h-5 text-primary" />
                Success Criteria
              </h3>
              <p className="text-foreground/80">
                Successfully bypass the login to reveal the flag in the format: <code className="font-mono bg-muted px-2 py-1 rounded text-sm">FLAG{"{...}"}</code>
              </p>
            </div>
          </div>
        </Card>

        <div className="flex justify-center">
          <Link href="/login">
            <Button size="lg" className="px-8" data-testid="button-start-challenge">
              Start Challenge
            </Button>
          </Link>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Educational purposes only • Demonstrates common security vulnerabilities
          </p>
        </div>
      </div>
    </div>
  );
}
