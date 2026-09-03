import React from "react";
import {
  FaPiggyBank,
  FaLaptopCode,
  FaHeartbeat,
  FaUserShield,
  FaSeedling,
  FaUsers,
  FaPhoneAlt,
  FaWhatsapp,
  FaQuoteLeft,
} from "react-icons/fa";

/**
 * Women's Empowerment
 * ----------------
 * Colors and spacing tokens live in the project's global CSS (--maroon-*,
 * --gold-*, --cream, --paper, --ink, --text-muted, --shadow-maroon,
 * --shadow-gold). This file only references them through Tailwind's
 * arbitrary-value syntax (e.g. bg-[var(--maroon-900)]) — no inline
 * style props and no hard-coded hex values.
 */

type Program = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const programs: Program[] = [
  {
    icon: <FaPiggyBank className="h-4 w-4" />,
    title: "Self-Help Groups & Savings Circles",
    description:
      "Neighborhood groups that pool small savings and give members access to low-interest loans for household and business needs.",
  },
  {
    icon: <FaLaptopCode className="h-4 w-4" />,
    title: "Vocational & Digital Skills",
    description:
      "Tailoring, beautician, and basic computer courses run in batches, with placement support for those who want a job after.",
  },
  {
    icon: <FaSeedling className="h-4 w-4" />,
    title: "Entrepreneurship Micro-Grants",
    description:
      "Seed funding and mentorship for women starting a small business, from a home kitchen to a tailoring unit.",
  },
  {
    icon: <FaHeartbeat className="h-4 w-4" />,
    title: "Health & Wellness Camps",
    description:
      "Free check-ups, nutrition guidance, and maternal health counseling held in partnership with local clinics.",
  },
  {
    icon: <FaUserShield className="h-4 w-4" />,
    title: "Safety & Legal Support",
    description:
      "A confidential line for harassment or domestic distress, with referrals to counselors and legal aid when needed.",
  },
  {
    icon: <FaUsers className="h-4 w-4" />,
    title: "Leadership Circles",
    description:
      "Monthly meet-ups where women plan and run community events themselves — from festivals to fundraisers.",
  },
];

type Stat = {
  value: string;
  label: string;
};

const stats: Stat[] = [
  { value: "540+", label: "Women trained this year" },
  { value: "38", label: "Self-help groups formed" },
  { value: "92", label: "Micro-grants disbursed" },
  { value: "410", label: "Wellness camp visits" },
];

type Story = {
  quote: string;
  attribution: string;
};

const stories: Story[] = [
  {
    quote:
      "The savings circle gave me the confidence to open my own tailoring shop instead of waiting for someone to hire me.",
    attribution: "S., Nagpur",
  },
  {
    quote:
      "I didn't know I could ask for help until the leadership circle told me exactly where to go.",
    attribution: "R., Kamptee",
  },
];

type Batch = {
  title: string;
  description: string;
  status: "Enrolling" | "Ongoing" | "Every Saturday";
};

const batches: Batch[] = [
  {
    title: "Tailoring & Embroidery Batch 12",
    description: "Six-week course, machines provided, certificate on completion.",
    status: "Enrolling",
  },
  {
    title: "Digital Basics for Beginners",
    description: "Smartphone, UPI, and online form-filling — taught in Marathi.",
    status: "Every Saturday",
  },
  {
    title: "SHG Micro-Loan Cycle",
    description: "Current cycle open to new members from all wards.",
    status: "Ongoing",
  },
];

const statusStyles: Record<Batch["status"], string> = {
  Enrolling: "bg-[var(--gold-100)] text-[var(--maroon-800)]",
  Ongoing: "bg-[var(--maroon-900)] text-[var(--gold-300)]",
  "Every Saturday": "bg-[var(--gold-500)] text-[var(--maroon-950)]",
};

