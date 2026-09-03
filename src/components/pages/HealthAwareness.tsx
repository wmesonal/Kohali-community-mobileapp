import { useMemo, useState } from "react";
import {
  FaHeartbeat,
  FaAmbulance,
  FaTint,
  FaUserMd,
  FaPhoneAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaChevronRight,
  FaMapMarkerAlt,
  FaBookMedical,
  FaLungs,
  FaAppleAlt,
  FaBrain,
} from "react-icons/fa";

/**
 * HealthAwareness.tsx
 * -----------------------------------------------------------------------
 * Health Awareness page for the Kohali Samaj community app.
 * NOTE: No inline styles / hardcoded hex colors are used here.
 * All colors reference the CSS custom properties already defined in your
 * global stylesheet (--maroon-*, --gold-*, --cream, --paper, --ink,
 * --text-muted, --shadow-maroon, --shadow-gold) via Tailwind's arbitrary
 * value syntax, e.g. bg-[var(--maroon-900)].
 *
 * If your tailwind.config.ts already maps these tokens to named colors
 * (e.g. colors.maroon[900]), you can find/replace
 * `[var(--maroon-900)]` -> `maroon-900` etc. throughout this file.
 * -----------------------------------------------------------------------
 */

type BloodGroup = "A+" | "A-" | "B+" | "B-" | "O+" | "O-" | "AB+" | "AB-";

interface HealthCamp {
  id: string;
  title: string;
  organizer: string;
  date: string;
  day: string;
  month: string;
  location: string;
  type: "Free Checkup" | "Blood Donation" | "Vaccination" | "Eye Camp";
}

interface HealthTip {
  id: string;
  title: string;
  summary: string;
  icon: "heart" | "lungs" | "food" | "mind";
}

interface Donor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  area: string;
  lastDonated: string;
  mobile: string;
  whatsapp: string;
}

const CAMPS: HealthCamp[] = [
  {
    id: "1",
    title: "Free General Health Checkup",
    organizer: "Kohli Samaj Medical Wing",
    date: "14",
    day: "Sun",
    month: "SEP",
    location: "Samaj Bhavan, Sadar",
    type: "Free Checkup",
  },
  {
    id: "2",
    title: "Blood Donation Drive",
    organizer: "Yuva Kohli Mandal",
    date: "21",
    day: "Sun",
    month: "SEP",
    location: "Community Hall, Itwari",
    type: "Blood Donation",
  },
  {
    id: "3",
    title: "Eye Checkup & Free Spectacles",
    organizer: "Netra Jyoti Trust",
    date: "05",
    day: "Sat",
    month: "OCT",
    location: "Dharampeth Center",
    type: "Eye Camp",
  },
];

const TIPS: HealthTip[] = [
  {
    id: "1",
    title: "Heart Health",
    summary: "30 minutes of daily walking can lower heart disease risk significantly.",
    icon: "heart",
  },
  {
    id: "2",
    title: "Breathing Right",
    summary: "Practice pranayama for 10 minutes daily to improve lung capacity.",
    icon: "lungs",
  },
  {
    id: "3",
    title: "Eat Seasonal",
    summary: "Include seasonal fruits & vegetables to boost immunity naturally.",
    icon: "food",
  },
  {
    id: "4",
    title: "Mind Matters",
    summary: "Take short mindful breaks through the day to reduce stress levels.",
    icon: "mind",
  },
];

const DONORS: Donor[] = [
  {
    id: "1",
    name: "Rajesh Kohli",
    bloodGroup: "O+",
    area: "Sadar, Nagpur",
    lastDonated: "3 months ago",
    mobile: "9876543210",
    whatsapp: "919876543210",
  },
  {
    id: "2",
    name: "Priya Kohli",
    bloodGroup: "A-",
    area: "Itwari, Nagpur",
    lastDonated: "6 months ago",
    mobile: "9123456780",
    whatsapp: "919123456780",
  },
  {
    id: "3",
    name: "Suresh Kohli",
    bloodGroup: "B+",
    area: "Dharampeth, Nagpur",
    lastDonated: "1 month ago",
    mobile: "9988776655",
    whatsapp: "919988776655",
  },
  {
    id: "4",
    name: "Anita Kohli",
    bloodGroup: "AB+",
    area: "Sitabuldi, Nagpur",
    lastDonated: "4 months ago",
    mobile: "9090909090",
    whatsapp: "919090909090",
  },
];

const BLOOD_GROUPS: Array<BloodGroup | "All"> = [
  "All",
  "A+",
  "A-",
  "B+",
  "B-",
  "O+",
  "O-",
  "AB+",
  "AB-",
];

