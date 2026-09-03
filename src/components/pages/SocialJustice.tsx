import React from "react";
import {
  FaBalanceScale,
  FaGraduationCap,
  FaFileSignature,
  FaVenus,
  FaShieldAlt,
  FaBullhorn,
  FaPhoneAlt,
  FaWhatsapp,
  FaHandHoldingHeart,
  FaCalendarAlt,
  FaUsers,
  FaAward,
  FaArrowRight,
} from "react-icons/fa";

// shared responsive container — matches Employment.tsx so both pages line
const CONTAINER =
  "mx-auto w-full px-5 sm:px-6 md:max-w-3xl md:px-8 lg:max-w-4xl lg:px-10 xl:max-w-5xl";

type Pillar = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const pillars: Pillar[] = [
  {
    icon: <FaFileSignature className="h-5 w-5" />,
    title: "Legal Aid & Rights Awareness",
    description:
      "Free consultation for caste-certificate, land, and inheritance disputes, plus plain-language guides to know your rights.",
  },
  {
    icon: <FaGraduationCap className="h-5 w-5" />,
    title: "Education & Scholarships",
    description:
      "Scholarship guidance, exam coaching tie-ups, and school-dropout prevention for children across the community.",
  },
  {
    icon: <FaShieldAlt className="h-5 w-5" />,
    title: "Reservation & Documentation Support",
    description:
      "Help completing caste validity, non-creamy-layer, and domicile paperwork so eligible families don't lose out on entitlements.",
  },
  {
    icon: <FaVenus className="h-5 w-5" />,
    title: "Women's Empowerment",
    description:
      "Self-help groups, skill workshops, and a dedicated support line for women facing harassment or domestic distress.",
  },
  {
    icon: <FaBullhorn className="h-5 w-5" />,
    title: "Anti-Discrimination Helpline",
    description:
      "A confidential channel to report caste-based discrimination at work, school, or in public spaces, with case follow-up.",
  },
  {
    icon: <FaHandHoldingHeart className="h-5 w-5" />,
    title: "Youth Leadership",
    description:
      "Mentorship circles and civic-training programs that prepare young community members to lead local initiatives.",
  },
];

type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "1,240+", label: "Families supported" },
  { value: "312", label: "Cases resolved" },
  { value: "86", label: "Scholarships awarded" },
  { value: "24", label: "Awareness camps held" },
];

type Program = {
  icon: React.ReactNode;
  title: string;
  description: string;
  status: "Enrolling" | "Ongoing" | "Every Sunday";
};

const programs: Program[] = [
  {
    icon: <FaCalendarAlt className="h-4 w-4" />,
    title: "Caste Certificate Clinic",
    description:
      "Volunteer advocates help families gather and file the right documents — no fee, no middleman.",
    status: "Every Sunday",
  },
  {
    icon: <FaUsers className="h-4 w-4" />,
    title: "Nyay Sathi Mentorship",
    description:
      "Law students and working professionals pair up with first-generation graduates for one-on-one guidance.",
    status: "Ongoing",
  },
  {
    icon: <FaAward className="h-4 w-4" />,
    title: "Samman Scholarship Drive",
    description:
      "Applications open for the annual scholarship round supporting students from class 8 through post-graduation.",
    status: "Enrolling",
  },
];

const statusStyles: Record<Program["status"], string> = {
  Enrolling: "bg-[var(--gold-100)] text-[var(--maroon-800)] ring-1 ring-[var(--gold-400)]/40",
  Ongoing: "bg-[var(--maroon-900)] text-[var(--gold-300)] ring-1 ring-[var(--gold-500)]/30",
  "Every Sunday": "bg-[var(--gold-500)] text-[var(--maroon-950)] ring-1 ring-[var(--gold-600)]/30",
};

