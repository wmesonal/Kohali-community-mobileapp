import { useEffect, useMemo, useRef, useState } from "react";
import SectionHeader from "../SectionHeader";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
} from "lucide-react";
import {
  FaBriefcase,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaPhoneAlt,
  FaBookmark,
  FaRegBookmark,
  FaSearch,
  FaMoneyBillWave,
  FaBuilding,
  FaStar,
  // FaPlus,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";


type JobType = "Full-time" | "Part-time" | "Freelance" | "Internship" | "Business";

interface Job {
  id: string;
  title: string;
  company: string;
  category: JobType;
  location: string;
  salaryRange: string;
  description: string;
  postedAgo: string;
  isFeatured?: boolean;
  mobile: string;
  whatsapp: string;
}

const CATEGORIES: Array<JobType | "All"> = [
  "All",
  "Full-time",
  "Part-time",
  "Freelance",
  "Internship",
  "Business",
];

const JOBS: Job[] = [
  {
    id: "1",
    title: "Front Office Executive",
    company: "Nagpur Heritage Hospital",
    category: "Full-time",
    location: "Sadar, Nagpur",
    salaryRange: "₹18,000 - ₹22,000",
    description: "Manage patient check-ins, appointments and front desk coordination.",
    postedAgo: "2d ago",
    isFeatured: true,
    mobile: "9876543210",
    whatsapp: "919876543210",
  },
  {
    id: "2",
    title: "Graphic Designer",
    company: "Studio Rangoli",
    category: "Freelance",
    location: "Remote / Nagpur",
    salaryRange: "₹500 - ₹1,200 / project",
    description: "Design social creatives, posters and branding for local businesses.",
    postedAgo: "5h ago",
    isFeatured: true,
    mobile: "9123456780",
    whatsapp: "919123456780",
  },
  {
    id: "3",
    title: "Accounts Assistant",
    company: "Kohli & Sons Traders",
    category: "Part-time",
    location: "Itwari, Nagpur",
    salaryRange: "₹12,000 - ₹15,000",
    description: "Handle billing, GST entries and daily ledger reconciliation.",
    postedAgo: "1d ago",
    mobile: "9988776655",
    whatsapp: "919988776655",
  },
  {
    id: "4",
    title: "Summer Intern - Marketing",
    company: "Vidarbha Textiles",
    category: "Internship",
    location: "Dharampeth, Nagpur",
    salaryRange: "₹5,000 stipend",
    description: "Assist with campaign planning and on-ground promotions.",
    postedAgo: "3d ago",
    mobile: "9090909090",
    whatsapp: "919090909090",
  },
  {
    id: "5",
    title: "Franchise Opportunity",
    company: "Annapurna Sweets",
    category: "Business",
    location: "Multiple locations",
    salaryRange: "Investment ₹3L+",
    description: "Own a sweets & snacks outlet under an established local brand.",
    postedAgo: "6d ago",
    mobile: "9871234560",
    whatsapp: "919871234560",
  },
];

const toTelHref = (mobile: string) => `tel:${mobile}`;
const toWhatsAppHref = (whatsapp: string, jobTitle: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Namaste, I'm interested in the "${jobTitle}" opening I saw on the Kohali Samaj app.`
  )}`;

const CONTAINER =
  "mx-auto w-full px-5 sm:px-6 md:max-w-3xl md:px-8 lg:max-w-4xl lg:px-10 xl:max-w-5xl";

// snapping straight to the new number
function useAnimatedCount(value: number, duration = 400) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);

  useEffect(() => {
    const from = fromRef.current;
    const to = value;
    if (from === to) return;

    let startTime: number | null = null;
    let rafId: number;

    const tick = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration]);

  return display;
}

// tracks how many cards should be visible per "page" of the slider at the
function useResponsivePerView() {
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const mqLg = window.matchMedia("(min-width: 1024px)");
    const mqSm = window.matchMedia("(min-width: 640px)");

    const compute = () => {
      if (mqLg.matches) setPerView(3);
      else if (mqSm.matches) setPerView(2);
      else setPerView(1);
    };

    compute();
    mqLg.addEventListener("change", compute);
    mqSm.addEventListener("change", compute);
    return () => {
      mqLg.removeEventListener("change", compute);
      mqSm.removeEventListener("change", compute);
    };
  }, []);

  return perView;
}

function FeaturedCarousel({ jobs }: { jobs: Job[] }) {
  const perView = useResponsivePerView();
  const [index, setIndex] = useState(0);

  const maxIndex = Math.max(0, jobs.length - perView);

  // clamp the current slide whenever perView / job count changes (e.g. on resize)
  useEffect(() => {
    setIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const goTo = (next: number) => setIndex(Math.min(Math.max(next, 0), maxIndex));

  const slideWidthPct = 100 / perView;
  const hasMultiplePages = maxIndex > 0;

  return (
    <div>
      <div className={`flex items-center justify-between ${CONTAINER}`}>
        <SectionHeader eyebrow="Opportunities Await" title="Featured Opportunities" />

        {hasMultiplePages && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Previous featured jobs"
              className="grid h-8 w-8 place-items-center rounded-full bg-[var(--paper)] text-[var(--maroon-800)] shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/40 transition-all duration-150 hover:ring-[var(--gold-500)]/60 disabled:cursor-not-allowed disabled:opacity-30 md:h-9 md:w-9"
            >
              <FaChevronLeft className="text-xs" />
            </button>
            <button
              onClick={() => goTo(index + 1)}
              disabled={index === maxIndex}
              aria-label="Next featured jobs"
              className="grid h-8 w-8 place-items-center rounded-full bg-[var(--paper)] text-[var(--maroon-800)] shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/40 transition-all duration-150 hover:ring-[var(--gold-500)]/60 disabled:cursor-not-allowed disabled:opacity-30 md:h-9 md:w-9"
            >
              <FaChevronRight className="text-xs" />
            </button>
          </div>
        )}
      </div>

      <div className={`${CONTAINER}`}>
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * slideWidthPct}%)` }}
          >
            {jobs.map((job) => (
              <div
                key={job.id}
                className="shrink-0 px-1.5"
                style={{ width: `${slideWidthPct}%` }}
              >
                <div className="group relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--maroon-900)] to-[var(--maroon-700)] p-4 shadow-[var(--shadow-maroon)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(90,10,20,0.35)] md:p-5">
                  <div className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-[var(--gold-500)]/10 transition-transform duration-300 group-hover:scale-110" />
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[var(--gold-400)]">
                    <FaStar className="text-[var(--gold-400)]" />
                    Featured
                  </div>
                  <h3 className="mt-2  text-sm font-bold leading-snug text-[var(--gold-100)] md:text-base">
                    {job.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--gold-300)]/80 md:text-sm">
                    {job.company}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[var(--gold-200,var(--gold-300))] md:text-xs">
                      {job.salaryRange}
                    </span>
                    <span className="rounded-full bg-[var(--gold-500)]/15 px-2 py-0.5 text-[10px] text-[var(--gold-300)] ring-1 ring-[var(--gold-400)]/30">
                      {job.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {hasMultiplePages && (
          <div className="mt-3 flex justify-center gap-1.5">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={[
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index
                    ? "w-5 bg-[var(--maroon-800)]"
                    : "w-1.5 bg-[var(--gold-400)]/40 hover:bg-[var(--gold-400)]/70",
                ].join(" ")}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Employment() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const featuredJobs = useMemo(() => JOBS.filter((j) => j.isFeatured), []);

  const filteredJobs = useMemo(() => {
    return JOBS.filter((job) => {
      const matchesCategory = activeCategory === "All" || job.category === activeCategory;
      const matchesQuery =
        query.trim() === "" ||
        job.title.toLowerCase().includes(query.toLowerCase()) ||
        job.company.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const animatedResultCount = useAnimatedCount(filteredJobs.length);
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
      {/* ---------- Hero (full-bleed banner; inner content centers on tablet) ---------- */}
      <div className="px-4 mx-auto">
        <div className="relative rounded-[28px] bg-[linear-gradient(150deg,var(--maroon-950)_0%,var(--maroon-800)_100%)] p-5 shadow-[0_12px_28px_-14px_rgba(107,15,26,0.55)] md:p-6 text-center">
        {/* decorative rings */}
        <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px),repeating-linear-gradient(-60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px)]" />
          <div className="relative mx-auto lg:max-w-4xl xl:max-w-5xl">
          <div>
            <div className="relative mx-auto  flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(155deg,var(--gold-300),var(--gold-600))] shadow-[0_6px_16px_rgba(0,0,0,0.3)] md:h-16 md:w-16 lg:h-[72px] lg:w-[72px]">
              <FaBriefcase className="h-6 w-6 text-[var(--maroon-950)] md:h-7 md:w-7" strokeWidth={1.8} />
            </div>
            
            <h1 className="mt-3 text-xl font-extrabold leading-tight text-white md:max-w-[260px] md:text-4xl">
              Work & Opportunity
            </h1>
            <p className="mt-2 text-sm text-[var(--gold-100)]">
              Empowering members with job opportunities, career guidance, and professional connections.
            </p>
            <br />
            <br />
          </div>
        </div>
      </div>
      </div>

      {/* ---------- Floating search card (overlaps hero) ---------- */}
      <div className={`relative -mt-9 ${CONTAINER}`}>
        <div className="flex items-center gap-3 rounded-2xl bg-[var(--paper)] px-4 py-3 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/40 transition-shadow duration-200 focus-within:ring-2 focus-within:ring-[var(--gold-500)]/60 md:px-5 md:py-3.5">
          <FaSearch className="text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search job title or company..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--text-muted)] outline-none md:text-base"
          />
        </div>

        {/* ---------- Category chips ---------- */}
        <div className="mt-4 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-hide sm:-mx-6 sm:px-6 md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={[
                  "shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 md:px-5 md:py-2 md:text-sm",
                  active
                    ? "bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]"
                    : "bg-[var(--paper)] text-[var(--text-muted)] ring-1 ring-[var(--gold-300)]/40 hover:ring-[var(--gold-500)]/60 hover:text-[var(--maroon-800)]",
                ].join(" ")}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------- Featured jobs slider ---------- */}
      {featuredJobs.length > 0 && (
        <div className="mt-6">
          <FeaturedCarousel jobs={featuredJobs} />
        </div>
      )}

      {/* ---------- All listings ---------- */}
      <div className={`mt-3 ${CONTAINER}`}>
        <div className="flex items-center justify-between">
          <SectionHeader eyebrow="Explore Careers" title="All Openings" />
          
          <span className="text-xs text-[var(--text-muted)] md:text-sm">
            {animatedResultCount} result{animatedResultCount !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {filteredJobs.map((job) => {
            const isSaved = savedIds.has(job.id);
            return (
              <div
                key={job.id}
                className="group relative flex overflow-hidden rounded-2xl bg-[var(--paper)] shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(90,10,20,0.18)] hover:ring-[var(--gold-400)]/50 active:scale-[0.99]"
              >
                {/* accent bar */}
                <div className="w-1.5 shrink-0 bg-gradient-to-b from-[var(--gold-500)] to-[var(--maroon-800)]" />

                <div className="flex flex-1 flex-col p-4 md:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] ring-1 ring-[var(--maroon-700)]/20 transition-transform duration-300 group-hover:scale-105 md:h-12 md:w-12">
                        <FaBuilding className="text-[var(--maroon-800)]" />
                      </div>
                      <div>
                        <h3 className=" text-sm font-bold leading-snug text-[var(--maroon-900)] md:text-base">
                          {job.title}
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] md:text-sm">{job.company}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleSaved(job.id)}
                      aria-label="Save job"
                      className="mt-1 shrink-0 text-[var(--gold-600)] transition-transform duration-150 hover:scale-125 active:scale-90"
                    >
                      {isSaved ? <FaBookmark /> : <FaRegBookmark />}
                    </button>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)] line-clamp-2 md:text-sm">
                    {job.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] text-[var(--text-muted)] md:text-xs">
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt className="text-[var(--maroon-700)]" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaClock className="text-[var(--maroon-700)]" />
                      {job.postedAgo}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-[var(--maroon-800)]">
                      <FaMoneyBillWave className="text-[var(--gold-600)]" />
                      {job.salaryRange}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--gold-100)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[var(--gold-700)] ring-1 ring-[var(--gold-400)]/40">
                      {job.category}
                    </span>

                    <div className="flex gap-2">
                      <a
                        href={toTelHref(job.mobile)}
                        className="grid h-8 w-8 place-items-center rounded-full bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-90 md:h-9 md:w-9"
                        aria-label="Call"
                      >
                        <FaPhoneAlt className="text-xs" />
                      </a>
                      <a
                        href={toWhatsAppHref(job.whatsapp, job.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-8 items-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 active:scale-90 md:h-9 md:px-4 md:text-sm"
                      >
                        <FaWhatsapp />
                        Apply
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredJobs.length === 0 && (
          <div className="mt-10 flex flex-col items-center rounded-2xl bg-[var(--paper)] py-10 text-center ring-1 ring-[var(--gold-300)]/30">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--maroon-900)]/10">
              <FaBriefcase className="text-xl text-[var(--maroon-800)]" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[var(--maroon-900)]">
              No openings found
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try a different keyword or category
            </p>
          </div>
        )}
      </div>

      {/* ---------- Post-a-job CTA banner ---------- */}
      {/* <div className={`mt-8 ${CONTAINER}`}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--gold-500)] to-[var(--gold-600)] p-5 shadow-[var(--shadow-gold)] md:p-7">
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-24 w-24 rounded-full bg-[var(--maroon-900)]/10" />
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--maroon-950)]/70">
            Hiring from our community?
          </p>
          <h3 className="mt-1  text-lg font-bold text-[var(--maroon-950)] md:text-xl">
            Post a job for free
          </h3>
          <button className="mt-3 flex items-center gap-2 rounded-full bg-[var(--maroon-900)] px-4 py-2 text-xs font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 md:px-5 md:py-2.5 md:text-sm">
            <FaPlus className="text-[10px]" />
            Post an Opening
          </button>
        </div>
      </div> */}

      {/* ---------- Sticky mobile CTA ---------- */}
      {/* <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-5 sm:hidden">
        <button className="flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[var(--maroon-900)] py-3 text-sm font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)] ring-1 ring-[var(--gold-500)]/40 transition-transform duration-150 active:scale-95">
          <FaPlus className="text-xs" />
          Post an Opening
        </button>
      </div> */}
    </div>
  );
}