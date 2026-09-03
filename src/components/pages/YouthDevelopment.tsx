import React, { useState } from "react";
import {
  FaFire,
  FaHandsHelping,
  FaChevronRight,
  FaMapMarkerAlt,
  FaClock,
  FaMedal,
  FaBullhorn,
  FaStar,
} from "react-icons/fa";

type ProgramCategory = "Leadership" | "Sports" | "Cultural" | "Skill Development";

interface Program {
  id: string;
  category: ProgramCategory;
  title: string;
  description: string;
  seats: string;
}

interface YouthEvent {
  id: string;
  day: string;
  month: string;
  title: string;
  time: string;
  location: string;
}

interface Volunteer {
  id: string;
  rank: number;
  name: string;
  hours: number;
  maxHours: number;
}

const categories: ProgramCategory[] = ["Leadership", "Sports", "Cultural", "Skill Development"];

const programs: Program[] = [
  {
    id: "p1",
    category: "Leadership",
    title: "Yuva Netritva Camp",
    description: "3-day residential camp on public speaking, decision-making and team building.",
    seats: "12 seats left",
  },
  {
    id: "p2",
    category: "Skill Development",
    title: "Digital Marketing Bootcamp",
    description: "Weekend workshop covering social media, basic design and freelancing.",
    seats: "8 seats left",
  },
  {
    id: "p3",
    category: "Sports",
    title: "Inter-Samaj Kho-Kho League",
    description: "Team registrations open for the annual youth sports meet.",
    seats: "6 teams left",
  },
  {
    id: "p4",
    category: "Cultural",
    title: "Lokgeet & Folk Dance Circle",
    description: "Weekly practice sessions ahead of the community's Diwali function.",
    seats: "Open enrolment",
  },
  {
    id: "p5",
    category: "Skill Development",
    title: "Resume & Interview Clinic",
    description: "One-on-one sessions with working professionals from the samaj.",
    seats: "Slots on request",
  },
];

const events: YouthEvent[] = [
  { id: "e1", day: "12", month: "SEP", title: "Youth Orientation Meet", time: "5:00 PM", location: "Samaj Bhavan, Dharampeth" },
  { id: "e2", day: "20", month: "SEP", title: "Kho-Kho League Trials", time: "7:00 AM", location: "Ambazari Ground" },
  { id: "e3", day: "04", month: "OCT", title: "Digital Marketing Bootcamp", time: "10:00 AM", location: "Community Hall, Sadar" },
  { id: "e4", day: "18", month: "OCT", title: "Netritva Camp Departure", time: "6:30 AM", location: "Samaj Bhavan, Dharampeth" },
];

const volunteers: Volunteer[] = [
  { id: "v1", rank: 1, name: "Tejas Kohli", hours: 42, maxHours: 50 },
  { id: "v2", rank: 2, name: "Snehal Bansode", hours: 37, maxHours: 50 },
  { id: "v3", rank: 3, name: "Aniket Ramteke", hours: 31, maxHours: 50 },
  { id: "v4", rank: 4, name: "Pooja Kohli", hours: 26, maxHours: 50 },
];