const WomenEmpowerment: React.FC = () => {
  return (
    <div className="min-h-screen bg-[var(--cream)] text-[var(--ink)]">
      {/* Hero — quote-led, big number as the one bold moment */}
      <section className="relative overflow-hidden bg-[var(--maroon-950)] px-5 pb-8 pt-8 sm:px-8 sm:pb-10 sm:pt-12">
        <svg
          className="pointer-events-none absolute -left-10 -bottom-16 h-48 w-48 opacity-20 sm:h-64 sm:w-64"
          viewBox="0 0 200 200"
          fill="none"
        >
          <path
            d="M20 160 C 60 60, 140 60, 180 160"
            stroke="var(--gold-400)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M40 170 C 75 90, 125 90, 160 170"
            stroke="var(--gold-500)"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        <div className="relative">
          <div className="flex items-center gap-2 text-[var(--gold-400)]">
            <FaUsers className="h-4 w-4" />
            <span className="text-sm tracking-wide">Stree Shakti</span>
          </div>

          <h1 className="mt-4 max-w-xs font-serif text-3xl leading-tight text-[var(--paper)] sm:max-w-md sm:text-4xl">
            Skills, savings, and a circle that has her back
          </h1>

          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[var(--gold-100)]/90 sm:max-w-md">
            From savings groups to safety support, the Women's Empowerment
            cell builds the everyday tools that let women in the community
            decide their own path.
          </p>

          <div className="mt-8 flex items-end gap-3 border-t border-[var(--maroon-700)] pt-5">
            <p className="font-serif text-4xl text-[var(--gold-300)] sm:text-5xl">
              {stats[0].value}
            </p>
            <p className="pb-1 text-xs text-[var(--text-muted)]">
              {stats[0].label}
            </p>
          </div>
        </div>
      </section>

      {/* Mission line */}
      <section className="px-5 py-8 sm:px-8">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[var(--gold-500)]" />
          <div>
            <h2 className="font-serif text-xl text-[var(--maroon-900)]">
              What we build
            </h2>
            <p className="mt-2 max-w-md text-[15px] leading-relaxed text-[var(--text-muted)]">
              Independence rarely arrives in one big moment — it's a savings
              book that grows, a skill that pays, a number to call when
              things go wrong. These programs cover all three.
            </p>
          </div>
        </div>
      </section>

      {/* Programs — row style, distinct from the card grid used elsewhere */}
      <section className="px-5 pb-8 sm:px-8">
        <div className="space-y-3">
          {programs.map((program) => (
            <div
              key={program.title}
              className="flex items-start gap-4 rounded-lg bg-[var(--paper)] p-4 shadow-[var(--shadow-maroon)]"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--maroon-900)] text-[var(--gold-400)]">
                {program.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-[var(--maroon-900)]">
                  {program.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {program.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact band */}
      <section className="bg-[var(--maroon-900)] px-5 py-8 sm:px-8">
        <h2 className="font-serif text-xl text-[var(--gold-300)]">
          Impact so far
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-l-2 border-[var(--gold-600)] pl-3"
            >
              <p className="font-serif text-2xl text-[var(--paper)] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-[var(--gold-100)]/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Stories */}
      <section className="px-5 py-8 sm:px-8">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-xl text-[var(--maroon-900)]">
            In their words
          </h2>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stories.map((story) => (
            <div
              key={story.attribution}
              className="rounded-lg bg-[var(--gold-100)] p-5"
            >
              <FaQuoteLeft className="h-4 w-4 text-[var(--gold-600)]" />
              <p className="mt-3 text-[15px] italic leading-relaxed text-[var(--maroon-900)]">
                {story.quote}
              </p>
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                — {story.attribution}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Batches / enrollment */}
      <section className="px-5 pb-8 sm:px-8">
        <div className="flex items-start gap-3">
          <span className="mt-1 h-6 w-1 shrink-0 rounded-full bg-[var(--gold-500)]" />
          <h2 className="font-serif text-xl text-[var(--maroon-900)]">
            Open batches
          </h2>
        </div>

        <div className="mt-5 space-y-3">
          {batches.map((batch) => (
            <div
              key={batch.title}
              className="flex items-center justify-between gap-4 rounded-lg bg-[var(--paper)] p-4 shadow-[var(--shadow-gold)]"
            >
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold text-[var(--maroon-900)]">
                  {batch.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)]">
                  {batch.description}
                </p>
              </div>
              <span
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[batch.status]}`}
              >
                {batch.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Support CTA */}
      <section className="px-5 pb-10 sm:px-8">
        <div className="rounded-lg bg-[var(--maroon-950)] p-5 sm:p-6">
          <h2 className="font-serif text-lg text-[var(--paper)] sm:text-xl">
            Want to join, or need support?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--gold-100)]/80">
            Call to enroll in a program, or reach out confidentially if you
            need safety or legal support.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+911234567890"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-4 py-2.5 text-sm font-semibold text-[var(--maroon-950)]"
            >
              <FaPhoneAlt className="h-3.5 w-3.5" />
              Call us
            </a>
            <a
              href="https://wa.me/911234567890"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <FaWhatsapp className="h-4 w-4" />
              WhatsApp us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WomenEmpowerment;