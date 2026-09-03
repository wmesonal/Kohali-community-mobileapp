import { Heart, BookOpen, Landmark, Handshake, ChevronLeft } from "lucide-react";
import aboutimg from "../../assets/about1.png";
import { useNavigate } from "react-router-dom";
import SectionHeader from "../SectionHeader";

const values = [
  {
    icon: Heart,
    title: "एकता",
    desc: "जात, पंथ, गावाच्या सीमा ओलांडून प्रत्येक कोहळी कुटुंबाला एका धाग्यात बांधणे, सुख-दुःखात एकमेकांच्या पाठीशी उभे राहणे.",
  },
  {
    icon: BookOpen,
    title: "शिक्षण",
    desc: "गरजू विद्यार्थ्यांना शिष्यवृत्ती, मार्गदर्शन आणि संसाधने पुरवून पुढील पिढीला सक्षम बनवणे.",
  },
  {
    icon: Landmark,
    title: "परंपरा",
    desc: "आपले सण, चालीरीती आणि कुलदैवत परंपरा जपत, त्या नव्या पिढीपर्यंत सन्मानाने पोहोचवणे.",
  },
  {
    icon: Handshake,
    title: "सहकार्य",
    desc: "समाजातील व्यावसायिकांना एकमेकांना सहकार्य आणि व्यासपीठ मिळवून देणे, स्वयंपूर्ण समाज घडवणे.",
  },
];

const milestones = [
  {
    year: "सुरुवात",
    text: "काही समाजबांधवांच्या पुढाकाराने कोहळी समाज ट्रस्टची स्थापना — विखुरलेल्या कुटुंबांना एकत्र आणण्याचा संकल्प.",
  },
  {
    year: "विस्तार",
    text: "गावोगावी सर्वेक्षण करून कुटुंबांची नोंदणी, पहिले समाज संमेलन आणि कार्यकारिणीची स्थापना.",
  },
  {
    year: "उपक्रम",
    text: "शिष्यवृत्ती योजना, आरोग्य शिबिरे आणि व्यवसाय साहाय्य उपक्रमांना सुरुवात.",
  },
  {
    year: "आजचा समाज",
    text: "डिजिटल व्यासपीठाद्वारे हजारो कुटुंबे आणि व्यवसाय एकाच ठिकाणी जोडले गेले आहेत.",
  },
];