const YouthDevelopment: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>("Leadership");
  const visiblePrograms = programs.filter((p) => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-[var(--cream)] pb-24">
      {/* Hero — big number treatment */}
      <section className="bg-[var(--maroon-950)] px-6 pb-8 pt-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--gold-500)]/15 px-3 py-1 text-xs font-medium text-[var(--gold-300)]">
          <FaFire className="h-3.5 w-3.5" />
          Yuva Shakti
        </span>

        <div className="mt-4 flex items-end gap-3">
          <span className="font-serif text-6xl font-bold leading-none text-[var(--gold-400)]">500+</span>
          <span className="pb-1 text-sm leading-tight text-[var(--gold-100)]/80">
            youth engaged across leadership, sports, culture &amp; skills
          </span>
        </div>

        <p className="mt-4 max-w-[32ch] text-sm text-[var(--gold-100)]/70">
          Programs, events and mentors built for the next generation of the samaj.
        </p>
      </section>

      {/* Category chip filter + list */}
      <section className="mt-6">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Programs</h2>
        </div>

        <div className="mt-3 flex gap-2 overflow-x-auto px-4 pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-[var(--maroon-800)] text-[var(--gold-300)]"
                  : "bg-[var(--paper)] text-[var(--text-muted)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2 px-4">
          {visiblePrograms.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--paper)] p-4 shadow-sm">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-[var(--ink)]">{p.title}</h3>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">{p.description}</p>
                <span className="mt-2 inline-block rounded-full bg-[var(--gold-100)] px-2 py-0.5 text-[10px] font-medium text-[var(--gold-700)]">
                  {p.seats}
                </span>
              </div>
              <FaChevronRight className="h-4 w-4 shrink-0 text-[var(--maroon-700)]" />
            </div>
          ))}
        </div>
      </section>

      {/* Upcoming events — vertical timeline */}
      <section className="mt-8">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Upcoming Events</h2>
        </div>

        <div className="relative mt-4 px-4">
          <div className="absolute bottom-4 left-[38px] top-1 w-px bg-[var(--gold-300)]/60" />
          <div className="flex flex-col gap-5">
            {events.map((ev) => (
              <div key={ev.id} className="relative flex gap-4">
                <div className="z-10 flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-[var(--maroon-900)] text-[var(--gold-300)]">
                  <span className="font-serif text-lg font-bold leading-none">{ev.day}</span>
                  <span className="text-[10px] tracking-wide">{ev.month}</span>
                </div>
                <div className="flex-1 rounded-2xl bg-[var(--paper)] p-3 shadow-sm">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">{ev.title}</h3>
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                    <FaClock className="h-3 w-3 text-[var(--maroon-700)]" />
                    {ev.time}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
                    <FaMapMarkerAlt className="h-3 w-3 text-[var(--maroon-700)]" />
                    {ev.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer leaderboard */}
      <section className="mt-8">
        <div className="flex items-center gap-2 px-4">
          <span className="h-6 w-1.5 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-lg font-bold text-[var(--maroon-900)]">Volunteer Leaderboard</h2>
        </div>
        <p className="px-4 text-xs text-[var(--text-muted)]">This quarter's most active volunteers</p>

        <div className="mt-3 flex flex-col gap-2 px-4">
          {volunteers.map((v) => (
            <div key={v.id} className="flex items-center gap-3 rounded-2xl bg-[var(--paper)] p-3 shadow-sm">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-sm font-bold ${
                  v.rank === 1
                    ? "bg-[var(--gold-500)] text-[var(--maroon-950)]"
                    : "bg-[var(--maroon-900)]/5 text-[var(--maroon-800)]"
                }`}
              >
                {v.rank}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium text-[var(--ink)]">{v.name}</p>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-[var(--maroon-800)]">
                    <FaMedal className="h-3 w-3 text-[var(--gold-600)]" />
                    {v.hours}h
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--maroon-900)]/10">
                  <div
                    className="h-full rounded-full bg-[var(--gold-500)]"
                    style={{ width: `${(v.hours / v.maxHours) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join CTA */}
      <section className="mt-8 px-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-[var(--maroon-900)] p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--gold-500)]/15 text-[var(--gold-400)]">
              <FaHandsHelping className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--gold-300)]">Join the Youth Wing</p>
              <p className="text-[11px] text-[var(--gold-100)]/70">Volunteer, mentor or just show up.</p>
            </div>
          </div>
          <button className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--gold-500)] px-3 py-2 text-xs font-semibold text-[var(--maroon-950)] transition-transform active:scale-95">
            <FaBullhorn className="h-3 w-3" />
            Join
          </button>
        </div>
      </section>

      {/* Spotlight strip */}
      <section className="mt-6 px-4">
        <div className="flex items-center gap-2 rounded-xl bg-[var(--gold-100)] p-3">
          <FaStar className="h-4 w-4 shrink-0 text-[var(--gold-600)]" />
          <p className="text-xs text-[var(--maroon-900)]">
            <span className="font-semibold">Tejas Kohli</span> completed 42 volunteer hours this quarter — the most in the samaj.
          </p>
        </div>
      </section>
    </div>
  );
};

export default YouthDevelopment;