import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  Home,
  IdCard,
  Landmark,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Upload,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import "./styles.css";
import logoUrl from "../LOGO.jpeg";
import meetingUrl from "../img.jpeg";

const schemes = [
  {
    id: "funeral",
    name: "Sarpanch Antyeshti Sahayata Yojana",
    hindi: "Sarpanch Antyeshti Sahayata Yojana",
    summary: "Funeral assistance support for eligible families after a death in the household.",
    benefit: "Financial assistance after document verification",
    fields: ["Applicant Name", "Relation with Deceased", "Deceased Name", "Death Date", "Death Certificate No.", "Bank Account Number"],
    documents: ["Death certificate", "Applicant Aadhaar", "Samagra ID", "Bank passbook"],
  },
  {
    id: "girl-child",
    name: "Sarpanch Kanya Vandana Yojana",
    hindi: "Sarpanch Kanya Vandana Yojana",
    summary: "Girl child birth benefit scheme for eligible families in the Gram Panchayat.",
    benefit: "Support for newborn girl child welfare",
    fields: ["Mother Name", "Father Name", "Child Name", "Birth Date", "Birth Certificate No.", "Bank Account Number"],
    documents: ["Birth certificate", "Parents Aadhaar", "Samagra ID", "Bank passbook"],
  },
];

const stats = [
  ["2", "Active Schemes"],
  ["5", "Approval Stages"],
  ["24x7", "Online Tracking"],
  ["100%", "Digital Receipt"],
];

const steps = ["Register", "Complete Profile", "Apply Scheme", "Upload Documents", "Track Approval"];

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Button({ children, variant = "primary", className = "", type = "button", ...props }) {
  const styles =
    variant === "light"
      ? "bg-white text-primary hover:bg-slate-50"
      : variant === "outline"
        ? "border border-primary/20 bg-white text-primary hover:bg-primary hover:text-white"
        : variant === "ghost"
          ? "bg-transparent text-slate-700 hover:bg-slate-100"
          : "bg-primary text-white hover:bg-blue-800";
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Field({ label, type = "text", placeholder }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
      {label}
      <input
        type={type}
        placeholder={placeholder || label}
        className="h-11 rounded-md border border-slate-200 bg-white px-3 text-sm outline-none ring-primary/20 transition placeholder:text-slate-400 focus:border-primary focus:ring-4"
      />
    </label>
  );
}

