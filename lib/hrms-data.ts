import {
  BadgeIndianRupee,
  BriefcaseBusiness,
  Building2,
  CalendarCheck,
  ClipboardList,
  Clock3,
  FileText,
  ShieldCheck,
  UsersRound
} from "lucide-react";

export const stats = [
  { label: "Employees", value: "128", detail: "12 joined this quarter", icon: UsersRound },
  { label: "Present today", value: "94", detail: "8 late marks detected", icon: Clock3 },
  { label: "Leave pending", value: "17", detail: "6 need manager action", icon: CalendarCheck },
  { label: "Payroll run", value: "Rs 42.8L", detail: "April cycle ready", icon: BadgeIndianRupee }
];

export const modules = [
  {
    name: "Employee Management",
    icon: BriefcaseBusiness,
    items: ["Profiles", "Departments", "Designations", "Company access"]
  },
  {
    name: "Attendance",
    icon: Clock3,
    items: ["Clock in/out", "Geo radius", "Selfie proof", "Work hours"]
  },
  {
    name: "Leave",
    icon: ClipboardList,
    items: ["Balances", "Half day", "Paid leave", "Sick leave"]
  },
  {
    name: "Payroll India",
    icon: BadgeIndianRupee,
    items: ["PF", "ESIC", "TDS", "Professional tax"]
  },
  {
    name: "Documents",
    icon: FileText,
    items: ["Aadhaar", "PAN", "Bank passbook", "Offer letters"]
  },
  {
    name: "Reports",
    icon: Building2,
    items: ["Attendance", "Payroll", "Leave", "Excel/PDF export"]
  }
];

export const roles = [
  { role: "Super Admin", scope: "Platform companies and billing-ready controls" },
  { role: "Admin", scope: "Company employees, payroll, reports, approvals" },
  { role: "Manager", scope: "Team attendance and leave approvals" },
  { role: "Employee", scope: "Self service attendance, leave, payslips, documents" }
];

export const securityItems = [
  "Supabase Auth with email/password and magic links",
  "JWT verified by server proxy with cookie sessions",
  "Row Level Security per company, manager team, and employee owner",
  "Private storage buckets for employee documents, selfies, and salary slips"
];

export const deploymentItems = [
  "Vercel free tier for Next.js frontend",
  "Supabase PostgreSQL, Auth, Storage, and Edge Functions",
  "Estimated cost: Rs 0/month for low-scale usage",
  "Environment variables kept outside Git"
];

export const complianceItems = [
  "PF, ESIC, professional tax, TDS, bonus, and overtime fields",
  "Payroll tables separate processed salary runs from employee master data",
  "Attendance rules include 200 meter office radius, photo, and GPS checks",
  "Excluded: mobile app, AI features, biometric device integration, face recognition"
];

export const shieldIcon = ShieldCheck;
