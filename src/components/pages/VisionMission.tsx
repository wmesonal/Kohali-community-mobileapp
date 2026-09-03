// import React from "react";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../SectionHeader";
import {
  ChevronLeft,
  Eye,
  GraduationCap,
  Briefcase,
  HeartHandshake,
  Landmark,
  Sprout,
  Users,
} from "lucide-react";

const missionPillars = [
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "गुणवंत विद्यार्थ्यांना शिष्यवृत्ती व मार्गदर्शन देऊन शैक्षणिक प्रगतीला चालना देणे.",
  },
  {
    icon: Briefcase,
    title: "Employment",
    description:
      "कौशल्य विकास व रोजगार संधींची माहिती देऊन तरुणांना स्वावलंबी बनवणे.",
  },
  {
    icon: HeartHandshake,
    title: "Social Welfare",
    description:
      "गरजू कुटुंबांना आरोग्य, विवाह व अडचणीच्या प्रसंगी मदतीचा हात देणे.",
  },
  {
    icon: Landmark,
    title: "Culture & Heritage",
    description:
      "आपल्या परंपरा, सण व इतिहास पुढील पिढीपर्यंत जपून पोहोचवणे.",
  },
  {
    icon: Users,
    title: "Community Unity",
    description:
      "नागपूर व परिसरातील सर्व कोहळी कुटुंबांना एका व्यासपीठावर जोडणे.",
  },
  {
    icon: Sprout,
    title: "Women & Youth Empowerment",
    description:
      "महिला व युवकांसाठी उपक्रम राबवून त्यांना निर्णयप्रक्रियेत सहभागी करणे.",
  },
];

export default function VisionMission() {
  const navigate = useNavigate();

  return (
    <div className="pb-6">
      {/* Header */}
      <div className="mx-auto flex w-full items-center justify-between gap-3 md:max-w-3xl md:gap-4  lg:max-w-4xl xl:max-w-5xl px-4 pt-3  sm:px-6 md:px-8 md:pt-5 lg:px-10">
        <SectionHeader eyebrow="Our Goals" title="Vision & Mission" />

        <button
          onClick={() => navigate("/home")}
          className="mb-3.5 flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-full border border-transparent bg-[linear-gradient(115deg,var(--maroon-900),var(--maroon-700)_65%,var(--maroon-850))] shadow-sm transition-all duration-200 hover:border-[var(--gold-500)] hover:shadow-[0_6px_16px_-4px_rgba(212,175,55,0.45)] active:scale-95 md:h-[40px] md:w-[40px]"
        >
          <ChevronLeft
            className="h-4 w-4 text-white transition-transform duration-200 group-hover:-translate-x-0.5 md:h-[18px] md:w-[18px]"
            strokeWidth={2.2}
          />
        </button>
      </div>

      <div className="px-4 sm:px-6 md:px-8 lg:px-10 md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto pt-0 space-y-5">
        {/* Hero */}
        <div className="relative overflow-hidden rounded-[22px] border border-[rgba(212,175,55,0.35)] bg-[linear-gradient(150deg,var(--maroon-950)_0%,var(--maroon-900)_38%,var(--maroon-700)_100%)] px-5 pb-6 pt-5 shadow-[var(--shadow-maroon)] md:rounded-[28px] md:px-8 md:pb-8 md:pt-7 lg:px-10 text-center">
          {/* diagonal cross-hatch texture */}
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px),repeating-linear-gradient(-60deg,rgba(212,175,55,0.05)_0_1.5px,transparent_1.5px_26px)]" />
          <div className="relative mx-auto flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(155deg,var(--gold-300),var(--gold-600))] shadow-[0_6px_16px_rgba(0,0,0,0.3)] md:h-16 md:w-16 lg:h-[72px] lg:w-[72px]">
            <Eye className="h-8 w-8 text-[var(--maroon-900)]" />
          </div>
          <h2 className="mt-3 text-xl font-extrabold leading-tight text-[var(--paper)] md:max-w-[260px] md:text-4xl">
            कोहळी समाज विकास मंडळ
          </h2>
          <p className="mt-2 text-sm text-[var(--gold-100)]">
            प्रत्येक कोहळी कुटुंब शिक्षित, स्वावलंबी व एकत्रित असावे —
            याच ध्येयाने आम्ही कार्यरत आहोत.
          </p>
        </div>

        {/* Vision */}
        <div>
           <SectionHeader eyebrow="Our Purpose" title="Our Vision" />
          
          <p className="text-[15px] leading-relaxed text-[var(--text-muted)]">
              नागपूर व परिसरातील प्रत्येक कोहळी कुटुंब शिक्षण, रोजगार व
              सामाजिक प्रतिष्ठेच्या बाबतीत स्वावलंबी व्हावे, आणि आपला
              समाज एकसंध, प्रगतिशील व संस्कारक्षम बनावा — असे आमचे स्वप्न
              आहे.
            </p>
        </div>

        {/* Mission */}
        
        <section>
          <SectionHeader eyebrow="Our Approach" title="Our Mission" />

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {missionPillars.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="group relative overflow-hidden rounded-3xl border border-[var(--gold-300)] bg-[var(--paper)] p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold-500)] hover:shadow-[0_16px_32px_-14px_rgba(74,11,26,0.4)] active:scale-[0.98]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] shadow-sm transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                  <Icon className="h-5 w-5 text-[var(--maroon-900)]" />
                </div>
                <h4 className="mt-3 text-[16px] font-bold text-[var(--maroon-900)] transition-colors duration-300 group-hover:text-[var(--gold-500)]">
                  {title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {description}
                </p>

                {/* animated accent underline */}
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[linear-gradient(90deg,var(--gold-300),var(--gold-500))] transition-all duration-300 group-hover:w-full" />
              </div>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        {/* <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,var(--maroon-700),var(--maroon-900))]  px-6 py-6 text-center shadow-md">
          <p className="relative text-[15px] font-semibold text-[var(--paper)]">
            आपल्या समाजाच्या प्रगतीत सहभागी व्हा
          </p>
          <p className="relative mt-1 text-xs text-[var(--paper)]/75">
            Join hands in building a stronger, self-reliant Kohali community.
          </p>
          <button className="relative mt-4 rounded-full bg-[linear-gradient(160deg,var(--gold-300),var(--gold-500))] px-6 py-2.5 text-sm font-bold text-[var(--maroon-900)] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-8px_rgba(212,175,55,0.55)] active:scale-95">
            आजच सामील व्हा
          </button>
        </div> */}
      </div>
    </div>
  );
}