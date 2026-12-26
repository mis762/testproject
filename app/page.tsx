import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Fingerprint,
  MapPin,
  UploadCloud
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  complianceItems,
  deploymentItems,
  modules,
  roles,
  securityItems,
  shieldIcon,
  stats
} from "@/lib/hrms-data";

const ShieldIcon = shieldIcon;

export default function HomePage() {
  return (
    <main className="shell-grid min-h-screen">
      <section className="border-b bg-white/86">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-3 font-semibold">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary text-primary-foreground">
                HR
              </span>
              <span>LiteHRMS India</span>
            </Link>
            <div className="flex items-center gap-2">
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/dashboard">
                  Open Dashboard
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </nav>

          <div className="grid gap-8 py-6 lg:grid-cols-[1fr_420px] lg:items-end">
            <div className="max-w-3xl">
              <Badge className="border-primary/25 bg-primary/10 text-primary">
                Vercel + Supabase free-tier ready
              </Badge>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">
                LiteHRMS India
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-muted-foreground">
                A lightweight web HRMS for Indian businesses with attendance, leave, payroll,
                documents, reports, Supabase Auth, RLS, and private storage.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button size="lg" asChild>
                  <Link href="/dashboard">
                    Review Modules
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/login">Test Auth UI</Link>
                </Button>
              </div>
            </div>

            <Card className="border-secondary/20">
              <CardHeader>
                <CardTitle>Attendance rule set</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4">
                {[
                  { icon: MapPin, label: "Office radius", value: "200 meters" },
                  { icon: UploadCloud, label: "Selfie capture", value: "Required" },
                  { icon: Fingerprint, label: "Device biometrics", value: "Excluded" },
                  { icon: Database, label: "Evidence storage", value: "Supabase buckets" }
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-3 text-sm text-muted-foreground">
                      <item.icon className="h-4 w-4 text-primary" />
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold">{item.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                  </div>
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{stat.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold">Core Modules</h2>
              <Badge className="bg-accent/15 text-secondary">MVP scope</Badge>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {modules.map((module) => (
                <Card key={module.name}>
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center gap-3">
                      <module.icon className="h-5 w-5 text-primary" />
                      {module.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {module.items.map((item) => (
                        <Badge key={item} className="bg-muted text-muted-foreground">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldIcon className="h-5 w-5 text-primary" />
                  Security Model
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {securityItems.map((item) => (
                  <p key={item} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </p>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Roles</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {roles.map((item) => (
                  <div key={item.role} className="rounded-md border p-3">
                    <p className="text-sm font-semibold">{item.role}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.scope}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <InfoCard title="Deployment" items={deploymentItems} />
          <InfoCard title="India Payroll and Compliance" items={complianceItems} />
        </div>
      </section>
    </main>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item) => (
          <p key={item} className="flex gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            {item}
          </p>
        ))}
      </CardContent>
    </Card>
  );
}
