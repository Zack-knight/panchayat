import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileCheck,
  FileText,
  Filter,
  HelpCircle,
  Home,
  IdCard,
  Landmark,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Upload,
  User,
  UserPlus,
  Users,
  X,
  XCircle,
} from "lucide-react";
import "./styles.css";
import logoUrl from "../LOGO.jpeg";
import meetingUrl from "../img.jpeg";

/* ----------------------- DATA ----------------------- */

const schemes = [
  {
    id: "funeral",
    code: "ANT",
    name: "Sarpanch Antyeshti Sahayata Yojana",
    hindi: "सरपंच अन्त्येष्टि सहायता योजना",
    summary:
      "Financial assistance to families for funeral expenses after the death of a family member in the Gram Panchayat area.",
    benefit: "₹5,000 direct benefit transfer after document verification",
    eligibility: [
      "Deceased must be a permanent resident of the Gram Panchayat",
      "Applicant must be a direct family member of the deceased",
      "Death must be registered with the local registrar",
      "Family must possess a valid Samagra ID and Aadhaar",
    ],
    fields: [
      "Applicant Name",
      "Father / Husband Name",
      "Relation with Deceased",
      "Gender",
      "Date of Birth",
      "Mobile Number",
      "Aadhaar Number",
      "Samagra ID",
      "Deceased Name",
      "Death Date",
      "Death Certificate Number",
      "Bank Account Number",
      "IFSC Code",
      "Village",
      "District",
    ],
    documents: [
      "Death Certificate",
      "Applicant Aadhaar Card",
      "Samagra ID Card",
      "Bank Passbook",
      "Income Certificate",
      "Applicant Photograph",
    ],
    timeline: "15-21 working days from submission",
  },
  {
    id: "girl-child",
    code: "KAN",
    name: "Sarpanch Kanya Vandana Yojana",
    hindi: "सरपंच कन्या वंदना योजना",
    summary:
      "Welfare benefit for families on the birth of a girl child to encourage girl child welfare and education.",
    benefit:
      "₹2,500 first installment + ₹2,500 on completion of one year vaccination",
    eligibility: [
      "Girl child must be born in a registered hospital within the Panchayat area",
      "Birth must be registered within 30 days",
      "Parents must be permanent residents of the Panchayat",
      "Family should not have availed a similar benefit earlier",
    ],
    fields: [
      "Mother Name",
      "Father Name",
      "Child Name",
      "Date of Birth",
      "Birth Certificate Number",
      "Hospital Name",
      "Mother Aadhaar",
      "Father Aadhaar",
      "Samagra ID",
      "Bank Account Number",
      "IFSC Code",
      "Caste Category",
      "Annual Income",
    ],
    documents: [
      "Birth Certificate",
      "Parents Aadhaar",
      "Samagra ID",
      "Bank Passbook",
      "Hospital Discharge Slip",
      "Photograph of Child",
    ],
    timeline: "10-15 working days from submission",
  },
];

const stats = [
  { value: "2", label: "Active Schemes" },
  { value: "5", label: "Approval Stages" },
  { value: "24x7", label: "Online Tracking" },
  { value: "100%", label: "Digital Receipt" },
];

const panchayatStats = [
  { value: "4,820", label: "Total Population" },
  { value: "1,065", label: "Total Families" },
  { value: "3", label: "Revenue Villages" },
  { value: "9", label: "Government Schemes" },
  { value: "2,140", label: "Beneficiaries" },
  { value: "100%", label: "Digital Coverage" },
];

const notices = [
  {
    date: "22 Jun 2026",
    title: "New application window open for Kanya Vandana Yojana",
  },
  {
    date: "15 Jun 2026",
    title: "Document verification camp at Panchayat Bhawan on 28 June",
  },
  {
    date: "08 Jun 2026",
    title: "Holiday notice for Panchayat office on 27 June",
  },
];

const faqs = [
  {
    q: "Who can apply for the schemes?",
    a: "Any permanent resident of the Gram Panchayat with a valid Samagra ID and Aadhaar can apply for the welfare schemes listed on this portal.",
  },
  {
    q: "What documents are required?",
    a: "For each scheme, you need a photograph, Aadhaar card, Samagra ID, and the scheme-specific documents such as death certificate or birth certificate.",
  },
  {
    q: "How long does approval take?",
    a: "Applications are typically processed within 10 to 21 working days across Secretary verification, Sarpanch approval, and payment processing.",
  },
  {
    q: "How much assistance is provided?",
    a: "Funeral Assistance provides ₹5,000 and Kanya Vandana Yojana provides up to ₹5,000 in two installments directly to the bank account.",
  },
  {
    q: "How can I track my application?",
    a: "After login, open the Track Application page and search by Application ID, Mobile, or Aadhaar to see real-time status.",
  },
];