function Header({ view, isLoggedIn, onNavigate, onLogin, onLogout, onApply }) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-3 text-left">
          <img src={logoUrl} alt="Panchayat logo" className="size-12 rounded-full border border-blue-100" />
          <div>
            <p className="text-base font-bold text-ink">Gram Panchayat Portal</p>
            <p className="text-xs font-medium text-slate-500">Citizen Services Demo</p>
          </div>
        </button>
        <nav className="hidden items-center gap-2 text-sm font-semibold text-slate-600 md:flex">
          {[
            ["home", "Home"],
            ["schemes", "Schemes"],
            ["register", "Register"],
            ["track", "Track"],
            ["admin", "Admin"],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`rounded-md px-3 py-2 transition ${view === key ? "bg-blue-50 text-primary" : "hover:bg-slate-100"}`}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <>
              <Button variant="outline" className="hidden sm:inline-flex" onClick={() => onNavigate("dashboard")}>
                <LayoutDashboard size={16} /> Dashboard
              </Button>
              <Button variant="ghost" className="hidden sm:inline-flex" onClick={onLogout}>
                <LogOut size={16} /> Logout
              </Button>
            </>
          ) : (
            <Button variant="outline" className="hidden sm:inline-flex" onClick={onLogin}>
              <LockKeyhole size={16} /> Login
            </Button>
          )}
          <Button onClick={onApply}>
            Apply Now <ArrowRight size={16} />
          </Button>
          <button className="inline-flex size-11 items-center justify-center rounded-md border border-slate-200 text-slate-700 md:hidden" aria-label="Open menu">
            <Menu size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero({ onRegister, onApply }) {
  return (
    <section className="relative min-h-[660px] overflow-hidden bg-ink text-white">
      <img src={meetingUrl} alt="Gram Panchayat meeting" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/88 via-slate-900/68 to-slate-900/20" />
      <div className="relative mx-auto grid min-h-[660px] max-w-7xl content-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-md bg-white/12 px-3 py-2 text-sm font-semibold backdrop-blur">
            <Landmark size={17} /> Digital Gram Panchayat Services
          </div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">Gram Panchayat Citizen Portal</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">
            Register once, apply for Panchayat welfare services, upload documents, and track every approval stage from one simple public portal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="light" onClick={onRegister}>
              <UserPlus size={18} /> Register Citizen
            </Button>
            <Button className="bg-civic hover:bg-green-700" onClick={onApply}>
              <ClipboardCheck size={18} /> Start Application
            </Button>
          </div>
        </div>
        <div className="grid content-end">
          <div className="grid gap-3 rounded-lg border border-white/15 bg-white/12 p-4 backdrop-blur-md sm:grid-cols-2">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-md bg-white/95 p-4 text-ink">
                <p className="text-3xl font-bold text-primary">{value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LoginPage({ onLogin, onRegister }) {
  return (
    <section className="bg-paper py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="rounded-lg bg-primary p-8 text-white shadow-soft">
          <img src={logoUrl} alt="" className="size-16 rounded-full bg-white p-1" />
          <h1 className="mt-8 text-3xl font-bold">Citizen Login</h1>
          <p className="mt-4 leading-7 text-blue-50">
            This is a frontend demo. Enter any mobile number and password, then click login to open the user dashboard.
          </p>
          <div className="mt-8 grid gap-3">
            <div className="rounded-md bg-white/12 p-4">
              <p className="text-sm font-bold">Demo Flow</p>
              <p className="mt-1 text-sm text-blue-50">Login to Dashboard to Apply New Scheme and Track Status</p>
            </div>
          </div>
        </div>
        <form
          className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Secure Access</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">Login to your account</h2>
          <div className="mt-6 grid gap-4">
            <Field label="Mobile Number" placeholder="98765 43210" />
            <Field label="Password" type="password" placeholder="Enter password" />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <button type="button" className="font-bold text-primary">Login with OTP</button>
            <button type="button" className="font-bold text-primary">Forgot Password?</button>
          </div>
          <Button type="submit" className="mt-6 w-full">
            <LockKeyhole size={17} /> Login and Open Dashboard
          </Button>
          <Button variant="outline" className="mt-3 w-full" onClick={onRegister}>
            <UserPlus size={17} /> New Citizen Registration
          </Button>
        </form>
      </div>
    </section>
  );
}

function Schemes({ onApply }) {
  return (
    <section className="bg-paper py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-civic">Online Schemes</p>
            <h2 className="mt-2 text-3xl font-bold text-ink">Apply for active Panchayat services</h2>
          </div>
          <Button variant="outline" onClick={() => onApply(schemes[0])}>
            <FileText size={17} /> Open Application Form
          </Button>
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {schemes.map((scheme) => (
            <article key={scheme.id} className="rounded-lg border border-slate-200 bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-ink">{scheme.hindi}</h3>
                  <p className="mt-1 text-sm font-semibold text-primary">{scheme.name}</p>
                </div>
                <span className="rounded-md bg-green-50 px-3 py-1 text-xs font-bold text-civic">Open</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">{scheme.summary}</p>
              <div className="mt-5 rounded-md bg-blue-50 p-4">
                <p className="text-sm font-bold text-primary">Benefit</p>
                <p className="mt-1 text-sm text-slate-700">{scheme.benefit}</p>
              </div>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {scheme.documents.map((doc) => (
                  <div key={doc} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 size={16} className="text-civic" /> {doc}
                  </div>
                ))}
              </div>
              <Button className="mt-6 w-full" onClick={() => onApply(scheme)}>
                Apply for Scheme <ArrowRight size={16} />
              </Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Registration({ onLogin }) {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Citizen Registration</p>
          <h2 className="mt-2 text-3xl font-bold text-ink">One profile for all services</h2>
          <p className="mt-4 leading-7 text-slate-600">
            This demo captures the key profile, identity, address, and upload fields needed before a citizen submits a welfare application.
          </p>
          <div className="mt-6 grid gap-3">
            {steps.map((step, index) => (
              <div key={step} className="flex items-center gap-3 rounded-md border border-slate-200 p-3">
                <span className="grid size-8 place-items-center rounded-md bg-primary text-sm font-bold text-white">{index + 1}</span>
                <span className="font-semibold text-slate-700">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <form
          className="rounded-lg border border-slate-200 bg-paper p-5 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            onLogin();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" />
            <Field label="Father / Husband Name" />
            <Field label="Mobile Number" />
            <Field label="Email Address" type="email" />
            <Field label="Aadhaar Number" />
            <Field label="Samagra ID" />
            <Field label="Village" />
            <Field label="Pincode" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {["Photo", "Aadhaar", "Signature"].map((item) => (
              <label key={item} className="grid min-h-28 cursor-pointer place-items-center rounded-md border border-dashed border-slate-300 bg-white p-3 text-center text-sm font-semibold text-slate-600">
                <Upload size={22} className="mb-2 text-primary" />
                Upload {item}
                <input type="file" className="sr-only" />
              </label>
            ))}
          </div>
          <Button type="submit" className="mt-5 w-full">
            Create Profile and Open Dashboard <ShieldCheck size={17} />
          </Button>
        </form>
      </div>
    </section>
  );
}

function Dashboard({ onApply, onTrack }) {
  const tiles = [
    ["Pending", "03", "text-amber-600"],
    ["Approved", "12", "text-green-600"],
    ["Rejected", "01", "text-red-600"],
    ["Receipts", "08", "text-blue-700"],
  ];
  return (
    <section className="bg-paper py-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="grid size-12 place-items-center rounded-full bg-blue-50 text-primary">
              <User size={24} />
            </div>
            <div>
              <p className="font-bold text-ink">Himanshu</p>
              <p className="text-xs font-semibold text-slate-500">Citizen ID: CTZ-2026-018</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2">
            {["Dashboard", "My Applications", "Documents", "Profile", "Support"].map((item) => (
              <button key={item} className="rounded-md px-3 py-2 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100">
                {item}
              </button>
            ))}
          </div>
        </aside>
        <div className="grid gap-6">
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-civic">Citizen Dashboard</p>
                <h2 className="mt-1 text-2xl font-bold text-ink">Welcome back, Himanshu</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => onApply(schemes[0])}>
                  <LayoutDashboard size={17} /> Apply New Scheme
                </Button>
                <Button variant="outline" onClick={onTrack}>
                  <Search size={17} /> Track Application
                </Button>
              </div>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {tiles.map(([label, value, color]) => (
                <div key={label} className="rounded-md border border-slate-200 bg-paper p-4">
                  <p className={`text-3xl font-bold ${color}`}>{value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{label} Applications</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
            <h3 className="text-lg font-bold text-ink">Your Applications</h3>
            <div className="mt-4 overflow-hidden rounded-md border border-slate-200">
              {[
                ["ANT-2026-0048", "Funeral Assistance", "Under Secretary Verification"],
                ["KAN-2026-0017", "Girl Child Scheme", "Sarpanch Approved"],
                ["ANT-2026-0039", "Funeral Assistance", "Payment Processing"],
              ].map(([id, scheme, status]) => (
                <div key={id} className="grid gap-2 border-b border-slate-200 bg-white p-4 text-sm last:border-0 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center">
                  <span className="font-bold text-primary">{id}</span>
                  <span className="font-semibold text-slate-700">{scheme}</span>
                  <span className="rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">{status}</span>
                  <button className="inline-flex items-center gap-2 font-bold text-primary">
                    <Download size={16} /> Receipt
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {["Profile completion 86%", "3 documents verified", "1 notification today"].map((text) => (
              <div key={text} className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
                <p className="font-bold text-ink">{text}</p>
                <p className="mt-1 text-sm text-slate-600">Demo citizen account status</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ApplicationForm({ selectedScheme, onSubmitted }) {
  const scheme = selectedScheme || schemes[0];
  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.75fr] lg:px-8">
        <form
          className="rounded-lg border border-slate-200 p-5 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmitted();
          }}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-primary">Application Form</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">{scheme.name}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{scheme.summary}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {scheme.fields.map((field) => (
              <Field key={field} label={field} type={field.includes("Date") ? "date" : "text"} />
            ))}
          </div>
          <div className="mt-4 grid gap-3">
            {scheme.documents.map((doc) => (
              <label key={doc} className="flex cursor-pointer items-center justify-between rounded-md border border-slate-200 p-3">
                <span className="text-sm font-semibold text-slate-700">{doc}</span>
                <span className="inline-flex items-center gap-2 text-sm font-bold text-primary">
                  <Upload size={16} /> Upload
                </span>
                <input type="file" className="sr-only" />
              </label>
            ))}
          </div>
          <label className="mt-4 flex items-start gap-3 rounded-md bg-blue-50 p-4 text-sm text-slate-700">
            <input type="checkbox" className="mt-1" />
            I confirm that all details and uploaded documents are correct for this demo application.
          </label>
          <Button type="submit" className="mt-5 w-full">Submit Application</Button>
        </form>
        <div className="rounded-lg border border-slate-200 bg-paper p-5 shadow-soft">
          <p className="text-sm font-bold uppercase tracking-wide text-civic">Application Preview</p>
          <h3 className="mt-2 text-xl font-bold text-ink">What happens after submit?</h3>
          <div className="mt-5 grid gap-4">
            {["Submitted", "Secretary Verification", "Sarpanch Approval", "Payment Processing", "Completed"].map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-md bg-white p-3">
                <span className="grid size-8 place-items-center rounded-md bg-primary text-sm font-bold text-white">{index + 1}</span>
                <span className="font-semibold text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrackingPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-slate-200 bg-paper p-5 shadow-soft">
          <p className="text-sm font-bold uppercase tracking-wide text-civic">Track Application</p>
          <h2 className="mt-2 text-2xl font-bold text-ink">Status timeline</h2>
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <input className="h-11 min-w-0 flex-1 rounded-md border border-slate-200 px-3 text-sm outline-none focus:border-primary" placeholder="Application ID / Mobile / Aadhaar" defaultValue="ANT-2026-0048" />
            <Button>
              <Search size={17} /> Search
            </Button>
          </div>
          <div className="mt-6 grid gap-4">
            {["Submitted", "Under Verification", "Secretary Approved", "Sarpanch Approved", "Payment Processing", "Completed"].map((item, index) => (
              <div key={item} className="flex gap-3 rounded-md bg-white p-4">
                <div className={`mt-1 size-5 rounded-full border-4 ${index < 4 ? "border-civic bg-green-100" : "border-slate-300 bg-white"}`} />
                <div>
                  <p className="font-bold text-ink">{item}</p>
                  <p className="text-sm text-slate-600">{index < 4 ? "Completed" : "Pending update"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AdminPreview() {
  return (
    <section className="bg-ink py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-amber-300">Admin Panel</p>
            <h2 className="mt-2 text-3xl font-bold">Officer controls for verification and reports</h2>
            <p className="mt-4 leading-7 text-slate-300">
              The demo includes the screens a client will expect: user management, scheme settings, document verification, approvals, payment status, notices, and downloadable reports.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [Users, "Citizen List", "Search, view profile, block, edit"],
              [IdCard, "Document Verification", "Approve, reject, add remarks"],
              [Bell, "Notices", "Announcements, events, meeting images"],
              [FileText, "Reports", "Village, gender, monthly exports"],
            ].map(([Icon, title, text]) => (
              <div key={title} className="rounded-lg border border-white/10 bg-white/8 p-5">
                <Icon className="text-amber-300" size={24} />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 text-sm text-slate-600 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex gap-3">
          <img src={logoUrl} alt="" className="size-12 rounded-full" />
          <div>
            <p className="font-bold text-ink">Gram Panchayat Portal</p>
            <p className="mt-1">Demo website for citizen registration and online welfare applications.</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="text-primary" size={20} />
          <p>Gram Panchayat Office, Madhya Pradesh, India</p>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="text-primary" size={20} />
          <p>Working hours: 10:00 AM to 5:00 PM<br />Helpline: +91 98765 43210</p>
        </div>
      </div>
    </footer>
  );
}

function HomePage({ onRegister, onApply }) {
  return (
    <>
      <Hero onRegister={onRegister} onApply={() => onApply(schemes[0])} />
      <Schemes onApply={onApply} />
    </>
  );
}

function App() {
  const [view, setView] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(schemes[0]);

  const navigate = (nextView) => {
    setView(nextView);
    scrollTop();
  };

  const login = () => {
    setIsLoggedIn(true);
    navigate("dashboard");
  };

  const logout = () => {
    setIsLoggedIn(false);
    navigate("home");
  };

  const apply = (scheme = schemes[0]) => {
    setSelectedScheme(scheme);
    navigate(isLoggedIn ? "apply" : "login");
  };

  return (
    <>
      <Header
        view={view}
        isLoggedIn={isLoggedIn}
        onNavigate={navigate}
        onLogin={() => navigate("login")}
        onLogout={logout}
        onApply={() => apply(selectedScheme)}
      />
      <main>
        {view === "home" && <HomePage onRegister={() => navigate("register")} onApply={apply} />}
        {view === "schemes" && <Schemes onApply={apply} />}
        {view === "register" && <Registration onLogin={login} />}
        {view === "login" && <LoginPage onLogin={login} onRegister={() => navigate("register")} />}
        {view === "dashboard" && <Dashboard onApply={apply} onTrack={() => navigate("track")} />}
        {view === "apply" && <ApplicationForm selectedScheme={selectedScheme} onSubmitted={() => navigate("track")} />}
        {view === "track" && <TrackingPage />}
        {view === "admin" && <AdminPreview />}
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