const SocialJustice: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--cream)] pb-24 text-[var(--ink)] sm:pb-10">
      {/* ---------- Hero ---------- */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[var(--maroon-950)] via-[var(--maroon-900)] to-[var(--maroon-800)] px-5 pt-8 pb-16 shadow-[var(--shadow-maroon)] rounded-b-[2.5rem] md:px-8 md:pt-10 md:pb-20 md:rounded-b-[3rem] lg:px-10">
        {/* decorative rings + specks, matches Employment hero */}
        <svg
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 opacity-20 sm:h-72 sm:w-72"
          viewBox="0 0 200 200"
          fill="none"
        >
          <circle cx="100" cy="100" r="98" stroke="var(--gold-400)" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="76" stroke="var(--gold-500)" strokeWidth="1" />
        </svg>
        <div className="pointer-events-none absolute top-16 -left-14 h-32 w-32 rounded-full border border-[var(--gold-400)]/10" />
        <div className="pointer-events-none absolute bottom-6 right-10 h-2 w-2 rounded-full bg-[var(--gold-400)]" />
        <div className="pointer-events-none absolute top-10 right-28 h-1.5 w-1.5 rounded-full bg-[var(--gold-300)]" />

        <div className={`relative ${CONTAINER} !px-0`}>
          <div className="flex items-center justify-between">
            <div>
              <span className="inline-block h-1 w-8 rounded-full bg-[var(--gold-500)] mb-2" />
              <div className="flex items-center gap-2 text-[var(--gold-400)]">
                <FaBalanceScale className="h-4 w-4" />
                <span className="text-sm tracking-wide">Nyay &amp; Samman</span>
              </div>
              <h1 className="mt-3 max-w-xs font-serif text-2xl leading-tight text-[var(--gold-100)] sm:max-w-md md:text-3xl">
                A community that stands up for its own
              </h1>
            </div>
            <div className="hidden h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[var(--gold-500)]/15 ring-1 ring-[var(--gold-400)]/40 sm:grid">
              <FaBalanceScale className="text-lg text-[var(--gold-400)] md:text-xl" />
            </div>
          </div>

          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--gold-100)]/80 sm:max-w-md md:text-base">
            Kohli Samaj's Social Justice cell works on the ground — resolving
            disputes, unlocking entitlements, and pushing back on
            discrimination wherever it shows up.
          </p>
        </div>
      </div>

      {/* ---------- Floating impact card (overlaps hero, like Employment's search card) ---------- */}
      <div className={`relative -mt-9 ${CONTAINER}`}>
        <div className="rounded-2xl bg-[var(--paper)] p-4 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/40 md:p-5">
          <p className="px-1 text-[11px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
            Impact so far
          </p>
          <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-xl border-l-2 border-[var(--gold-500)] bg-[var(--cream)]/60 px-3 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--cream)] hover:shadow-sm"
              >
                <p className="font-serif text-xl text-[var(--maroon-900)] transition-transform duration-300 group-hover:scale-105 md:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ---------- Commitment ---------- */}
      <div className={`mt-8 ${CONTAINER}`}>
        <div className="flex items-start gap-3">
          <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[var(--gold-500)]" />
          <div>
            <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)] md:text-xl">
              Our commitment
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-muted)]">
              Justice isn't a single case won — it's a family that keeps its
              land, a child who stays in school, a woman who feels safe
              speaking up. Every program below exists to make one of those
              things a little more certain.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Pillars ---------- */}
      <div className={`mt-8 ${CONTAINER}`}>
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-base font-bold text-[var(--maroon-900)] md:text-lg">
            Where we focus
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group relative overflow-hidden rounded-2xl border-l-4 border-[var(--gold-500)] bg-[var(--paper)] p-4 shadow-[var(--shadow-maroon)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-400)] hover:shadow-[0_14px_28px_rgba(90,10,20,0.18)] md:p-5"
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--gold-500)]/5 transition-transform duration-300 group-hover:scale-110" />
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--maroon-800)] to-[var(--maroon-950)] text-[var(--gold-400)] shadow-[var(--shadow-maroon)] transition-transform duration-300 group-hover:scale-110 md:h-11 md:w-11">
                {pillar.icon}
              </div>
              <h3 className="mt-3 text-[15px] font-semibold text-[var(--maroon-900)] md:text-base">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Impact band ---------- */}
      <div className="mt-10">
        <div className="relative overflow-hidden bg-gradient-to-br from-[var(--maroon-900)] to-[var(--maroon-700)] py-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[var(--gold-500)]/10" />
          <div className="pointer-events-none absolute -bottom-14 left-10 h-32 w-32 rounded-full bg-[var(--gold-500)]/5" />

          <div className={`relative ${CONTAINER}`}>
            <h2 className="font-serif text-lg font-bold text-[var(--gold-100)] md:text-xl">
              Numbers behind the work
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-xl border-l-2 border-[var(--gold-500)] py-1 pl-3 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="font-serif text-2xl text-[var(--gold-100)] transition-transform duration-300 group-hover:scale-105 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[var(--gold-300)]/80">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Ongoing programs ---------- */}
      <div className={`mt-10 ${CONTAINER}`}>
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-base font-bold text-[var(--maroon-900)] md:text-lg">
            Programs running now
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <div
              key={program.title}
              className="group relative flex overflow-hidden rounded-2xl bg-[var(--paper)] shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(90,10,20,0.18)] hover:ring-[var(--gold-400)]/50"
            >
              <div className="w-1.5 shrink-0 bg-gradient-to-b from-[var(--gold-500)] to-[var(--maroon-800)]" />

              <div className="flex flex-1 flex-col p-4 md:p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--maroon-900)]/10 text-[var(--maroon-800)] ring-1 ring-[var(--maroon-700)]/20 transition-transform duration-300 group-hover:scale-105">
                      {program.icon}
                    </div>
                    <h3 className="text-[15px] font-semibold leading-snug text-[var(--maroon-900)] md:text-base">
                      {program.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {program.description}
                </p>

                <div className="mt-3">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-semibold ${statusStyles[program.status]}`}
                  >
                    {program.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Report / helpline CTA ---------- */}
      <div className={`mt-10 ${CONTAINER}`}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--maroon-950)] via-[var(--maroon-900)] to-[var(--maroon-800)] p-5 shadow-[var(--shadow-maroon)] md:p-7">
          <div className="pointer-events-none absolute -bottom-10 -right-6 h-28 w-28 rounded-full bg-[var(--gold-500)]/10" />
          <div className="pointer-events-none absolute top-6 right-16 h-1.5 w-1.5 rounded-full bg-[var(--gold-300)]" />

          <div className="relative">
            <h2 className="font-serif text-lg font-bold text-[var(--gold-100)] sm:text-xl">
              Facing discrimination or need help?
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--gold-100)]/80">
              Reach the Social Justice cell directly. Every call and message
              is kept confidential.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:+911234567890"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-4 py-2.5 text-sm font-semibold text-[var(--maroon-950)] shadow-[var(--shadow-gold)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--gold-400)] hover:shadow-lg active:scale-95"
              >
                <FaPhoneAlt className="h-3.5 w-3.5" />
                Call helpline
              </a>
              <a
                href="https://wa.me/911234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:bg-emerald-500 hover:shadow-lg active:scale-95"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Quiet secondary link ---------- */}
      <div className={`mt-6 ${CONTAINER}`}>
        <button className="group flex items-center gap-1.5 text-sm font-semibold text-[var(--maroon-800)] transition-colors duration-150 hover:text-[var(--maroon-900)]">
          Read past case outcomes
          <FaArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      {/* ---------- Sticky mobile CTA ---------- */}
      <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center gap-3 px-5 sm:hidden">
        <a
          href="tel:+911234567890"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--maroon-900)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)] ring-1 ring-[var(--gold-500)]/40 transition-transform duration-150 active:scale-90"
          aria-label="Call helpline"
        >
          <FaPhoneAlt className="text-sm" />
        </a>
        <a
          href="https://wa.me/911234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full max-w-[calc(24rem-3.5rem)] items-center justify-center gap-2 rounded-full bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-150 active:scale-95"
        >
          <FaWhatsapp />
          WhatsApp the helpline
        </a>
      </div>
    </div>
  );
};

export default SocialJustice;