/* ----------------------- HELPERS ----------------------- */

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function newId(prefix) {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-2026-${n.toString().padStart(4, "0")}`;
}

/* ----------------------- TOAST SYSTEM ----------------------- */

function Toast({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3800);
    return () => clearTimeout(timer);
  }, [onClose]);

  const colors =
    toast.type === "success"
      ? "bg-green-600 text-white"
      : toast.type === "error"
        ? "bg-red-600 text-white"
        : toast.type === "info"
          ? "bg-blue-700 text-white"
          : "bg-slate-900 text-white";

  const Icon =
    toast.type === "success"
      ? CheckCircle2
      : toast.type === "error"
        ? XCircle
        : Bell;

  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 rounded-xl px-4 py-3 shadow-lg ${colors} animate-slideIn`}
      role="status"
    >
      <Icon size={18} className="mt-0.5 shrink-0" />
      <div className="flex-1">
        <p className="text-sm font-bold">{toast.title}</p>
        {toast.message && (
          <p className="mt-0.5 text-xs opacity-90">{toast.message}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="opacity-80 hover:opacity-100"
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}

function ToastHost({ toasts, removeToast }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-full max-w-sm flex-col gap-2">
      {toasts.map((toast) => (
        <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

/* ----------------------- UI PRIMITIVES ----------------------- */

function Button({ children, variant = "primary", className = "", type = "button", ...props }) {
  const styles =
    variant === "light"
      ? "bg-white text-blue-700 hover:bg-slate-50"
      : variant === "outline"
        ? "border border-slate-200 bg-white text-blue-700 hover:bg-blue-700 hover:text-white"
        : variant === "ghost"
          ? "bg-transparent text-slate-700 hover:bg-slate-100"
          : variant === "dark"
            ? "bg-slate-900 text-white hover:bg-slate-800"
            : variant === "success"
              ? "bg-green-600 text-white hover:bg-green-700"
              : variant === "danger"
                ? "bg-red-600 text-white hover:bg-red-700"
                : "bg-blue-700 text-white hover:bg-blue-800";
  return (
    <button
      type={type}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition active:scale-95 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  required,
  value,
  onChange,
  icon: Icon,
  name,
}) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
      <span className="flex items-center gap-2">
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      <div className="relative">
        {Icon && (
          <Icon
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        )}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder || label}
          className={`h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none ring-blue-200 transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-4 ${
            Icon ? "pl-9" : ""
          }`}
        />
      </div>
    </label>
  );
}

function Select({ label, options, required, value, onChange, name }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-slate-700">
      <span className="flex items-center gap-2">
        {label}
        {required && <span className="text-red-500">*</span>}
      </span>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="h-11 rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none ring-blue-200 transition focus:border-blue-700 focus:ring-4"
      >
        <option value="">Select {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function UploadBox({ label, file, onFile }) {
  const inputRef = useRef(null);
  return (
    <label
      onClick={(event) => event.preventDefault()}
      className="grid min-h-[110px] cursor-pointer place-items-center rounded-lg border-2 border-dashed border-slate-300 bg-white p-3 text-center text-sm font-semibold text-slate-600 transition hover:border-blue-700 hover:bg-blue-50"
    >
      {file ? (
        <div className="flex w-full flex-col items-center gap-1">
          <CheckCircle2 size={22} className="text-green-600" />
          <span className="text-xs font-bold text-slate-800">{file.name}</span>
          <span className="text-[10px] text-slate-500">
            {(file.size / 1024).toFixed(1)} KB
          </span>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              event.preventDefault();
              onFile(null);
            }}
            className="mt-1 text-xs font-bold text-red-600 hover:underline"
          >
            Remove
          </button>
        </div>
      ) : (
        <>
          <Upload size={22} className="mb-2 text-blue-700" />
          <span>Upload {label}</span>
          <span className="mt-1 text-xs font-normal text-slate-400">
            JPG / PNG / PDF up to 5 MB
          </span>
        </>
      )}
      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        accept="image/*,.pdf"
        onChange={(event) => {
          const next = event.target.files && event.target.files[0];
          if (next) onFile(next);
        }}
      />
    </label>
  );
}

/* ----------------------- HEADER ----------------------- */

function Header({
  view,
  isLoggedIn,
  onNavigate,
  onLogin,
  onLogout,
  onApply,
  menuOpen,
  setMenuOpen,
  userName,
}) {
  const links = [
    ["home", "Home"],
    ["schemes", "Schemes"],
    ["about", "About"],
    ["track", "Track"],
    ["admin", "Admin"],
    ["contact", "Contact"],
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-3 text-left transition hover:opacity-80"
        >
          <img
            src={logoUrl}
            alt="Panchayat logo"
            className="size-12 rounded-full border border-blue-100 object-cover"
          />
          <div>
            <p className="text-base font-bold text-slate-900">Gram Panchayat Portal</p>
            <p className="text-xs font-medium text-slate-500">Citizen Services Demo</p>
          </div>
        </button>
        <nav className="hidden items-center gap-1 text-sm font-semibold text-slate-600 md:flex">
          {links.map(([key, label]) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className={`rounded-lg px-3 py-2 transition ${
                view === key ? "bg-blue-50 text-blue-700" : "hover:bg-slate-100"
              }`}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {isLoggedIn ? (
            <>
              <span className="hidden rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 sm:inline-flex">
                <User size={12} className="mr-1" /> {userName}
              </span>
              <Button
                variant="outline"
                className="hidden sm:inline-flex"
                onClick={() => onNavigate("dashboard")}
              >
                <LayoutDashboard size={16} /> Dashboard
              </Button>
              <Button
                variant="ghost"
                className="hidden sm:inline-flex"
                onClick={onLogout}
              >
                <LogOut size={16} /> Logout
              </Button>
            </>
          ) : (
            <Button
              variant="outline"
              className="hidden sm:inline-flex"
              onClick={onLogin}
            >
              <LockKeyhole size={16} /> Login
            </Button>
          )}
          <Button onClick={onApply}>
            Apply Now <ArrowRight size={16} />
          </Button>
        </div>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="inline-flex size-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden"
          aria-label="Open menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="grid gap-1">
            {links.map(([key, label]) => (
              <button
                key={key}
                onClick={() => onNavigate(key)}
                className={`rounded-lg px-3 py-2 text-left text-sm font-semibold ${
                  view === key ? "bg-blue-50 text-blue-700" : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {label}
              </button>
            ))}
            <div className="mt-2 grid gap-2">
              {isLoggedIn ? (
                <>
                  <Button
                    variant="outline"
                    onClick={() => onNavigate("dashboard")}
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </Button>
                  <Button variant="ghost" onClick={onLogout}>
                    <LogOut size={16} /> Logout
                  </Button>
                </>
              ) : (
                <Button variant="outline" onClick={onLogin}>
                  <LockKeyhole size={16} /> Login
                </Button>
              )}
              <Button onClick={onApply}>
                Apply Now <ArrowRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

/* ----------------------- HERO ----------------------- */

function Hero({ onRegister, onApply }) {
  return (
    <section className="relative min-h-[640px] overflow-hidden bg-slate-900 text-white">
      <img
        src={meetingUrl}
        alt="Gram Panchayat meeting"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/70 to-slate-900/20" />
      <div className="relative mx-auto grid min-h-[640px] max-w-7xl content-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Landmark size={17} /> Digital Gram Panchayat Services
          </div>
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Gram Panchayat Citizen Portal
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-100">
            Register once, apply for Panchayat welfare services, upload documents, and track every
            approval stage from one simple public portal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="light" onClick={onRegister}>
              <UserPlus size={18} /> Register Citizen
            </Button>
            <Button variant="success" onClick={onApply}>
              <ClipboardCheck size={18} /> Start Application
            </Button>
          </div>
        </div>
        <div className="grid content-end">
          <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white p-4 text-slate-900">
                <p className="text-3xl font-bold text-blue-700">{stat.value}</p>
                <p className="mt-1 text-sm font-semibold text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- HOW IT WORKS ----------------------- */

function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "Register",
      text: "Create your citizen profile with Aadhaar, Samagra, and address details.",
    },
    {
      icon: FileText,
      title: "Choose Scheme",
      text: "Browse active Panchayat schemes and read eligibility & documents.",
    },
    {
      icon: Upload,
      title: "Upload Documents",
      text: "Attach scanned copies of required certificates for verification.",
    },
    {
      icon: ShieldCheck,
      title: "Track Approval",
      text: "Watch real-time status from Secretary to Sarpanch approval and payment.",
    },
  ];
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-wide text-green-600">How it works</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            Four simple steps from registration to payment
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className="relative rounded-2xl border border-slate-200 bg-slate-50 p-6"
            >
              <span className="absolute -top-3 right-4 grid size-8 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white">
                {index + 1}
              </span>
              <step.icon className="text-blue-700" size={28} />
              <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------- NOTICES ----------------------- */

function NoticesStrip({ onNavigate }) {
  return (
    <section className="bg-blue-700 py-3 text-white">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => onNavigate("home")}
          className="hidden shrink-0 items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold transition hover:bg-white/25 sm:inline-flex"
        >
          <Bell size={14} /> Notices
        </button>
        <div className="flex flex-1 items-center gap-6 overflow-x-auto">
          {notices.map((notice, index) => (
            <span key={notice.title} className="flex shrink-0 items-center gap-3 text-sm">
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-bold">
                {notice.date}
              </span>
              <span className="font-medium">{notice.title}</span>
              {index < notices.length - 1 && (
                <span className="hidden text-white/40 md:inline">•</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------- SCHEMES ----------------------- */

function Schemes({ onApply, onViewDetails }) {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-green-600">
              Online Schemes
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">
              Apply for active Panchayat services
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Browse the welfare schemes currently open for applications from citizens of the
              Panchayat.
            </p>
          </div>
          <Button variant="outline" onClick={() => onApply(schemes[0])}>
            <FileText size={17} /> Open Application Form
          </Button>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {schemes.map((scheme) => (
            <article
              key={scheme.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-6 text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-100">
                      {scheme.code}
                    </p>
                    <h3 className="mt-1 text-2xl font-bold">{scheme.hindi}</h3>
                    <p className="mt-1 text-sm font-semibold text-blue-100">{scheme.name}</p>
                  </div>
                  <span className="rounded-full bg-green-500 px-3 py-1 text-xs font-bold text-white">
                    Open
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-6 text-slate-600">{scheme.summary}</p>
                <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-blue-700">
                    <CreditCard size={14} /> Benefit
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{scheme.benefit}</p>
                </div>
                <div className="mt-5">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                    <FileCheck size={14} /> Documents Required
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {scheme.documents.slice(0, 4).map((doc) => (
                      <li
                        key={doc}
                        className="flex items-center gap-2 text-sm text-slate-700"
                      >
                        <CheckCircle2 size={16} className="text-green-600" /> {doc}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row">
                  <Button className="flex-1" onClick={() => onApply(scheme)}>
                    Apply Now <ArrowRight size={16} />
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => onViewDetails(scheme)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------- SCHEME DETAIL ----------------------- */

function SchemeDetail({ scheme, onApply, onBack }) {
  if (!scheme) return null;
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="text-sm font-bold text-blue-700 hover:underline"
        >
          ← Back to Schemes
        </button>
        <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-wider text-blue-100">
              {scheme.code}
            </p>
            <h2 className="mt-1 text-3xl font-bold">{scheme.hindi}</h2>
            <p className="mt-1 text-sm font-semibold text-blue-100">{scheme.name}</p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-blue-50">{scheme.summary}</p>
            <Button
              variant="success"
              className="mt-5"
              onClick={() => onApply(scheme)}
            >
              Apply for this Scheme <ArrowRight size={16} />
            </Button>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-3">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-blue-700">
                <CreditCard size={14} /> Benefit
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{scheme.benefit}</p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-green-600">
                <Clock size={14} /> Timeline
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">{scheme.timeline}</p>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-600">
                <ShieldCheck size={14} /> Approval Stages
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-800">5 stages</p>
            </div>
          </div>
          <div className="grid gap-6 border-t border-slate-200 p-6 md:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                <Users size={14} /> Eligibility
              </p>
              <ul className="mt-3 grid gap-2">
                {scheme.eligibility.map((rule) => (
                  <li
                    key={rule}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-green-600"
                    />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                <FileCheck size={14} /> Required Documents
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {scheme.documents.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 size={16} className="text-green-600" /> {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- LOGIN ----------------------- */

function LoginPage({ onLogin, onRegister, addToast }) {
  const [show, setShow] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otpMode, setOtpMode] = useState(false);
  const [otp, setOtp] = useState("");

  const submit = (event) => {
    event.preventDefault();
    if (!mobile || mobile.length < 10) {
      addToast({ type: "error", title: "Invalid mobile", message: "Enter a valid 10-digit mobile number." });
      return;
    }
    if (otpMode && otp.length !== 6) {
      addToast({ type: "error", title: "Invalid OTP", message: "Enter the 6-digit OTP." });
      return;
    }
    if (!otpMode && !password) {
      addToast({ type: "error", title: "Password required", message: "Enter password or switch to OTP login." });
      return;
    }
    onLogin();
  };

  const sendOtp = () => {
    if (mobile.length < 10) {
      addToast({ type: "error", title: "Enter mobile first", message: "Type your mobile number to receive OTP." });
      return;
    }
    addToast({
      type: "success",
      title: "OTP sent",
      message: `Demo OTP 123456 sent to +91 ${mobile}.`,
    });
    setOtpMode(true);
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="rounded-2xl bg-blue-700 p-8 text-white shadow-lg">
          <img
            src={logoUrl}
            alt=""
            className="size-16 rounded-full border-4 border-white/30 bg-white object-cover p-1"
          />
          <h1 className="mt-8 text-3xl font-bold">Citizen Login</h1>
          <p className="mt-4 leading-7 text-blue-100">
            This is a frontend demo. Enter any mobile number and password (or use OTP 123456), then
            click login to open the user dashboard.
          </p>
          <div className="mt-8 grid gap-3">
            <div className="rounded-xl bg-white/15 p-4">
              <p className="flex items-center gap-2 text-sm font-bold">
                <ShieldCheck size={16} /> Demo Flow
              </p>
              <p className="mt-1 text-sm text-blue-50">
                Login to Dashboard to apply for a new scheme and track status.
              </p>
            </div>
            <div className="rounded-xl bg-white/15 p-4">
              <p className="flex items-center gap-2 text-sm font-bold">
                <Phone size={16} /> OTP Login
              </p>
              <p className="mt-1 text-sm text-blue-50">
                Use any 10-digit number and demo OTP <b>123456</b> to simulate mobile login.
              </p>
            </div>
          </div>
        </div>
        <form
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          onSubmit={submit}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-blue-700">Secure Access</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">Login to your account</h2>
          <div className="mt-6 grid gap-4">
            <Field
              label="Mobile Number"
              placeholder="98765 43210"
              icon={Phone}
              value={mobile}
              onChange={(event) => setMobile(event.target.value.replace(/\D/g, "").slice(0, 10))}
              required
            />
            {!otpMode ? (
              <div>
                <p className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
                  Password
                </p>
                <div className="relative">
                  <LockKeyhole
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter password"
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-10 text-sm outline-none ring-blue-200 transition placeholder:text-slate-400 focus:border-blue-700 focus:ring-4"
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                    aria-label="Toggle password visibility"
                  >
                    {show ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            ) : (
              <Field
                label="Enter OTP"
                placeholder="6-digit OTP"
                value={otp}
                onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                required
              />
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <button
              type="button"
              onClick={() => (otpMode ? setOtpMode(false) : sendOtp())}
              className="font-bold text-blue-700 hover:underline"
            >
              {otpMode ? "Use password instead" : "Login with OTP"}
            </button>
            <button
              type="button"
              onClick={() =>
                addToast({
                  type: "info",
                  title: "Reset link sent",
                  message: "Demo: password reset link emailed.",
                })
              }
              className="font-bold text-blue-700 hover:underline"
            >
              Forgot Password?
            </button>
          </div>
          <Button type="submit" className="mt-6 w-full">
            <LockKeyhole size={17} /> Login and Open Dashboard
          </Button>
          <Button
            variant="outline"
            type="button"
            className="mt-3 w-full"
            onClick={onRegister}
          >
            <UserPlus size={17} /> New Citizen Registration
          </Button>
        </form>
      </div>
    </section>
  );
}

/* ----------------------- REGISTRATION ----------------------- */

function Registration({ onLogin, addToast }) {
  const [data, setData] = useState({
    fullName: "",
    fatherName: "",
    gender: "",
    dob: "",
    mobile: "",
    email: "",
    house: "",
    village: "",
    panchayat: "",
    district: "",
    state: "Madhya Pradesh",
    pincode: "",
    aadhaar: "",
    samagra: "",
    voter: "",
    ration: "",
    income: "",
    category: "",
  });
  const [files, setFiles] = useState({});

  const update = (key) => (event) =>
    setData({ ...data, [key]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!data.fullName || !data.mobile || !data.aadhaar) {
      addToast({
        type: "error",
        title: "Missing fields",
        message: "Fill Full Name, Mobile and Aadhaar to continue.",
      });
      return;
    }
    addToast({
      type: "success",
      title: "Profile created",
      message: `Welcome ${data.fullName || "Citizen"}, opening dashboard.`,
    });
    onLogin(data.fullName || "Himanshu");
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-blue-700">
            Citizen Registration
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            One profile for all services
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            This demo captures the key profile, identity, address, and upload fields needed before
            a citizen submits a welfare application.
          </p>
          <div className="mt-6 grid gap-3">
            {[
              "Register",
              "Complete Profile",
              "Apply Scheme",
              "Upload Documents",
              "Track Approval",
            ].map((step, index) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
              >
                <span className="grid size-8 place-items-center rounded-lg bg-blue-700 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <span className="font-semibold text-slate-700">{step}</span>
              </div>
            ))}
          </div>
        </div>
        <form
          className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6"
          onSubmit={submit}
        >
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Personal Details
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" required value={data.fullName} onChange={update("fullName")} />
            <Field
              label="Father / Husband Name"
              required
              value={data.fatherName}
              onChange={update("fatherName")}
            />
            <Select
              label="Gender"
              required
              options={["Male", "Female", "Other"]}
              value={data.gender}
              onChange={update("gender")}
            />
            <Field
              label="Date of Birth"
              type="date"
              required
              value={data.dob}
              onChange={update("dob")}
            />
            <Field
              label="Mobile Number"
              placeholder="98765 43210"
              icon={Phone}
              required
              value={data.mobile}
              onChange={update("mobile")}
            />
            <Field
              label="Email Address"
              type="email"
              icon={Mail}
              value={data.email}
              onChange={update("email")}
            />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">Address</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field label="House Number" value={data.house} onChange={update("house")} />
            <Field
              label="Village"
              required
              value={data.village}
              onChange={update("village")}
            />
            <Field
              label="Gram Panchayat"
              required
              value={data.panchayat}
              onChange={update("panchayat")}
            />
            <Field
              label="District"
              required
              value={data.district}
              onChange={update("district")}
            />
            <Field
              label="State"
              required
              value={data.state}
              onChange={update("state")}
            />
            <Field
              label="Pincode"
              required
              value={data.pincode}
              onChange={update("pincode")}
            />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">
            Government IDs
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <Field
              label="Aadhaar Number"
              required
              value={data.aadhaar}
              onChange={update("aadhaar")}
            />
            <Field
              label="Samagra ID"
              required
              value={data.samagra}
              onChange={update("samagra")}
            />
            <Field label="Voter ID" value={data.voter} onChange={update("voter")} />
            <Field label="Ration Card" value={data.ration} onChange={update("ration")} />
            <Field
              label="Annual Income"
              value={data.income}
              onChange={update("income")}
            />
            <Select
              label="Category"
              options={["General", "OBC", "SC", "ST"]}
              value={data.category}
              onChange={update("category")}
            />
          </div>
          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">Uploads</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {["Photo", "Aadhaar", "Signature"].map((item) => (
              <UploadBox
                key={item}
                label={item}
                file={files[item]}
                onFile={(file) => setFiles({ ...files, [item]: file })}
              />
            ))}
          </div>
          <Button type="submit" className="mt-6 w-full">
            Create Profile and Open Dashboard <ShieldCheck size={17} />
          </Button>
        </form>
      </div>
    </section>
  );
}

/* ----------------------- DASHBOARD ----------------------- */

function Dashboard({ onApply, onTrack, onNavigate, userName, applications, addToast }) {
  const tiles = [
    { label: "Pending", value: "03", color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Approved", value: "12", color: "text-green-600", bg: "bg-green-50" },
    { label: "Rejected", value: "01", color: "text-red-600", bg: "bg-red-50" },
    { label: "Receipts", value: "08", color: "text-blue-700", bg: "bg-blue-50" },
  ];

  const statusColor = (status) => {
    if (status === "Sarpanch Approved") return "bg-blue-50 text-blue-700";
    if (status === "Payment Processing") return "bg-green-50 text-green-700";
    if (status === "Completed") return "bg-green-50 text-green-700";
    return "bg-amber-50 text-amber-700";
  };

  const downloadReceipt = (id) => {
    addToast({
      type: "success",
      title: "Receipt downloaded",
      message: `Demo receipt ${id}.pdf generated.`,
    });
  };

  const editProfile = () => {
    addToast({ type: "info", title: "Profile editor", message: "Demo profile editor opened." });
    onNavigate("register");
  };

  const sidebar = [
    { key: "dashboard", icon: LayoutDashboard, label: "Dashboard", action: () => onNavigate("dashboard") },
    { key: "applications", icon: FileText, label: "My Applications", action: () => onTrack() },
    { key: "documents", icon: IdCard, label: "Documents", action: () => addToast({ type: "info", title: "Documents", message: "Your verified documents are listed here." }) },
    { key: "track", icon: Search, label: "Track Application", action: () => onTrack() },
    { key: "profile", icon: User, label: "Profile", action: editProfile },
    { key: "support", icon: MessageCircle, label: "Support", action: () => onNavigate("contact") },
  ];

  return (
    <section className="bg-slate-50 py-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="grid size-12 place-items-center rounded-full bg-blue-50 text-blue-700">
              <User size={24} />
            </div>
            <div>
              <p className="font-bold text-slate-900">{userName}</p>
              <p className="text-xs font-semibold text-slate-500">CTZ-2026-018</p>
            </div>
          </div>
          <div className="mt-4 grid gap-1">
            {sidebar.map((item) => (
              <button
                key={item.key}
                onClick={item.action}
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                <item.icon size={16} /> {item.label}
              </button>
            ))}
          </div>
        </aside>
        <div className="grid gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-wide text-green-600">
                  Citizen Dashboard
                </p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">
                  Welcome back, {userName}
                </h2>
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
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className={`rounded-xl border border-slate-200 p-4 ${tile.bg}`}
                >
                  <p className={`text-3xl font-bold ${tile.color}`}>{tile.value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">{tile.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">Your Applications</h3>
              <button
                onClick={onTrack}
                className="text-sm font-bold text-blue-700 hover:underline"
              >
                View All
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
              {applications.length === 0 ? (
                <div className="p-6 text-center text-sm text-slate-500">
                  No applications yet. Click <b>Apply New Scheme</b> to start.
                </div>
              ) : (
                applications.map((app) => (
                  <div
                    key={app.id}
                    className="grid gap-2 border-b border-slate-200 bg-white p-4 text-sm last:border-0 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center"
                  >
                    <span className="font-bold text-blue-700">{app.id}</span>
                    <span className="font-semibold text-slate-700">{app.schemeName}</span>
                    <span
                      className={`inline-flex w-fit items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${statusColor(app.status)}`}
                    >
                      <Clock size={12} /> {app.status}
                    </span>
                    <button
                      onClick={() => downloadReceipt(app.id)}
                      className="inline-flex items-center gap-2 font-bold text-blue-700 hover:underline"
                    >
                      <Download size={16} /> Receipt
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                t: "Profile completion 86%",
                d: "Demo citizen account status",
                action: () => addToast({ type: "info", title: "Profile", message: "Complete remaining 14% to unlock all schemes." }),
              },
              {
                t: "3 documents verified",
                d: "All government IDs uploaded",
                action: () => addToast({ type: "info", title: "Documents", message: "3 verified, 0 pending." }),
              },
              {
                t: "1 notification today",
                d: "Application status update",
                action: () => addToast({ type: "info", title: "Notifications", message: "1 new update on your application." }),
              },
            ].map((item) => (
              <button
                key={item.t}
                onClick={item.action}
                className="rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <p className="font-bold text-slate-900">{item.t}</p>
                <p className="mt-1 text-sm text-slate-600">{item.d}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- APPLICATION FORM ----------------------- */

function ApplicationForm({ selectedScheme, onSubmitted, onBack, addToast }) {
  const scheme = selectedScheme || schemes[0];
  const [values, setValues] = useState({});
  const [files, setFiles] = useState({});
  const [agreed, setAgreed] = useState(false);

  const update = (name) => (event) => setValues({ ...values, [name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!agreed) {
      addToast({
        type: "error",
        title: "Declaration required",
        message: "Please confirm the declaration before submitting.",
      });
      return;
    }
    const filled = scheme.fields.filter((field) => values[field]).length;
    if (filled < scheme.fields.length / 2) {
      addToast({
        type: "error",
        title: "Form incomplete",
        message: "Please fill at least half of the required fields before submitting.",
      });
      return;
    }
    const id = newId(scheme.code);
    addToast({
      type: "success",
      title: "Application submitted",
      message: `Tracking ID ${id} created for ${scheme.name}.`,
    });
    onSubmitted({
      id,
      schemeName: scheme.name,
      status: "Submitted",
    });
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_0.75fr] lg:px-8">
        <form
          className="rounded-2xl border border-slate-200 p-5 shadow-sm sm:p-6"
          onSubmit={submit}
        >
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-bold text-blue-700 hover:underline"
          >
            ← Back to Schemes
          </button>
          <p className="mt-3 text-sm font-bold uppercase tracking-wide text-blue-700">
            Application Form
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">{scheme.hindi}</h2>
          <p className="mt-1 text-sm font-semibold text-blue-700">{scheme.name}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">{scheme.summary}</p>

          <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700">Benefit</p>
            <p className="mt-1 text-sm font-semibold text-slate-800">{scheme.benefit}</p>
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">
            Applicant Details
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {scheme.fields.slice(0, Math.ceil(scheme.fields.length / 2)).map((field) => (
              <Field
                key={field}
                label={field}
                type={field.toLowerCase().includes("date") ? "date" : "text"}
                value={values[field] || ""}
                onChange={update(field)}
                required
              />
            ))}
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">
            Additional Information
          </p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            {scheme.fields.slice(Math.ceil(scheme.fields.length / 2)).map((field) => (
              <Field
                key={field}
                label={field}
                type={field.toLowerCase().includes("date") ? "date" : "text"}
                value={values[field] || ""}
                onChange={update(field)}
              />
            ))}
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-wide text-slate-500">
            Document Uploads
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {scheme.documents.map((doc) => (
              <UploadBox
                key={doc}
                label={doc}
                file={files[doc]}
                onFile={(file) => setFiles({ ...files, [doc]: file })}
              />
            ))}
          </div>

          <label className="mt-5 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(event) => setAgreed(event.target.checked)}
              className="mt-1 size-4 accent-blue-700"
            />
            <span>
              I confirm that all details and uploaded documents are correct for this demo
              application.
            </span>
          </label>
          <Button type="submit" className="mt-5 w-full">
            <ShieldCheck size={17} /> Submit Application
          </Button>
        </form>

        <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-green-600">
            Application Preview
          </p>
          <h3 className="mt-2 text-xl font-bold text-slate-900">What happens after submit?</h3>
          <div className="mt-5 grid gap-4">
            {[
              "Submitted",
              "Secretary Verification",
              "Sarpanch Approval",
              "Payment Processing",
              "Completed",
            ].map((item, index) => (
              <div key={item} className="flex items-center gap-3 rounded-xl bg-white p-3">
                <span className="grid size-8 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <span className="block font-semibold text-slate-700">{item}</span>
                  <span className="text-xs text-slate-500">
                    {index === 0
                      ? "Application received"
                      : index === 4
                        ? "Benefit transferred"
                        : "Panchayat officer action"}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <p className="flex items-center gap-2 font-bold">
              <Clock size={16} /> Expected Timeline
            </p>
            <p className="mt-1">{scheme.timeline}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- TRACKING ----------------------- */

function TrackingPage({ applications, addToast }) {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState(
    applications.length ? applications[0].id : "ANT-2026-0048",
  );

  const allApps = [
    ...applications,
    {
      id: "ANT-2026-0048",
      schemeName: "Funeral Assistance",
      status: "Payment Processing",
    },
    {
      id: "KAN-2026-0017",
      schemeName: "Girl Child Scheme",
      status: "Sarpanch Approved",
    },
  ];

  const uniqueById = Array.from(new Map(allApps.map((a) => [a.id, a])).values());

  const results =
    query.trim().length === 0
      ? uniqueById
      : uniqueById.filter((app) =>
          [app.id, app.schemeName].some((field) =>
            field.toLowerCase().includes(query.trim().toLowerCase()),
          ),
        );

  const active = uniqueById.find((app) => app.id === activeId) || uniqueById[0];

  const stages = [
    { label: "Submitted", desc: "Application received on 22 Jun 2026", state: "done" },
    { label: "Under Verification", desc: "Documents checked by Secretary", state: "done" },
    { label: "Secretary Approved", desc: "Approved on 23 Jun 2026", state: "done" },
    { label: "Sarpanch Approved", desc: "Approved on 24 Jun 2026", state: "done" },
    {
      label: active?.status || "Payment Processing",
      desc: "DBT initiated to bank account",
      state: "current",
    },
    { label: "Completed", desc: "Benefit transferred", state: "pending" },
  ];

  const search = (event) => {
    event.preventDefault();
    if (results.length === 0) {
      addToast({
        type: "error",
        title: "Not found",
        message: "No application matches your search.",
      });
      return;
    }
    setActiveId(results[0].id);
    addToast({
      type: "success",
      title: "Application found",
      message: `Showing status for ${results[0].id}.`,
    });
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm sm:p-6">
          <p className="text-sm font-bold uppercase tracking-wide text-green-600">
            Track Application
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">Status timeline</h2>
          <form onSubmit={search} className="mt-5 flex flex-col gap-2 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-blue-700 focus:ring-4 focus:ring-blue-200"
                placeholder="Application ID / Mobile / Aadhaar"
              />
            </div>
            <Button type="submit">
              <Search size={17} /> Search
            </Button>
          </form>

          {results.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {results.slice(0, 6).map((app) => (
                <button
                  key={app.id}
                  onClick={() => setActiveId(app.id)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    app.id === activeId
                      ? "bg-blue-700 text-white"
                      : "bg-white text-slate-700 hover:bg-blue-50"
                  }`}
                >
                  {app.id}
                </button>
              ))}
            </div>
          )}

          <div className="mt-6 grid gap-3">
            {stages.map((stage) => (
              <div
                key={stage.label}
                className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div
                  className={`mt-1 grid size-7 place-items-center rounded-full ${
                    stage.state === "done"
                      ? "bg-green-600 text-white"
                      : stage.state === "current"
                        ? "border-4 border-green-200 bg-green-50 text-green-700"
                        : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {stage.state === "done" ? (
                    <CheckCircle2 size={16} />
                  ) : stage.state === "current" ? (
                    <Clock size={14} />
                  ) : (
                    <span className="size-3 rounded-full bg-slate-300" />
                  )}
                </div>
                <div>
                  <p className="font-bold text-slate-900">{stage.label}</p>
                  <p className="text-sm text-slate-600">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- ABOUT ----------------------- */

function AboutPage() {
  return (
    <>
      <section className="relative bg-slate-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-blue-900" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-wide text-blue-300">
            About Panchayat
          </p>
          <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
            Our Gram Panchayat at a glance
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">
            A digitally empowered Gram Panchayat serving every household with transparent welfare
            schemes, easy registration, and online approvals.
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {panchayatStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center"
              >
                <p className="text-4xl font-bold text-blue-700">{stat.value}</p>
                <p className="mt-2 text-sm font-semibold text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-full bg-blue-100 text-blue-700">
                <Star size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              To deliver transparent and timely welfare services to every citizen of the Panchayat
              through digital governance, accountable officers, and citizen-first processes.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-full bg-green-100 text-green-700">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              A model digital Gram Panchayat where every household can apply, track, and receive
              benefits without visiting the office multiple times.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-blue-700">
              Sarpanch Message
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">Shri Ramesh Patel</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">Hon. Sarpanch</p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              "Our Panchayat is committed to making welfare schemes accessible to every family.
              Through this digital portal, citizens can apply from home and track their approval
              status with full transparency."
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wide text-green-600">
              Secretary Message
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-900">Shri Anil Sharma</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              Gram Panchayat Secretary
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              "We verify every application carefully and ensure timely disbursal of benefits. The
              online tracking system keeps citizens informed at every stage."
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

/* ----------------------- ADMIN ----------------------- */

function AdminPreview({ addToast }) {
  const cards = [
    {
      icon: Users,
      title: "Citizen List",
      text: "Search, view profile, block, edit",
      action: () => addToast({ type: "info", title: "Citizens", message: "Demo citizen list opened." }),
    },
    {
      icon: IdCard,
      title: "Document Verification",
      text: "Approve, reject, add remarks",
      action: () => addToast({ type: "info", title: "Documents", message: "Verification queue opened." }),
    },
    {
      icon: Bell,
      title: "Notices",
      text: "Announcements, events, meeting images",
      action: () => addToast({ type: "info", title: "Notices", message: "Manage Panchayat notices." }),
    },
    {
      icon: FileText,
      title: "Reports",
      text: "Village, gender, monthly exports",
      action: () => addToast({ type: "info", title: "Reports", message: "Demo report builder opened." }),
    },
    {
      icon: Filter,
      title: "Application Management",
      text: "View, approve, reject, assign officer",
      action: () => addToast({ type: "info", title: "Applications", message: "Application review panel opened." }),
    },
    {
      icon: CreditCard,
      title: "Beneficiary Management",
      text: "Approved citizens & payment status",
      action: () => addToast({ type: "info", title: "Beneficiaries", message: "Beneficiary & payment list opened." }),
    },
  ];
  return (
    <section className="bg-slate-900 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-amber-300">
              Admin Panel
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              Officer controls for verification and reports
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              The demo includes the screens a client will expect: user management, scheme settings,
              document verification, approvals, payment status, notices, and downloadable reports.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                ["14", "Today's Applications"],
                ["02", "Pending Approvals"],
                ["56", "Approved This Month"],
                ["100%", "Digital Records"],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-xl border border-white/10 bg-white/10 p-4"
                >
                  <p className="text-2xl font-bold text-amber-300">{value}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-300">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((card) => (
              <button
                key={card.title}
                onClick={card.action}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left transition hover:bg-white/10"
              >
                <card.icon className="text-amber-300" size={24} />
                <h3 className="mt-4 font-bold">{card.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{card.text}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------- FAQ ----------------------- */

function FAQSection() {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide text-amber-600">
            <HelpCircle size={16} /> Frequently Asked Questions
          </p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">Common citizen queries</h2>
        </div>
        <div className="mt-10 grid gap-3">
          {faqs.map((faq, index) => (
            <div
              key={faq.q}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
            >
              <button
                onClick={() => setOpen(open === index ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                <ChevronRight
                  size={18}
                  className={`shrink-0 text-slate-500 transition ${
                    open === index ? "rotate-90" : ""
                  }`}
                />
              </button>
              {open === index && (
                <div className="border-t border-slate-200 bg-white px-5 py-4 text-sm leading-7 text-slate-600">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------- CONTACT ----------------------- */

function ContactPage({ addToast }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  const update = (key) => (event) => setForm({ ...form, [key]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    if (!form.name || !form.mobile || !form.message) {
      addToast({
        type: "error",
        title: "Missing fields",
        message: "Fill name, mobile and message before sending.",
      });
      return;
    }
    addToast({
      type: "success",
      title: "Message sent",
      message: "Demo: your message has been delivered to the helpdesk.",
    });
    setForm({ name: "", mobile: "", email: "", subject: "", message: "" });
  };

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="rounded-2xl bg-blue-700 p-8 text-white shadow-lg">
          <Building2 size={28} />
          <h2 className="mt-4 text-2xl font-bold">Gram Panchayat Office</h2>
          <p className="mt-4 flex items-start gap-3 text-sm leading-7">
            <MapPin size={18} className="mt-0.5 shrink-0" />
            Gram Panchayat Bhawan, Main Road, District Headquarters, Madhya Pradesh, India
          </p>
          <button
            onClick={() =>
              addToast({
                type: "info",
                title: "Calling helpline",
                message: "Demo: dialing +91 98765 43210",
              })
            }
            className="mt-3 flex items-center gap-3 text-sm hover:underline"
          >
            <Phone size={18} /> +91 98765 43210
          </button>
          <button
            onClick={() =>
              addToast({
                type: "info",
                title: "Opening mail",
                message: "Demo: launching mail client.",
              })
            }
            className="mt-3 flex items-center gap-3 text-sm hover:underline"
          >
            <Mail size={18} /> helpdesk@grampanchayat.gov.in
          </button>
          <div className="mt-6 rounded-xl bg-white/10 p-4 text-sm">
            <p className="font-bold">Working Hours</p>
            <p className="mt-1 text-blue-100">Monday to Saturday, 10:00 AM to 5:00 PM</p>
          </div>
        </div>
        <form
          className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
          onSubmit={submit}
        >
          <p className="text-sm font-bold uppercase tracking-wide text-blue-700">Contact Us</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">Send us a message</h3>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Field
              label="Full Name"
              required
              value={form.name}
              onChange={update("name")}
            />
            <Field
              label="Mobile Number"
              icon={Phone}
              required
              value={form.mobile}
              onChange={update("mobile")}
            />
            <Field
              label="Email Address"
              type="email"
              icon={Mail}
              value={form.email}
              onChange={update("email")}
            />
            <Field
              label="Subject"
              required
              value={form.subject}
              onChange={update("subject")}
            />
          </div>
          <label className="mt-4 grid gap-1.5 text-sm font-medium text-slate-700">
            Message
            <textarea
              rows={4}
              value={form.message}
              onChange={update("message")}
              placeholder="Type your message..."
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-blue-200 transition focus:border-blue-700 focus:ring-4"
            />
          </label>
          <Button type="submit" className="mt-5 w-full">
            Send Message
          </Button>
        </form>
      </div>
    </section>
  );
}

/* ----------------------- FOOTER ----------------------- */

function Footer({ onNavigate }) {
  const callNumber = () =>
    addToastGlobal({ type: "info", title: "Helpline", message: "Demo: dialing +91 98765 43210" });

  return (
    <footer className="bg-slate-900 py-10 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 text-sm sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="flex gap-3">
          <img
            src={logoUrl}
            alt=""
            className="size-12 rounded-full border border-white/10 bg-white object-cover"
          />
          <div>
            <p className="font-bold text-white">Gram Panchayat Portal</p>
            <p className="mt-1 leading-6">
              Demo website for citizen registration and online welfare applications.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="text-blue-300" size={20} />
          <p>Gram Panchayat Office, Madhya Pradesh, India</p>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="text-blue-300" size={20} />
          <button
            onClick={callNumber}
            className="text-left hover:underline"
          >
            Working hours: 10:00 AM to 5:00 PM
            <br />
            Helpline: +91 98765 43210
          </button>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <p className="font-bold text-white">Quick Links</p>
          {[
            ["Home", "home"],
            ["Schemes", "schemes"],
            ["About", "about"],
            ["Track", "track"],
            ["Contact", "contact"],
          ].map(([label, key]) => (
            <button
              key={key}
              onClick={() => onNavigate(key)}
              className="text-left text-slate-300 hover:text-white hover:underline"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 px-4 pt-6 text-center text-xs text-slate-400 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Gram Panchayat Citizen Portal Demo. Built for demonstration
        purposes.
      </div>
    </footer>
  );
}

/* ----------------------- HOME PAGE ----------------------- */

function HomePage({ onRegister, onApply, onNavigate, addToast }) {
  return (
    <>
      <Hero onRegister={onRegister} onApply={() => onApply(schemes[0])} />
      <NoticesStrip onNavigate={onNavigate} />
      <HowItWorks />
      <Schemes
        onApply={onApply}
        onViewDetails={(scheme) => onNavigate("scheme-detail", scheme)}
      />
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <div className="rounded-2xl bg-blue-700 p-8 text-white">
            <h3 className="text-2xl font-bold">Ready to apply for a scheme?</h3>
            <p className="mt-3 leading-7 text-blue-100">
              Register on the portal, complete your profile, and submit your first application in
              less than 10 minutes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="light" onClick={onRegister}>
                <UserPlus size={18} /> Register
              </Button>
              <Button
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white hover:text-blue-700"
                onClick={() => onNavigate("track")}
              >
                <Search size={18} /> Track Application
              </Button>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
            <h3 className="text-2xl font-bold text-slate-900">Latest Updates</h3>
            <div className="mt-4 grid gap-3">
              {notices.map((notice) => (
                <button
                  key={notice.title}
                  onClick={() =>
                    addToast({
                      type: "info",
                      title: notice.date,
                      message: notice.title,
                    })
                  }
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-blue-300 hover:shadow-md"
                >
                  <Bell size={18} className="mt-0.5 text-amber-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-500">{notice.date}</p>
                    <p className="text-sm font-semibold text-slate-800">{notice.title}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <FAQSection />
      <AdminPreview addToast={addToast} />
    </>
  );
}

/* ----------------------- TOAST CONTEXT-LESS GLOBAL ----------------------- */

let addToastGlobal = () => {};

/* ----------------------- APP ROOT ----------------------- */

function App() {
  const [view, setView] = useState("home");
  const [viewScheme, setViewScheme] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Himanshu");
  const [selectedScheme, setSelectedScheme] = useState(schemes[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [applications, setApplications] = useState([
    {
      id: "ANT-2026-0048",
      schemeName: "Funeral Assistance",
      status: "Payment Processing",
    },
    {
      id: "KAN-2026-0017",
      schemeName: "Girl Child Scheme",
      status: "Sarpanch Approved",
    },
    {
      id: "ANT-2026-0039",
      schemeName: "Funeral Assistance",
      status: "Under Secretary Verification",
    },
  ]);

  const addToast = (toast) => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, ...toast }]);
  };

  const removeToast = (id) =>
    setToasts((current) => current.filter((toast) => toast.id !== id));

  useEffect(() => {
    addToastGlobal = addToast;
  }, [addToast]);

  const navigate = (nextView, scheme = null) => {
    setView(nextView);
    setViewScheme(scheme);
    setMenuOpen(false);
    scrollTop();
  };

  const login = (name = userName) => {
    setIsLoggedIn(true);
    if (name) setUserName(name);
    navigate("dashboard");
    addToast({
      type: "success",
      title: "Login successful",
      message: `Welcome ${name}, opening dashboard.`,
    });
  };

  const logout = () => {
    setIsLoggedIn(false);
    navigate("home");
    addToast({ type: "info", title: "Logged out", message: "You have been signed out." });
  };

  const apply = (scheme = schemes[0]) => {
    setSelectedScheme(scheme);
    if (!isLoggedIn) {
      addToast({
        type: "info",
        title: "Login required",
        message: "Please login to start an application.",
      });
      navigate("login");
    } else {
      navigate("apply");
    }
  };

  const onSubmitted = (newApp) => {
    setApplications((current) => [newApp, ...current]);
    navigate("track");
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
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        userName={userName}
      />
      <main>
        {view === "home" && (
          <HomePage
            onRegister={() => navigate("register")}
            onApply={apply}
            onNavigate={navigate}
            addToast={addToast}
          />
        )}
        {view === "schemes" && (
          <Schemes
            onApply={apply}
            onViewDetails={(scheme) => navigate("scheme-detail", scheme)}
          />
        )}
        {view === "scheme-detail" && (
          <SchemeDetail
            scheme={viewScheme}
            onApply={apply}
            onBack={() => navigate("schemes")}
          />
        )}
        {view === "about" && <AboutPage />}
        {view === "register" && <Registration onLogin={login} addToast={addToast} />}
        {view === "login" && (
          <LoginPage
            onLogin={login}
            onRegister={() => navigate("register")}
            addToast={addToast}
          />
        )}
        {view === "dashboard" && (
          <Dashboard
            onApply={apply}
            onTrack={() => navigate("track")}
            onNavigate={navigate}
            userName={userName}
            applications={applications}
            addToast={addToast}
          />
        )}
        {view === "apply" && (
          <ApplicationForm
            selectedScheme={selectedScheme}
            onSubmitted={onSubmitted}
            onBack={() => navigate("schemes")}
            addToast={addToast}
          />
        )}
        {view === "track" && (
          <TrackingPage applications={applications} addToast={addToast} />
        )}
        {view === "admin" && <AdminPreview addToast={addToast} />}
        {view === "contact" && <ContactPage addToast={addToast} />}
      </main>
      <Footer onNavigate={navigate} />
      <ToastHost toasts={toasts} removeToast={removeToast} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);