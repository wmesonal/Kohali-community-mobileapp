import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../SectionHeader";

import {
  ChevronLeft,
  History as HistoryIcon,
  Flag,
  Users,
  GraduationCap,
  HeartHandshake,
  Building2,
  Smartphone,
  Sparkles,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

/* =========================================================
   Types
========================================================= */

interface Milestone {
  year: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

interface TimelineItemProps {
  milestone: Milestone;
  index: number;
}

/* =========================================================
   Timeline Data
========================================================= */

const milestones: Milestone[] = [
  {
    year: "१९७५",
    icon: Flag,
    title: "स्थापना",
    description:
      "नागपुरातील काही समाजबांधवांनी एकत्र येऊन कोहळी समाज विकास मंडळाची मुहूर्तमेढ रोवली — विखुरलेल्या कुटुंबांना एका व्यासपीठावर आणण्याचा संकल्प.",
  },
  {
    year: "१९८२",
    icon: Users,
    title: "पहिले समाज संमेलन",
    description:
      "शहर व परिसरातील शेकडो कुटुंबे प्रथमच एका मांडवाखाली एकत्र आली, आणि मंडळाची पहिली कार्यकारिणी निवडली गेली.",
  },
  {
    year: "१९९०",
    icon: GraduationCap,
    title: "शिष्यवृत्ती योजना सुरू",
    description:
      "गुणवंत व गरजू विद्यार्थ्यांसाठी शिष्यवृत्ती योजना सुरू करण्यात आली, जी आजही दरवर्षी शेकडो विद्यार्थ्यांपर्यंत पोहोचते.",
  },
  {
    year: "२००१",
    icon: HeartHandshake,
    title: "महिला व युवा मंडळाची स्थापना",
    description:
      "महिलांच्या व युवकांच्या सक्षमीकरणासाठी स्वतंत्र मंडळ स्थापन झाले, ज्यातून अनेक सामाजिक व सांस्कृतिक उपक्रम राबवले जाऊ लागले.",
  },
  {
    year: "२०१०",
    icon: Building2,
    title: "स्वतःचे सभागृह",
    description:
      "समाजबांधवांच्या देणगीतून मंडळाने स्वतःचे सभागृह उभारले — विवाह, संमेलने व कार्यक्रमांसाठी हक्काची जागा मिळाली.",
  },
  {
    year: "२०१८",
    icon: Smartphone,
    title: "डिजिटल नोंदणी सुरू",
    description:
      "कुटुंबांची माहिती एकत्र ठेवण्यासाठी पहिली डिजिटल नोंदणी प्रणाली सुरू झाली, जुन्या हस्तलिखित नोंदवह्यांची जागा घेत.",
  },
  {
    year: "२०२४",
    icon: Sparkles,
    title: "मोबाईल अॅप लाँच",
    description:
      "संपूर्ण समाजाचा डिरेक्टरी, कार्यक्रम व मदतकार्य आता एकाच अॅपमध्ये — कोहळी समाज ट्रस्ट अॅपचे लाँचिंग.",
  },
];

/* =========================================================
   Animation Styles
========================================================= */

const motionStyles = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(18px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .anim-in {
    opacity: 0;
    animation: fadeInUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }

  .reveal {
    opacity: 0;
    transform: translateY(28px);
    transition:
      opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .reveal-visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (prefers-reduced-motion: reduce) {
    .anim-in {
      opacity: 1;
      animation: none;
      transform: none;
    }

    .reveal {
      opacity: 1;
      transform: none;
      transition: none;
    }
  }
`;

/* =========================================================
   Reveal Hook
========================================================= */


function useReveal() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el = ref.current;

    if (!el) {
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -80px 0px",
      }
    );

    io.observe(el);

    return () => {
      io.disconnect();
    };
  }, []);

  return [ref, visible] as const;
}

/* =========================================================
   Scroll Progress Hook
========================================================= */

function useScrollProgress(
  ref: { current: HTMLDivElement | null }
): number {
  const [progress, setProgress] = useState<number>(0);

  useEffect(() => {
    const el = ref.current;

    if (!el) {
      return;
    }

    let raf: number | null = null;

    const update = (): void => {
      raf = null;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      const start = vh * 0.85;

      const span =
        rect.height +
        start -
        vh * 0.15;

      const raw =
        span > 0
          ? (start - rect.top) / span
          : 0;

      setProgress(
        Math.min(
          1,
          Math.max(0, raw)
        )
      );
    };

    const onScroll = (): void => {
      if (raf === null) {
        raf = requestAnimationFrame(update);
      }
    };

    update();

    window.addEventListener(
      "scroll",
      onScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      onScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );

      window.removeEventListener(
        "resize",
        onScroll
      );

      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };
  }, [ref]);

  return progress;
}

/* =========================================================
   Timeline Item
========================================================= */

function TimelineItem({
  milestone,
  index,
}: TimelineItemProps) {
  const [ref, visible] = useReveal();

  const {
    year,
    icon: Icon,
    title,
    description,
  } = milestone;

  const isGold = index % 2 === 0;
  const isLeftOnDesktop = index % 2 === 0;

  const dotBg = isGold
    ? "bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))]"
    : "bg-[var(--maroon-700)]";

  const dotIconColor = isGold
    ? "text-[var(--maroon-900)]"
    : "text-[var(--gold-300)]";

  const topBar = isGold
    ? "bg-[var(--gold-400)]"
    : "bg-[var(--maroon-700)]";

  return (
    <div
      ref={ref}
      className={`reveal ${
        visible ? "reveal-visible" : ""
      } relative pl-12 pb-8 last:pb-0 md:w-1/2 md:pb-12 md:pl-0 ${
        isLeftOnDesktop
          ? "md:mr-auto md:pr-12 md:text-right"
          : "md:ml-auto md:pl-12 md:text-left"
      }`}
    >
      {/* Dot / Icon */}

      <span
        className={`absolute left-4 top-0 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full shadow-sm ring-4 ring-[var(--paper)] md:left-auto md:translate-x-0 md:top-0 ${dotBg} ${
          isLeftOnDesktop
            ? "md:right-0 md:translate-x-1/2"
            : "md:left-0 md:-translate-x-1/2"
        }`}
      >
        <Icon
          className={`h-4 w-4 ${dotIconColor}`}
          strokeWidth={2}
        />
      </span>

      {/* Timeline Card */}

      <div className="group relative ml-1 overflow-hidden rounded-2xl border border-[var(--gold-300)]/60 bg-[var(--paper)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_32px_-16px_rgba(74,11,26,0.35)] md:ml-0 md:p-6">
        <span
          className={`absolute inset-x-0 top-0 h-[3px] ${topBar}`}
        />

        <span className="text-xs font-bold tracking-wide text-[var(--gold-600)]">
          {year}
        </span>

        <h4 className="mt-1 text-[15px] font-bold text-[var(--maroon-900)] md:text-base">
          {title}
        </h4>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]/85 md:text-[15px]">
          {description}
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   History Page
========================================================= */

export default function History() {
  const navigate = useNavigate();

  const trackRef =
    useRef<HTMLDivElement | null>(null);

  const progress =
    useScrollProgress(trackRef);

  return (
    <div className="pb-6">
      <style>{motionStyles}</style>

      {/* =====================================================
          Header
      ====================================================== */}

      <div
        className="anim-in mx-auto flex w-full items-center justify-between gap-3 px-4 pt-3 sm:px-6 md:max-w-3xl md:gap-4 md:px-8 md:pt-5 lg:max-w-4xl lg:px-10 xl:max-w-5xl"
        style={{
          animationDelay: "0ms",
        }}
      >
        <SectionHeader
          eyebrow="Our Story"
          title="History"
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

      {/* =====================================================
          Main Content
      ====================================================== */}

      <div className="mx-auto space-y-5 px-4 pt-0 sm:px-6 md:max-w-3xl md:px-8 lg:max-w-4xl lg:px-10 xl:max-w-5xl">
        
        {/* ===================================================
            Hero
        ==================================================== */}

        <div
          className="anim-in relative overflow-hidden rounded-[22px] border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(150deg,var(--maroon-950)_0%,var(--maroon-900)_38%,var(--maroon-700)_100%)] px-5 pb-6 pt-5 shadow-[var(--shadow-maroon)] md:rounded-[28px] md:px-8 md:pb-8 md:pt-7 lg:px-10"
          style={{
            animationDelay: "80ms",
          }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px),repeating-linear-gradient(-60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px)]" />
          <div className="flex flex-col items-center gap-3 text-center md:flex-row md:items-start md:gap-10 md:text-left">
            
            {/* Hero Icon */}

            <div className="flex flex-shrink-0 flex-col items-center md:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(155deg,var(--gold-300),var(--gold-600))] shadow-[0_6px_16px_rgba(0,0,0,0.3)] md:h-16 md:w-16 lg:h-[72px] lg:w-[72px]">
                <HistoryIcon className="h-6 w-6 text-[var(--maroon-950)] md:h-7 md:w-7" strokeWidth={1.8} />
              </div>

              <h2 className="mt-3 text-xl font-extrabold leading-tight text-[var(--paper)] md:max-w-[260px] md:text-4xl">
                जवळपास पाच दशकांचा प्रवास
              </h2>
            </div>

            {/* Hero Content */}

            <div className="md:flex-1">
              <p className="mt-1 text-sm text-[var(--gold-100)]">
                काही कुटुंबांच्या एकत्र येण्यापासून सुरू झालेला हा प्रवास आज
                हजारो कोहळी कुटुंबांना जोडणाऱ्या समाजापर्यंत पोहोचला आहे.
              </p>

              {/* Statistics */}

              <div className="mt-6 grid grid-cols-3 gap-3 md:mt-8 md:max-w-md">
                
                {/* Founded */}

                <div className="rounded-2xl bg-white/10 px-2 py-3 text-center sm:px-3">
                  <Flag className="mx-auto h-4 w-4 text-[var(--gold-300)] md:h-5 md:w-5" />

                  <p className="mt-1.5 text-lg font-bold text-[var(--paper)] md:text-base">
                    १९७५
                  </p>

                  <p className="text-[12px] text-[var(--paper)]/70 md:text-xs">
                    स्थापना
                  </p>
                </div>

                {/* Milestones */}

                <div className="rounded-2xl bg-white/10 px-2 py-3 text-center sm:px-3">
                  <Sparkles className="mx-auto h-4 w-4 text-[var(--gold-300)] md:h-5 md:w-5" />

                  <p className="mt-1.5 text-lg font-bold text-[var(--paper)] md:text-base">
                    {milestones.length}
                  </p>

                  <p className="text-[12px] text-[var(--paper)]/70 md:text-xs">
                    टप्पे
                  </p>
                </div>

                {/* Service */}

                <div className="rounded-2xl bg-white/10 px-2 py-3 text-center sm:px-3">
                  <HeartHandshake className="mx-auto h-4 w-4 text-[var(--gold-300)] md:h-5 md:w-5" />

                  <p className="mt-1.5 text-lg font-bold text-[var(--paper)] md:text-base">
                    अविरत
                  </p>

                  <p className="text-[12px] text-[var(--paper)]/70 md:text-xs">
                    सेवा
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            Intro
        ==================================================== */}

        <div
          className="anim-in"
          style={{
            animationDelay: "160ms",
          }}
        >
          <SectionHeader
            eyebrow="कुठून सुरुवात झाली"
            title="आमचा इतिहास"
          />

          <p className="text-justify text-[15px] leading-relaxed text-[var(--text-muted)] md:text-base md:leading-loose lg:max-w-3xl">
            नागपूर व परिसरातील कोहळी कुटुंबे पूर्वी एकमेकांपासून विखुरलेली
            होती — संपर्क फक्त सण-समारंभांपुरता मर्यादित होता. काही
            दूरदृष्टी असलेल्या ज्येष्ठांनी हे ओळखले की समाजाची खरी ताकद
            एकत्र येण्यातच आहे, आणि त्यातूनच कोहळी समाज विकास मंडळाचा जन्म
            झाला. पुढील प्रत्येक दशकात मंडळाने शिक्षण, रोजगार आणि सामाजिक
            आधार या दिशेने नवे टप्पे गाठले.
          </p>
        </div>

        {/* ===================================================
            Timeline
        ==================================================== */}

        <section
          className="anim-in"
          style={{
            animationDelay: "220ms",
          }}
        >
          <SectionHeader
            eyebrow="टप्प्याटप्प्याने"
            title="महत्त्वाचे टप्पे"
          />

          <div
            ref={trackRef}
            className="relative mt-8"
          >
            {/* Base Line */}

            <div className="absolute bottom-0 left-4 top-0 w-[3px] rounded-full bg-[var(--gold-300)]/40 md:left-1/2 md:-translate-x-1/2" />

            {/* Progress Line */}

            <div
              className="absolute left-4 top-0 w-[3px] rounded-full bg-[linear-gradient(180deg,var(--gold-500),var(--maroon-700))] md:left-1/2 md:-translate-x-1/2"
              style={{
                height: `${progress * 100}%`,
              }}
            />

            {/* Timeline Items */}

            <div className="md:flex md:flex-col">
              {milestones.map(
                (
                  milestone: Milestone,
                  index: number
                ) => (
                  <TimelineItem
                    key={milestone.year}
                    milestone={milestone}
                    index={index}
                  />
                )
              )}
            </div>
          </div>
        </section>

        {/* ===================================================
            Legacy
        ==================================================== */}

        <div
          className="anim-in relative overflow-hidden rounded-3xl border-t-2 border-[var(--gold-400)] bg-[var(--maroon-900)] px-6 py-7 text-center shadow-md md:py-9"
          style={{
            animationDelay: `${
              240 +
              milestones.length * 90 +
              80
            }ms`,
          }}
        >
          <p className="text-[15px] font-semibold text-[var(--paper)] md:text-lg">
            जिथून आलो तिथेच आपली शक्ती आहे, आणि जिथे जातो तिथे आपला वारसा जातो.
          </p>

          <p className="mt-1 text-xs text-[var(--paper)]/75 md:text-sm">
            — कोहळी समाज
          </p>
        </div>
      </div>
    </div>
  );
}