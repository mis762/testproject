import Link from "next/link";
import { ArrowLeft, Mail, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { login, magicLink, signup } from "./actions";

export default function LoginPage({
  searchParams
}: {
  searchParams?: Promise<{ error?: string; sent?: string }>;
}) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-4 py-10">
      <div className="w-full max-w-md">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </Button>
        <Card>
          <CardHeader>
            <CardTitle>Login to LiteHRMS</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">
                  Email
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@talwarsons.in"
                  defaultValue="admin@talwarsons.in"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="password">
                  Password
                </label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  defaultValue="Admin@12345"
                  minLength={8}
                />
              </div>
              <div className="grid gap-2">
                <Button formAction={login} className="w-full">
                  Login
                </Button>
                <Button formAction={signup} variant="outline" className="w-full">
                  Create Account
                </Button>
                <Button formAction={magicLink} variant="secondary" className="w-full">
                  <Mail className="h-4 w-4" />
                  Send Magic Link
                </Button>
              </div>
            </form>
            <div className="mt-5 rounded-md border bg-muted p-3 text-sm text-muted-foreground">
              <WandSparkles className="mb-2 h-4 w-4 text-primary" />
              Demo login works until Supabase keys are added. Use admin@talwarsons.in and
              Admin@12345.
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
