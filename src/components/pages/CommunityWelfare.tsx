import React from "react";
import {
  FaHandHoldingHeart,
  FaHeartbeat,
  FaWheelchair,
  FaExclamationTriangle,
  FaAmbulance,
  FaBalanceScale,
  FaPhoneAlt,
  FaQuoteLeft,
  FaStethoscope,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

interface WelfareCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
}

interface WelfareCase {
  id: string;
  title: string;
  status: "Open" | "In Progress" | "Resolved";
  description: string;
  raised: number;
  goal: number;
}

interface HelplineContact {
  id: string;
  label: string;
  number: string;
  icon: React.ReactNode;
}

interface HealthCamp {
  id: string;
  day: string;
  month: string;
  title: string;
  location: string;
}

interface Testimonial {
  id: string;
  quote: string;
  name: string;
}

const FUND_RAISED = 812000;
const FUND_GOAL = 1000000;
const FUND_PERCENT = Math.round((FUND_RAISED / FUND_GOAL) * 100);
const RING_RADIUS = 54;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const categories: WelfareCategory[] = [
  { id: "c1", title: "Medical Aid", icon: <FaHeartbeat className="h-5 w-5" /> },
  { id: "c2", title: "Financial Help", icon: <FaHandHoldingHeart className="h-5 w-5" /> },
  { id: "c3", title: "Elderly Care", icon: <FaWheelchair className="h-5 w-5" /> },
  { id: "c4", title: "Emergency Relief", icon: <FaExclamationTriangle className="h-5 w-5" /> },
];

const cases: WelfareCase[] = [
  {
    id: "w1",
    title: "Kidney surgery support — Ramesh Kohli",
    status: "Open",
    description: "Family seeking help toward hospital and post-op costs.",
    raised: 45000,
    goal: 80000,
  },
  {
    id: "w2",
    title: "Widow pension paperwork assistance",
    status: "In Progress",
    description: "Samaj volunteers helping file government pension forms.",
    raised: 0,
    goal: 0,
  },
  {
    id: "w3",
    title: "Flood relief — Sitabuldi families",
    status: "Resolved",
    description: "Essentials distributed to 14 affected households.",
    raised: 60000,
    goal: 60000,
  },
];

const helplines: HelplineContact[] = [
  { id: "h1", label: "Samaj Helpline", number: "07120001234", icon: <FaPhoneAlt className="h-4 w-4" /> },
  { id: "h2", label: "Ambulance", number: "108", icon: <FaAmbulance className="h-4 w-4" /> },
  { id: "h3", label: "Legal Aid Desk", number: "07120005678", icon: <FaBalanceScale className="h-4 w-4" /> },
];

const camps: HealthCamp[] = [
  { id: "hc1", day: "14", month: "SEP", title: "Free Diabetes & BP Checkup", location: "Samaj Bhavan, Dharampeth" },
  { id: "hc2", day: "28", month: "SEP", title: "Eye Checkup & Cataract Screening", location: "Community Hall, Sadar" },
];

const testimonials: Testimonial[] = [
  { id: "t1", quote: "The samaj arranged funds within a week when my father needed surgery.", name: "Anita Kohli" },
  { id: "t2", quote: "Volunteers helped my mother get her pension approved after months of delay.", name: "Suresh Bansode" },
];

const statusStyles: Record<WelfareCase["status"], string> = {
  Open: "bg-[var(--maroon-800)] text-[var(--gold-300)]",
  "In Progress": "bg-[var(--gold-100)] text-[var(--gold-700)]",
  Resolved: "bg-[var(--maroon-900)]/5 text-[var(--text-muted)]",
};

