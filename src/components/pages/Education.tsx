import React, { useRef, useState, useEffect, useCallback } from "react";
import SectionHeader from "../SectionHeader";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
} from "lucide-react";
import {
  FaGraduationCap,
  FaCoins,
  FaCalendarAlt,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
  FaTrophy,
  FaSchool,
  FaUniversity,
  FaChalkboardTeacher,
  FaMapMarkerAlt,
  FaPhoneAlt,
  // FaFileDownload,
  // FaFilePdf,
} from "react-icons/fa";

interface Scholarship {
  id: string;
  title: string;
  amount: string;
  eligibility: string;
  deadline: string;
}

interface Achiever {
  id: string;
  name: string;
  exam: string;
  result: string;
  year: string;
}

interface Institute {
  id: string;
  name: string;
  type: "School" | "College" | "Coaching Classes";
  board: string;
  location: string;
  phone: string;
}

interface Mentor {
  id: string;
  name: string;
  field: string;
  initials: string;
}

// interface Resource {
//   id: string;
//   title: string;
//   size: string;
//   href: string;
// }

const scholarships: Scholarship[] = [
  {
    id: "s1",
    title: "Merit Scholarship — Std X & XII",
    amount: "₹15,000",
    eligibility: "Above 85% marks, family income under ₹4L",
    deadline: "30 Sep",
  },
  {
    id: "s2",
    title: "Girl Child Higher Education Grant",
    amount: "₹25,000",
    eligibility: "Enrolled in any UG/PG program",
    deadline: "15 Oct",
  },
  {
    id: "s3",
    title: "Engineering & Medical Aid",
    amount: "₹40,000",
    eligibility: "Admission proof to recognised college",
    deadline: "05 Nov",
  },
  {
    id: "s4",
    title: "Skill & Diploma Support",
    amount: "₹10,000",
    eligibility: "Enrolled in ITI / polytechnic diploma",
    deadline: "20 Nov",
  },
];

const achievers: Achiever[] = [
  { id: "a1", name: "Sanika Kohali", exam: "HSC Science", result: "96.4%", year: "2026" },
  { id: "a2", name: "Omkar Bansode", exam: "SSC", result: "94.8%", year: "2026" },
  { id: "a3", name: "Prachi Kohali", exam: "NEET", result: "AIR 3,210", year: "2026" },
  { id: "a4", name: "Yash Ramteke", exam: "JEE Mains", result: "99.1 %ile", year: "2026" },
];

const institutes: Institute[] = [
  {
    id: "i1",
    name: "Kohali Samaj Vidya Mandir",
    type: "School",
    board: "CBSE · Class I–X",
    location: "Dharampeth, Nagpur",
    phone: "07120000001",
  },
  {
    id: "i2",
    name: "New Era Junior College",
    type: "College",
    board: "State Board · Arts, Commerce, Science",
    location: "Sadar, Nagpur",
    phone: "07120000002",
  },
  {
    id: "i3",
    name: "Pragati Career Academy",
    type: "Coaching Classes",
    board: "MHT-CET, NEET, JEE",
    location: "Sitabuldi, Nagpur",
    phone: "07120000003",
  },
];

const mentors: Mentor[] = [
  { id: "m1", name: "Adv. Meera Kohali", field: "Law & Civil Services", initials: "MK" },
  { id: "m2", name: "Dr. Sunil Kohali", field: "Medicine (NEET)", initials: "SK" },
  { id: "m3", name: "Rahul Ingole", field: "Engineering (JEE)", initials: "RI" },
];

// const resources: Resource[] = [
//   { id: "r1", title: "Scholarship Application Form 2026", size: "412 KB", href: "#" },
//   { id: "r2", title: "Toppers List — Last 5 Years", size: "780 KB", href: "#" },
//   { id: "r3", title: "Career Guidance Handbook", size: "1.2 MB", href: "#" },
// ];

const AUTO_SLIDE_MS = 4000;

// shared responsive container so every section lines up the same way on
// mobile / iPad / iPad Pro (matches the width scheme used elsewhere in the app)
const CONTAINER =
  "mx-auto w-full px-4 sm:px-6 md:max-w-3xl md:px-8 lg:max-w-4xl lg:px-10 xl:max-w-5xl";

// animated count-up used for the hero stat numbers
const Counter: React.FC<{ target: number; suffix?: string; duration?: number }> = ({
  target,
  suffix = "",
  duration = 1200,
}) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let rafId: number;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return (
    <>
      {value}
      {suffix}
    </>
  );
};