export default function About() {
   const navigate = useNavigate();
  return (
    <main className="pb-6">
    
      {/* Header */}
       <div className="mx-auto flex w-full items-center justify-between gap-3 md:max-w-3xl md:gap-4  lg:max-w-4xl xl:max-w-5xl px-4 pt-3  sm:px-6 md:px-8 md:pt-5 lg:px-10">
          <SectionHeader eyebrow="आपल्याबद्दल" title="कोहळी समाज ट्रस्ट"/>

          <button onClick={() => navigate("/home")} className="mb-3.5 flex h-[34px] w-[34px] flex-shrink-0 items-center justify-center rounded-full border bg-[linear-gradient(115deg,var(--maroon-900),var(--maroon-700)_65%,var(--maroon-850))]  shadow-sm transition-transform duration-150 active:scale-95 md:h-[40px] md:w-[40px]">
            <ChevronLeft className="h-4 w-4 md:h-[18px] md:w-[18px] text-white" strokeWidth={2.2} />
          </button>
        </div>

      {/* Our Story */}
      <section className="mx-auto mt-4 max-w-6xl px-5 sm:mt-8 sm:px-8 lg:px-12">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          {/* Story image */}
          <div className="group relative overflow-hidden rounded-2xl">
            <img
              src={aboutimg}
              alt="कोहळी समाजाची स्थापना"
              className="h-[260px] w-full object-cover transition duration-700 ease-out group-hover:scale-105 sm:h-[340px] md:h-[400px]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--maroon-950)]/60 via-transparent to-transparent opacity-70 transition duration-500 group-hover:opacity-90" />

            <div className="absolute bottom-4 left-4 translate-y-2 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-xs text-[var(--gold-300)]">
                आपल्या मुळांशी जोडलेले
              </p>
            </div>
          </div>

          {/* Story content */}
          <div className="about-fade-up">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--gold-500)]" />

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--maroon-700)]">
                आमची कथा
              </p>
            </div>

            <h2 className="mt-3 text-xl font-semibold leading-tight text-[var(--maroon-900)] sm:text-4xl">
              एकत्र येण्यापासून 
              समाज घडवण्यापर्यंत
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-7 text-[var(--text-muted)] sm:leading-8">
              <p className="text-justify text-[var(--text-muted)]">
              समाजातील प्रत्येक कुटुंबाला शिक्षण, व्यवसाय आणि सामाजिक आधार मिळावा
              यासाठी आम्ही कार्यरत आहोत. एकमेकांच्या सुख-दुःखात सहभागी होऊन,
              आपल्या परंपरांचे जतन करत पुढील पिढीसाठी मजबूत पाया निर्माण करणे हेच
              आमचे उद्दिष्ट आहे.
            </p>

              <p className="text-justify text-[var(--text-muted)]">
                अनेक वर्षांपूर्वी काही समाजबांधवांनी एकत्र येऊन कोहळी समाज
                ट्रस्टची मुहूर्तमेढ रोवली. विखुरलेल्या कुटुंबांना एका
                व्यासपीठावर आणणे आणि प्रत्येक पिढीला आपल्या मुळांशी जोडून ठेवणे
                हा त्यामागचा मुख्य उद्देश होता.
              </p>

              <p className="text-justify text-[var(--text-muted)]">
                आज शिक्षण, व्यवसाय, आरोग्य आणि सांस्कृतिक उपक्रमांच्या
                माध्यमातून हा ट्रस्ट समाजातील हजारो कुटुंबांपर्यंत पोहोचला आहे.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* Core Values */}
      <section className="mt-10 bg-[var(--maroon-950)] py-10">
        <div className="mx-auto max-w-md px-5 sm:max-w-3xl">
          <div className="text-center">
            <p className="text-[12px] font-bold uppercase tracking-[0.22em] text-[var(--gold-500)]">
              आमची ताकद
            </p>

            <h2 className="mt-0.5 font-['Yatra_One',cursive] text-[18px] font-extrabold tracking-tight md:text-[20px] lg:text-[22px] text-[var(--gold-300)]">
              आमची मूल्ये
            </h2>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[var(--gold-500)]/60" />
              <span className="h-2 w-2 rounded-full bg-[var(--gold-500)]" />
              <span className="h-px w-12 bg-[var(--gold-500)]/60" />
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="group flex gap-4 rounded-2xl border border-[var(--gold-500)]/20 bg-[var(--maroon-900)] p-4 transition duration-300 ease-out hover:-translate-y-1 hover:border-[var(--gold-400)]/70 hover:bg-[var(--maroon-800)] hover:shadow-lg hover:shadow-black/20"
              >
                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[linear-gradient(145deg,var(--gold-300),var(--gold-500))] transition duration-300 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-[var(--gold-400)]">
                  <Icon className="h-5 w-5 text-[var(--maroon-950)]" />
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[var(--gold-300)] transition-colors group-hover:text-[var(--gold-100)]">
                    {title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[var(--gold-100)]/85">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="mt-10 px-5">
        <div className="mx-auto max-w-md">
           <SectionHeader eyebrow="कालचक्र" title="आमचा प्रवास"/>
         
          <div className="relative mt-6 space-y-7 border-l-2 border-[var(--gold-500)] pl-6">
            {milestones.map((milestone) => (
              <div
                key={milestone.year}
                className="group relative pb-0"
              >
                <span className="absolute -left-[1.95rem] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--maroon-800)] ring-4 ring-[var(--cream)] transition duration-300 group-hover:scale-125 group-hover:bg-[var(--maroon-700)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--gold-400)] transition duration-300 group-hover:scale-125" />
                </span>

                <span className="text-lg font-semibold uppercase tracking-wide text-[var(--maroon-700)] transition-colors group-hover:text-[var(--maroon-900)]">
                  {milestone.year}
                </span>

                <p className="mt-1 text-sm leading-relaxed text-[var(--text-muted)] transition-colors group-hover:text-[var(--ink)]">
                  {milestone.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-10 px-5">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-3 rounded-2xl border border-[var(--gold-500)]/40 bg-gradient-to-br from-[var(--maroon-900)] to-[var(--maroon-800)] px-4 py-6 text-center shadow-[0_10px_24px_-10px_var(--shadow-maroon)]">
          <div className="transition duration-300 hover:-translate-y-1">
            <p className="text-2xl font-bold text-[var(--gold-300)]">
              1000+
            </p>

            <p className="mt-1 text-[11px] text-[var(--gold-100)]/85">
              नोंदणीकृत कुटुंबे
            </p>
          </div>

          <div className="border-x border-[var(--gold-500)]/25 transition duration-300 hover:-translate-y-1">
            <p className="text-2xl font-bold text-[var(--gold-300)]">
              50+
            </p>

            <p className="mt-1 text-[11px] text-[var(--gold-100)]/85">
              सूचीबद्ध व्यवसाय
            </p>
          </div>

          <div className="transition duration-300 hover:-translate-y-1">
            <p className="text-2xl font-bold text-[var(--gold-300)]">
              25+
            </p>

            <p className="mt-1 text-[11px] text-[var(--gold-100)]/85">
              वर्षांचा वारसा
            </p>
          </div>
        </div>
      </section>


    </main>
  );
}