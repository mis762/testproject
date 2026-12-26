import Link from "next/link";
import { ArrowLeft, Download, Plus, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AttendanceClock } from "@/components/attendance-clock";
import { stats } from "@/lib/hrms-data";

const employees = [
  ["Anita Sharma", "HR Admin", "Present", "Payroll ready"],
  ["Rahul Mehta", "Sales Manager", "On field", "2 approvals"],
  ["Meera Iyer", "Accounts", "Late", "TDS review"],
  ["Vikram Singh", "Operations", "Leave", "Sick leave"]
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Link>
            </Button>
            <div>
              <p className="text-sm text-muted-foreground">Talwarsons HRMS</p>
              <h1 className="text-xl font-semibold">Operations Dashboard</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button>
              <UserPlus className="h-4 w-4" />
              Add Employee
            </Button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="p-5">
                <div className="flex justify-between">
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{stat.detail}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle>Employee Snapshot</CardTitle>
              <Button variant="outline" size="sm">
                <Plus className="h-4 w-4" />
                Department
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-hidden rounded-lg border">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-medium">Employee</th>
                      <th className="px-4 py-3 font-medium">Role</th>
                      <th className="px-4 py-3 font-medium">Attendance</th>
                      <th className="px-4 py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y bg-white">
                    {employees.map(([name, role, attendance, action]) => (
                      <tr key={name}>
                        <td className="px-4 py-4 font-medium">{name}</td>
                        <td className="px-4 py-4 text-muted-foreground">{role}</td>
                        <td className="px-4 py-4">{attendance}</td>
                        <td className="px-4 py-4 text-muted-foreground">{action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6">
            <AttendanceClock />

            <Card>
              <CardHeader>
                <CardTitle>Today</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  ["09:28", "Late mark review for Accounts team"],
                  ["11:00", "Manager approval queue due"],
                  ["14:30", "Payroll validation for April cycle"],
                  ["17:45", "Attendance selfie bucket audit"]
                ].map(([time, label]) => (
                  <div key={time} className="flex gap-3 rounded-md border p-3">
                    <span className="w-12 text-sm font-semibold text-primary">{time}</span>
                    <span className="text-sm text-muted-foreground">{label}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