const tipIcon = (icon: HealthTip["icon"]) => {
  switch (icon) {
    case "heart":
      return <FaHeartbeat />;
    case "lungs":
      return <FaLungs />;
    case "food":
      return <FaAppleAlt />;
    case "mind":
      return <FaBrain />;
  }
};

const campBadgeClasses = (type: HealthCamp["type"]) => {
  switch (type) {
    case "Blood Donation":
      return "bg-rose-50 text-rose-700 ring-rose-200";
    case "Vaccination":
      return "bg-emerald-50 text-emerald-700 ring-emerald-200";
    case "Eye Camp":
      return "bg-sky-50 text-sky-700 ring-sky-200";
    default:
      return "bg-[var(--gold-100)] text-[var(--gold-700)] ring-[var(--gold-400)]/40";
  }
};

const toTelHref = (mobile: string) => `tel:${mobile}`;
const toWhatsAppHref = (whatsapp: string, name: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Namaste ${name}, I found your name on the Kohali Samaj blood donor list and would like to connect regarding a donation need.`
  )}`;

export default function HealthAwareness() {
  const [activeGroup, setActiveGroup] = useState<(typeof BLOOD_GROUPS)[number]>("All");

  const filteredDonors = useMemo(() => {
    if (activeGroup === "All") return DONORS;
    return DONORS.filter((d) => d.bloodGroup === activeGroup);
  }, [activeGroup]);

  return (
    <div className="min-h-screen bg-[var(--cream)] pb-28">
      {/* ---------- Hero ---------- */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[var(--maroon-950)] via-[var(--maroon-900)] to-[var(--maroon-800)] px-5 pt-8 pb-16 rounded-b-[2.5rem] shadow-[var(--shadow-maroon)]">
        <div className="pointer-events-none absolute -top-8 -right-8 h-36 w-36 rounded-full border border-[var(--gold-500)]/20" />
        <div className="pointer-events-none absolute top-20 -left-12 h-28 w-28 rounded-full border border-[var(--gold-400)]/10" />
        <div className="pointer-events-none absolute bottom-4 right-10 h-1.5 w-1.5 rounded-full bg-[var(--gold-400)]" />

        <div className="relative flex items-center justify-between">
          <div>
            <span className="inline-block h-1 w-8 rounded-full bg-[var(--gold-500)] mb-2" />
            <h1 className="font-serif text-2xl font-bold text-[var(--gold-100)]">
              Health Awareness
            </h1>
            <p className="mt-1 text-sm text-[var(--gold-300)]/80">
              Camps, tips &amp; donors for our community
            </p>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gold-500)]/15 ring-1 ring-[var(--gold-400)]/40">
            <FaHeartbeat className="text-[var(--gold-400)] text-lg" />
          </div>
        </div>

        {/* Emergency strip */}
        <div className="relative mt-6 flex items-center justify-between rounded-2xl bg-[var(--maroon-950)]/60 px-4 py-3 ring-1 ring-[var(--gold-500)]/20 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <FaAmbulance className="text-[var(--gold-400)]" />
            <span className="text-xs font-semibold text-[var(--gold-100)]">
              Medical Emergency Helpline
            </span>
          </div>
          <a
            href="tel:108"
            className="rounded-full bg-[var(--gold-500)] px-3 py-1 text-[11px] font-bold text-[var(--maroon-950)]"
          >
            Call 108
          </a>
        </div>
      </div>

      {/* ---------- Upcoming health camps ---------- */}
      <div className="relative -mt-8 px-5">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-base font-bold text-[var(--maroon-900)]">
            Upcoming Camps
          </h2>
        </div>

        <div className="mt-3 flex flex-col gap-3">
          {CAMPS.map((camp) => (
            <div
              key={camp.id}
              className="flex items-center gap-4 rounded-2xl bg-[var(--paper)] p-3.5 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30"
            >
              <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--maroon-900)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--gold-400)]">
                  {camp.month}
                </span>
                <span className="text-lg font-bold leading-none">{camp.date}</span>
                <span className="text-[9px] text-[var(--gold-300)]/80">{camp.day}</span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-serif text-sm font-bold text-[var(--maroon-900)]">
                  {camp.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">{camp.organizer}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ring-1 ${campBadgeClasses(
                      camp.type
                    )}`}
                  >
                    {camp.type}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-[var(--text-muted)]">
                    <FaMapMarkerAlt className="text-[var(--maroon-700)]" />
                    {camp.location}
                  </span>
                </div>
              </div>

              <FaChevronRight className="shrink-0 text-[var(--gold-600)]" />
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Health tips carousel ---------- */}
      <div className="mt-8">
        <div className="flex items-center gap-2 px-5">
          <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-base font-bold text-[var(--maroon-900)]">
            Daily Wellness Tips
          </h2>
        </div>

        <div className="mt-3 flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-hide sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {TIPS.map((tip) => (
            <div
              key={tip.id}
              className="relative w-52 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--maroon-900)] to-[var(--maroon-700)] p-4 shadow-[var(--shadow-maroon)] sm:w-auto"
            >
              <div className="absolute -right-5 -bottom-5 h-16 w-16 rounded-full bg-[var(--gold-500)]/10" />
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--gold-500)]/15 text-[var(--gold-400)] ring-1 ring-[var(--gold-400)]/30">
                {tipIcon(tip.icon)}
              </div>
              <h3 className="mt-3 font-serif text-sm font-bold text-[var(--gold-100)]">
                {tip.title}
              </h3>
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--gold-300)]/80">
                {tip.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ---------- Blood donor directory ---------- */}
      <div className="mt-8 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
            <h2 className="font-serif text-base font-bold text-[var(--maroon-900)]">
              Blood Donor Directory
            </h2>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            {filteredDonors.length} donor{filteredDonors.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Blood group filter chips */}
        <div className="mt-3 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-hide">
          {BLOOD_GROUPS.map((group) => {
            const active = group === activeGroup;
            return (
              <button
                key={group}
                onClick={() => setActiveGroup(group)}
                className={[
                  "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]"
                    : "bg-[var(--paper)] text-[var(--text-muted)] ring-1 ring-[var(--gold-300)]/40",
                ].join(" ")}
              >
                {group !== "All" && <FaTint className="text-[10px]" />}
                {group}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDonors.map((donor) => (
            <div
              key={donor.id}
              className="flex items-center gap-3 rounded-2xl bg-[var(--paper)] p-3.5 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[var(--gold-500)] to-[var(--gold-600)] font-serif text-sm font-bold text-[var(--maroon-950)]">
                {donor.bloodGroup}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-bold text-[var(--maroon-900)]">
                  {donor.name}
                </h3>
                <p className="truncate text-[11px] text-[var(--text-muted)]">{donor.area}</p>
                <p className="text-[10px] text-[var(--text-muted)]/70">
                  Last donated: {donor.lastDonated}
                </p>
              </div>

              <div className="flex shrink-0 gap-2">
                <a
                  href={toTelHref(donor.mobile)}
                  className="grid h-8 w-8 place-items-center rounded-full bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]"
                  aria-label="Call"
                >
                  <FaPhoneAlt className="text-xs" />
                </a>
                <a
                  href={toWhatsAppHref(donor.whatsapp, donor.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-8 w-8 place-items-center rounded-full bg-emerald-600 text-white shadow-sm"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp className="text-xs" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredDonors.length === 0 && (
          <div className="mt-6 flex flex-col items-center rounded-2xl bg-[var(--paper)] py-8 text-center ring-1 ring-[var(--gold-300)]/30">
            <FaTint className="text-xl text-[var(--maroon-800)]" />
            <p className="mt-2 text-sm font-semibold text-[var(--maroon-900)]">
              No donors found for this group
            </p>
          </div>
        )}
      </div>

      {/* ---------- Become a donor CTA ---------- */}
      <div className="mt-8 px-5">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--gold-500)] to-[var(--gold-600)] p-5 shadow-[var(--shadow-gold)]">
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-24 w-24 rounded-full bg-[var(--maroon-900)]/10" />
          <div className="flex items-center gap-2 text-[var(--maroon-950)]/70">
            <FaShieldAlt className="text-xs" />
            <p className="text-xs font-bold uppercase tracking-wide">Save a life</p>
          </div>
          <h3 className="mt-1 font-serif text-lg font-bold text-[var(--maroon-950)]">
            Register as a Blood Donor
          </h3>
          <button className="mt-3 flex items-center gap-2 rounded-full bg-[var(--maroon-900)] px-4 py-2 text-xs font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)]">
            <FaUserMd className="text-[10px]" />
            Join Donor List
          </button>
        </div>
      </div>

      {/* ---------- Awareness articles link ---------- */}
      <div className="mt-6 px-5">
        <button className="flex w-full items-center justify-between rounded-2xl bg-[var(--paper)] p-4 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--maroon-900)]/10">
              <FaBookMedical className="text-[var(--maroon-800)]" />
            </div>
            <div className="text-left">
              <p className="text-sm font-bold text-[var(--maroon-900)]">Health Articles</p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Read more on preventive care
              </p>
            </div>
          </div>
          <FaChevronRight className="text-[var(--gold-600)]" />
        </button>
      </div>

      {/* ---------- Sticky mobile SOS button ---------- */}
      <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-5 sm:hidden">
        <a
          href="tel:108"
          className="flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[var(--maroon-900)] py-3 text-sm font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)] ring-1 ring-[var(--gold-500)]/40"
        >
          <FaAmbulance className="text-xs" />
          Emergency: Call 108
        </a>
      </div>
    </div>
  );
}