const Education: React.FC = () => {
  // ---- Scholarship auto-slider (no manual scroll — index-driven transform) ----
  const [activeSlide, setActiveSlide] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startAutoSlide = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % scholarships.length);
    }, AUTO_SLIDE_MS);
  }, []);

  useEffect(() => {
    startAutoSlide();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startAutoSlide]);

  function goToSlide(index: number) {
    const next = (index + scholarships.length) % scholarships.length;
    setActiveSlide(next);
    startAutoSlide(); // reset the timer so it doesn't jump right after a manual tap
  }
  const navigate = useNavigate();

  return (
    <div className="pb-6">
        {/*  Header */}

            <div
              className="mx-auto flex w-full items-center justify-between gap-3 px-4 pt-3 sm:px-6 md:max-w-3xl md:gap-4 md:px-8 md:pt-5 lg:max-w-4xl lg:px-10 xl:max-w-5xl"
            >
              <SectionHeader
                eyebrow="Learning & Growth"
                title="Education"
              />

              <button
                onClick={() => navigate("/home")}
                className="group mb-3.5 flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-full border border-transparent bg-[linear-gradient(115deg,var(--maroon-900),var(--maroon-700)_65%,var(--maroon-850))] shadow-sm transition-all duration-200 hover:border-[var(--gold-500)] hover:shadow-[0_6px_16px_-4px_rgba(212,175,55,0.45)] active:scale-95 md:h-[40px] md:w-[40px]"
              >
                <ChevronLeft
                  className="h-4 w-4 text-white transition-transform duration-200 group-hover:-translate-x-0.5 md:h-[18px] md:w-[18px]"
                  strokeWidth={2.2}
                />
              </button>
            </div>
      {/* Hero */}
        <div className={CONTAINER}>
          <div
          className="relative overflow-hidden rounded-[22px] border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(150deg,var(--maroon-950)_0%,var(--maroon-900)_38%,var(--maroon-700)_100%)] px-5 pb-6 pt-5 shadow-[var(--shadow-maroon)] md:rounded-[28px] md:px-8 md:pb-8 md:pt-7 lg:px-10"
        >
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px),repeating-linear-gradient(-60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px)]" />
          <div className="flex flex-col items-center gap-3 text-center md:flex-row md:items-start md:gap-10 md:text-left">

            {/* Hero Icon */}

            <div className="flex flex-shrink-0 flex-col items-center md:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(155deg,var(--gold-300),var(--gold-600))] shadow-[0_6px_16px_rgba(0,0,0,0.3)] md:h-16 md:w-16 lg:h-[72px] lg:w-[72px]">
                <FaGraduationCap className="h-6 w-6 text-[var(--maroon-950)] md:h-7 md:w-7" strokeWidth={1.8} />
              </div>

              <h2 className="mt-3 text-xl font-extrabold leading-tight text-white md:max-w-[260px] md:text-4xl">
                Education & Excellence
              </h2>
            </div>

            {/* Hero Content */}

            <div className="md:flex-1">
              <p className="mt-0 text-sm text-[var(--gold-100)]">
                Bridging every Kohali student with the scholarships, mentors and institutes they need to grow.
              </p>

              {/* Statistics */}
              <div className="mt-6 grid grid-cols-3 divide-x divide-[var(--gold-500)]/25 rounded-2xl border border-[var(--gold-500)]/25 bg-black/15 py-3 backdrop-blur-sm md:max-w-md md:py-4">
                <div className="text-center">
                  <p className="font-serif text-lg font-extrabold text-[var(--gold-300)] md:text-2xl">
                    <Counter target={120} suffix="+" />
                  </p>
                  <p className="text-[11px] font-medium text-[var(--gold-100)]/75 md:text-xs">Scholarships</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-lg font-extrabold text-[var(--gold-300)] md:text-2xl">
                    <Counter target={45} />
                  </p>
                  <p className="text-[11px] font-medium text-[var(--gold-100)]/75 md:text-xs">Mentors</p>
                </div>
                <div className="text-center">
                  <p className="font-serif text-lg font-extrabold text-[var(--gold-300)] md:text-2xl">
                    <Counter target={18} />
                  </p>
                  <p className="text-[11px] font-medium text-[var(--gold-100)]/75 md:text-xs">Institutes</p>
                </div>
              </div>

            </div>
          </div>
        </div>

        </div>

      {/* Scholarships — auto-advancing slider, no scroll gesture */}
      <section className="mt-5">
        <div className={`flex items-center justify-between gap-3 pt-3 md:pt-5 mb-2 ${CONTAINER}`}>
          <SectionHeader
          eyebrow="Support for Success"
          title="Scholarships & Aid"
        />
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            aria-label="Previous scholarship"
            onClick={() => goToSlide(activeSlide - 1)}
            className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--gold-500)]/50 bg-[var(--paper)] text-[var(--maroon-800)] shadow-[0_3px_8px_rgba(90,10,20,0.15)] transition-all duration-150 hover:border-[var(--gold-500)] hover:bg-[var(--gold-100)] active:scale-90 md:h-9 md:w-9"
          >
            <FaChevronLeft className="h-3 w-3" />
          </button>
          <button
            aria-label="Next scholarship"
            onClick={() => goToSlide(activeSlide + 1)}
            className="grid h-8 w-8 place-items-center rounded-full border-2 border-[var(--gold-500)]/50 bg-[var(--paper)] text-[var(--maroon-800)] shadow-[0_3px_8px_rgba(90,10,20,0.15)] transition-all duration-150 hover:border-[var(--gold-500)] hover:bg-[var(--gold-100)] active:scale-90 md:h-9 md:w-9"
          >
            <FaChevronRight className="h-3 w-3" />
          </button>
        </div>
        </div>

        <div className={CONTAINER}>
          <div className="relative overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {scholarships.map((s) => (
                <div key={s.id} className="w-full shrink-0 px-0.5">
                  <div className="relative flex flex-col justify-between rounded-3xl border-2 border-[var(--gold-400)]/60 bg-[var(--paper)] p-5 shadow-[0_14px_30px_rgba(90,10,20,0.18)] md:p-7">
                   
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] text-[var(--maroon-950)] shadow-[0_4px_10px_rgba(212,175,55,0.35)] md:h-11 md:w-11">
                          <FaCoins className="h-4 w-4 md:h-5 md:w-5" />
                        </span>
                        <span className="font-serif text-xl font-extrabold text-[var(--maroon-900)] md:text-2xl">
                          {s.amount}
                        </span>
                      </div>
                      <h3 className="mt-3 text-sm font-bold text-[var(--ink)] md:text-base">{s.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] md:text-sm">{s.eligibility}</p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-dashed border-[var(--gold-300)]/70 pt-3">
                      <span className="flex items-center gap-1 text-[11px] font-bold text-[var(--maroon-700)] md:text-xs">
                        <FaCalendarAlt className="h-3 w-3" />
                        {s.deadline}
                      </span>
                      <button className="kc-btn-shine flex items-center gap-1 rounded-full bg-[linear-gradient(150deg,var(--maroon-800),var(--maroon-950))] px-3.5 py-1.5 text-xs font-bold text-[var(--gold-300)] shadow-[0_4px_10px_rgba(90,10,20,0.3)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95 md:px-4 md:py-2 md:text-sm">
                        Apply
                        <FaArrowRight className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* dot indicators */}
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {scholarships.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Go to scholarship ${i + 1}`}
              onClick={() => goToSlide(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeSlide === i
                  ? "w-5 bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))]"
                  : "w-1.5 bg-[var(--gold-400)]/45"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Achievers wall */}
      <section className={`mt-5 ${CONTAINER}`}>
        <SectionHeader eyebrow="This year's toppers" title="Achievers Wall" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {achievers.map((a) => (
            <div
              key={a.id}
              className="group relative flex flex-col items-center overflow-hidden rounded-3xl border-2 border-[var(--gold-300)]/50 bg-[var(--paper)] p-4 text-center shadow-[0_8px_20px_rgba(90,10,20,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-400)] hover:shadow-[0_14px_28px_rgba(90,10,20,0.2)] md:p-5"
            >
              <span className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-[linear-gradient(90deg,var(--gold-300),var(--gold-500))]" />
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[linear-gradient(150deg,var(--maroon-800),var(--maroon-950))] ring-4 ring-[var(--gold-400)]/70 transition-transform duration-300 group-hover:scale-105 md:h-20 md:w-20">
                <span className="font-serif text-lg font-extrabold text-[var(--gold-300)] md:text-xl">
                  {a.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
                <FaTrophy className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] p-1 text-[var(--maroon-950)] shadow-[0_2px_6px_rgba(212,175,55,0.45)]" />
              </div>
              <p className="mt-3 text-sm font-bold text-[var(--ink)] md:text-base">{a.name}</p>
              <p className="text-[11px] text-[var(--text-muted)] md:text-xs">
                {a.exam} · {a.year}
              </p>
              <p className="mt-1 font-serif text-sm font-extrabold text-[var(--maroon-800)] md:text-base">{a.result}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Institutes directory */}
      <section className={`mt-9 ${CONTAINER}`}>
        <SectionHeader eyebrow="Education Nearby" title="Institutes Directory" />
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4">
          {institutes.map((inst) => (
            <div
              key={inst.id}
              className="group relative flex gap-3 overflow-hidden rounded-2xl border-2 border-[var(--gold-300)]/50 bg-[var(--paper)] p-4 shadow-[0_8px_20px_rgba(90,10,20,0.1)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--gold-400)] hover:shadow-[0_14px_28px_rgba(90,10,20,0.2)] md:p-5"
            >
             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] text-[var(--maroon-950)] shadow-[0_4px_10px_rgba(212,175,55,0.35)] transition-transform duration-300 group-hover:scale-105 md:h-14 md:w-14">
                {inst.type === "School" ? (
                  <FaSchool className="h-5 w-5 md:h-6 md:w-6" />
                ) : inst.type === "College" ? (
                  <FaUniversity className="h-5 w-5 md:h-6 md:w-6" />
                ) : (
                  <FaChalkboardTeacher className="h-5 w-5 md:h-6 md:w-6" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-bold text-[var(--ink)] md:text-base">{inst.name}</h3>
                  <span className="shrink-0 rounded-full bg-[var(--maroon-900)] px-2 py-0.5 text-[10px] font-bold text-[var(--gold-300)]">
                    {inst.type}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] md:text-sm">{inst.board}</p>
                <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--text-muted)] md:text-xs">
                  <FaMapMarkerAlt className="h-3 w-3 text-[var(--maroon-700)]" />
                  {inst.location}
                </p>
                <a
                  href={`tel:${inst.phone}`}
                  className="mt-2 inline-flex items-center gap-1 rounded-full bg-[linear-gradient(150deg,var(--maroon-800),var(--maroon-950))] px-3 py-1 text-[11px] font-bold text-[var(--gold-300)] shadow-[0_3px_8px_rgba(90,10,20,0.25)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-95"
                >
                  <FaPhoneAlt className="h-2.5 w-2.5" />
                  Call
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mentorship connect */}
      <section className={`mt-5 ${CONTAINER}`}>
        <div className="relative overflow-hidden rounded-3xl border-2 border-[var(--gold-500)]/30 bg-[linear-gradient(150deg,var(--maroon-800),var(--maroon-950))] p-5 shadow-[0_12px_30px_rgba(90,10,20,0.3)] md:p-7">
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border-4 border-[var(--gold-500)]/15" />
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--gold-400)]/85">Mentorship</p>
          <h2 className="mt-1 font-serif text-lg font-extrabold text-[var(--gold-300)] md:text-xl">
            Talk to a mentor from your samaj
          </h2>
          <p className="mt-1 text-xs text-[var(--gold-100)]/75 md:text-sm">
            Get one-on-one guidance for exams, careers and higher studies.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 md:gap-4">
            <div className="flex -space-x-3">
              {mentors.map((m) => (
                <div
                  key={m.id}
                  title={`${m.name} · ${m.field}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--maroon-950)] bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] text-xs font-extrabold text-[var(--maroon-950)] shadow-[0_3px_8px_rgba(212,175,55,0.35)] transition-transform duration-200 hover:z-10 hover:-translate-y-1 hover:scale-110 md:h-12 md:w-12 md:text-sm"
                >
                  {m.initials}
                </div>
              ))}
            </div>
            <button className="kc-btn-shine flex items-center gap-2 rounded-full bg-[linear-gradient(120deg,var(--gold-300),var(--gold-500))] px-4 py-2 text-xs font-extrabold text-[var(--maroon-950)] shadow-[0_4px_12px_rgba(212,175,55,0.4)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(212,175,55,0.5)] active:scale-95 md:px-5 md:py-2.5 md:text-sm">
              Request a Mentor
              <FaArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Resources */}
      {/* <section className="mt-9">
        <SectionHeader title="Resources & Downloads" />
        <div className="flex flex-col gap-2 px-4">
          {resources.map((r) => (
            <a
              key={r.id}
              href={r.href}
              className="group flex items-center justify-between rounded-2xl border-2 border-[var(--gold-300)]/50 bg-[var(--paper)] px-4 py-3 shadow-[0_6px_16px_rgba(90,10,20,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--gold-400)] hover:shadow-[0_10px_22px_rgba(90,10,20,0.16)]"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--maroon-900)]/10 text-[var(--maroon-700)] transition-colors duration-200 group-hover:bg-[var(--maroon-900)]/20">
                  <FaFilePdf className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[var(--ink)]">{r.title}</p>
                  <p className="text-[11px] text-[var(--text-muted)]">{r.size}</p>
                </div>
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--gold-600)] transition-all duration-200 group-hover:bg-[var(--gold-100)] group-hover:text-[var(--maroon-800)]">
                <FaFileDownload className="h-4 w-4" />
              </span>
            </a>
          ))}
        </div>
      </section> */}

      <style>{`
        @keyframes kc-shine {
          0% { transform: translateX(-100%); }
          55%, 100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Education;