const CommunityWelfare: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--cream)] pb-24">
      {/* Hero — donation ring */}
      <section className="bg-[var(--maroon-950)] px-6 pb-8 pt-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--gold-500)]/15 px-3 py-1 text-xs font-medium text-[var(--gold-300)]">
          <FaHandHoldingHeart className="h-3.5 w-3.5" />
          Sahayog Nidhi
        </span>

        <div className="mt-5 flex items-center gap-5">
          <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                strokeWidth="10"
                fill="none"
                className="stroke-[var(--maroon-800)]"
              />
              <circle
                cx="60"
                cy="60"
                r={RING_RADIUS}
                strokeWidth="10"
                fill="none"
                strokeLinecap="round"
                className="stroke-[var(--gold-500)]"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={RING_CIRCUMFERENCE - (RING_CIRCUMFERENCE * FUND_PERCENT) / 100}
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="font-serif text-2xl font-bold text-[var(--gold-300)]">{FUND_PERCENT}%</span>
              <span className="text-[10px] text-[var(--gold-100)]/70">funded</span>
            </div>
          </div>

          <div className="min-w-0">
            <p className="text-sm text-[var(--gold-100)]/80">Welfare Fund raised</p>
            <p className="font-serif text-xl font-bold text-[var(--gold-300)]">
              ₹{FUND_RAISED.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-[var(--gold-100)]/60">of ₹{FUND_GOAL.toLocaleString("en-IN")} goal</p>
            <button className="mt-3 flex items-center gap-1 rounded-full bg-[var(--gold-500)] px-4 py-1.5 text-xs font-semibold text-[var(--maroon-950)] transition-transform active:scale-95">
              Donate Now
              <FaArrowRight className="h-2.5 w-2.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Category tiles */}
      <section className="-mt-5 px-4">
        <div className="grid grid-cols-4 gap-2 rounded-2xl bg-[var(--paper)] p-3 shadow-md">
          {categories.map((c) => (
            <button key={c.id} className="flex flex-col items-center gap-1.5 rounded-xl px-1 py-2 active:bg-[var(--gold-100)]">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--maroon-900)]/5 text-[var(--maroon-800)]">
                {c.icon}
              </span>
              <span className="text-center text-[10px] leading-tight text-[var(--ink)]">{c.title}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Active cases */}
      <section className="mt-8">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Welfare Requests</h2>
        </div>

        <div className="mt-3 flex flex-col gap-2 px-4">
          {cases.map((c) => (
            <div key={c.id} className="rounded-2xl bg-[var(--paper)] p-4 shadow-sm">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-[var(--ink)]">{c.title}</h3>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${statusStyles[c.status]}`}>
                  {c.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{c.description}</p>

              {c.goal > 0 && (
                <div className="mt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--maroon-900)]/10">
                    <div
                      className="h-full rounded-full bg-[var(--gold-500)]"
                      style={{ width: `${Math.min((c.raised / c.goal) * 100, 100)}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                    ₹{c.raised.toLocaleString("en-IN")} raised of ₹{c.goal.toLocaleString("en-IN")}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Emergency helpline strip */}
      <section className="mt-8 px-4">
        <div className="flex items-center gap-2">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Emergency Helplines</h2>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {helplines.map((h) => (
            <a
              key={h.id}
              href={`tel:${h.number}`}
              className="flex shrink-0 items-center gap-2 rounded-full bg-[var(--maroon-900)] px-4 py-2 text-[var(--gold-300)]"
            >
              {h.icon}
              <span className="text-xs font-medium">{h.label}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Health camps */}
      <section className="mt-8">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Health Camps</h2>
        </div>

        <div className="mt-3 flex flex-col gap-2 px-4">
          {camps.map((camp) => (
            <div key={camp.id} className="flex items-center gap-3 rounded-2xl bg-[var(--paper)] p-3 shadow-sm">
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--gold-100)] text-[var(--gold-700)]">
                <span className="font-serif text-base font-bold leading-none">{camp.day}</span>
                <span className="text-[10px]">{camp.month}</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1 text-sm font-medium text-[var(--ink)]">
                  <FaStethoscope className="h-3.5 w-3.5 shrink-0 text-[var(--maroon-700)]" />
                  {camp.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                  <FaMapMarkerAlt className="h-3 w-3 text-[var(--maroon-700)]" />
                  {camp.location}
                </p>
              </div>
              <FaCalendarAlt className="h-4 w-4 shrink-0 text-[var(--gold-600)]" />
            </div>
          ))}
        </div>
      </section>

      {/* Community voices */}
      <section className="mt-8">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Community Voices</h2>
        </div>

        <div className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
          {testimonials.map((t) => (
            <div key={t.id} className="w-64 shrink-0 snap-start rounded-2xl bg-[var(--maroon-900)] p-4">
              <FaQuoteLeft className="h-4 w-4 text-[var(--gold-500)]/60" />
              <p className="mt-2 text-sm text-[var(--gold-100)]">{t.quote}</p>
              <p className="mt-3 text-xs font-medium text-[var(--gold-400)]">— {t.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CommunityWelfare;