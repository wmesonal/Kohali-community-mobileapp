import { useMemo, useState } from "react";
import {
  FaBuilding,
  FaUsers,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaSearch,
  FaSnowflake,
  FaUtensils,
  FaParking,
  FaMusic,
  FaCalendarCheck,
  FaStar,
  FaChevronRight,
  FaRupeeSign,
} from "react-icons/fa";


type Amenity = "AC" | "Catering" | "Parking" | "Sound System";

interface Hall {
  id: string;
  name: string;
  area: string;
  capacity: number;
  pricePerDay: number;
  amenities: Amenity[];
  rating: number;
  reviewCount: number;
  isAvailableToday: boolean;
  isFeatured?: boolean;
  mobile: string;
  whatsapp: string;
}

const HALLS: Hall[] = [
  {
    id: "1",
    name: "Kohli Samaj Bhavan",
    area: "Sadar, Nagpur",
    capacity: 500,
    pricePerDay: 25000,
    amenities: ["AC", "Catering", "Parking", "Sound System"],
    rating: 4.8,
    reviewCount: 62,
    isAvailableToday: true,
    isFeatured: true,
    mobile: "9876543210",
    whatsapp: "919876543210",
  },
  {
    id: "2",
    name: "Vidarbha Marriage Hall",
    area: "Itwari, Nagpur",
    capacity: 350,
    pricePerDay: 18000,
    amenities: ["AC", "Parking"],
    rating: 4.5,
    reviewCount: 41,
    isAvailableToday: false,
    isFeatured: true,
    mobile: "9123456780",
    whatsapp: "919123456780",
  },
  {
    id: "3",
    name: "Shanti Niketan Hall",
    area: "Dharampeth, Nagpur",
    capacity: 200,
    pricePerDay: 12000,
    amenities: ["Catering", "Sound System"],
    rating: 4.2,
    reviewCount: 28,
    isAvailableToday: true,
    mobile: "9988776655",
    whatsapp: "919988776655",
  },
  {
    id: "4",
    name: "Annapurna Function Lawn",
    area: "Sitabuldi, Nagpur",
    capacity: 800,
    pricePerDay: 40000,
    amenities: ["AC", "Catering", "Parking", "Sound System"],
    rating: 4.9,
    reviewCount: 87,
    isAvailableToday: true,
    mobile: "9090909090",
    whatsapp: "919090909090",
  },
];

const CAPACITY_FILTERS = ["All", "< 200", "200 - 400", "400+"] as const;

const amenityIcon = (amenity: Amenity) => {
  switch (amenity) {
    case "AC":
      return <FaSnowflake />;
    case "Catering":
      return <FaUtensils />;
    case "Parking":
      return <FaParking />;
    case "Sound System":
      return <FaMusic />;
  }
};

const toTelHref = (mobile: string) => `tel:${mobile}`;
const toWhatsAppHref = (whatsapp: string, hallName: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Namaste, I'm interested in checking availability & booking details for "${hallName}" through the Kohali Samaj app.`
  )}`;

export default function CommunityHalls() {
  const [query, setQuery] = useState("");
  const [activeCapacity, setActiveCapacity] =
    useState<(typeof CAPACITY_FILTERS)[number]>("All");

  const featuredHalls = useMemo(() => HALLS.filter((h) => h.isFeatured), []);

  const filteredHalls = useMemo(() => {
    return HALLS.filter((hall) => {
      const matchesQuery =
        query.trim() === "" ||
        hall.name.toLowerCase().includes(query.toLowerCase()) ||
        hall.area.toLowerCase().includes(query.toLowerCase());

      const matchesCapacity =
        activeCapacity === "All" ||
        (activeCapacity === "< 200" && hall.capacity < 200) ||
        (activeCapacity === "200 - 400" && hall.capacity >= 200 && hall.capacity <= 400) ||
        (activeCapacity === "400+" && hall.capacity > 400);

      return matchesQuery && matchesCapacity;
    });
  }, [query, activeCapacity]);

  return (
    <div className="min-h-screen bg-[var(--cream)] pb-28">
      {/* ---------- Hero ---------- */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[var(--maroon-950)] via-[var(--maroon-900)] to-[var(--maroon-800)] px-5 pt-8 pb-16 rounded-b-[2.5rem] shadow-[var(--shadow-maroon)]">
        <div className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full border border-[var(--gold-500)]/20" />
        <div className="pointer-events-none absolute top-16 -left-14 h-32 w-32 rounded-full border border-[var(--gold-400)]/10" />
        <div className="pointer-events-none absolute bottom-2 right-16 h-1.5 w-1.5 rounded-full bg-[var(--gold-400)]" />
        <div className="pointer-events-none absolute top-8 right-28 h-1 w-1 rounded-full bg-[var(--gold-300)]" />

        <div className="relative flex items-center justify-between">
          <div>
            <span className="inline-block h-1 w-8 rounded-full bg-[var(--gold-500)] mb-2" />
            <h1 className="font-serif text-2xl font-bold text-[var(--gold-100)]">
              Community Halls
            </h1>
            <p className="mt-1 text-sm text-[var(--gold-300)]/80">
              Book a venue for your next celebration
            </p>
          </div>
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--gold-500)]/15 ring-1 ring-[var(--gold-400)]/40">
            <FaBuilding className="text-[var(--gold-400)] text-lg" />
          </div>
        </div>
      </div>

      {/* ---------- Floating search card ---------- */}
      <div className="relative -mt-9 px-5">
        <div className="flex items-center gap-3 rounded-2xl bg-[var(--paper)] px-4 py-3 shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/40">
          <FaSearch className="text-[var(--text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hall name or area..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--text-muted)] outline-none"
          />
        </div>

        {/* ---------- Capacity filter chips ---------- */}
        <div className="mt-4 -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-hide">
          {CAPACITY_FILTERS.map((filter) => {
            const active = filter === activeCapacity;
            return (
              <button
                key={filter}
                onClick={() => setActiveCapacity(filter)}
                className={[
                  "flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                  active
                    ? "bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]"
                    : "bg-[var(--paper)] text-[var(--text-muted)] ring-1 ring-[var(--gold-300)]/40",
                ].join(" ")}
              >
                {filter !== "All" && <FaUsers className="text-[10px]" />}
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------- Featured halls carousel ---------- */}
      {featuredHalls.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center gap-2 px-5">
            <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
            <h2 className="font-serif text-base font-bold text-[var(--maroon-900)]">
              Top Rated Venues
            </h2>
          </div>

          <div className="mt-3 flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-hide sm:grid sm:grid-cols-2 sm:overflow-visible">
            {featuredHalls.map((hall) => (
              <div
                key={hall.id}
                className="relative w-72 shrink-0 overflow-hidden rounded-2xl shadow-[var(--shadow-maroon)] sm:w-auto"
              >
                {/* image placeholder banner */}
                <div className="relative h-28 bg-gradient-to-br from-[var(--gold-500)] via-[var(--gold-600)] to-[var(--maroon-800)]">
                  <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-[var(--paper)]/10" />
                  <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[var(--maroon-950)]/70 px-2 py-0.5 text-[10px] font-bold text-[var(--gold-300)]">
                    <FaStar className="text-[9px]" />
                    Top Rated
                  </span>
                  {hall.isAvailableToday && (
                    <span className="absolute right-3 top-3 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      Available
                    </span>
                  )}
                </div>

                <div className="bg-gradient-to-br from-[var(--maroon-900)] to-[var(--maroon-700)] p-4">
                  <h3 className="font-serif text-sm font-bold leading-snug text-[var(--gold-100)]">
                    {hall.name}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--gold-300)]/80">
                    <FaMapMarkerAlt className="text-[10px]" />
                    {hall.area}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="flex items-center gap-1 text-xs font-semibold text-[var(--gold-300)]">
                      <FaUsers className="text-[10px]" />
                      Up to {hall.capacity}
                    </span>
                    <span className="flex items-center gap-0.5 text-xs font-bold text-[var(--gold-100)]">
                      <FaRupeeSign className="text-[10px]" />
                      {hall.pricePerDay.toLocaleString("en-IN")}/day
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ---------- All halls list ---------- */}
      <div className="mt-7 px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-4 w-1 rounded-full bg-[var(--gold-500)]" />
            <h2 className="font-serif text-base font-bold text-[var(--maroon-900)]">
              All Venues
            </h2>
          </div>
          <span className="text-xs text-[var(--text-muted)]">
            {filteredHalls.length} venue{filteredHalls.length !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredHalls.map((hall) => (
            <div
              key={hall.id}
              className="overflow-hidden rounded-2xl bg-[var(--paper)] shadow-[var(--shadow-gold)] ring-1 ring-[var(--gold-300)]/30 transition-transform active:scale-[0.99]"
            >
              {/* image placeholder header */}
              <div className="relative h-24 bg-gradient-to-br from-[var(--maroon-900)]/10 via-[var(--gold-300)]/20 to-[var(--gold-500)]/20">
                <div className="absolute inset-0 grid place-items-center">
                  <FaBuilding className="text-3xl text-[var(--maroon-800)]/30" />
                </div>
                <span
                  className={[
                    "absolute right-3 top-3 rounded-full px-2 py-0.5 text-[10px] font-bold",
                    hall.isAvailableToday
                      ? "bg-emerald-500 text-white"
                      : "bg-[var(--maroon-800)] text-[var(--gold-100)]",
                  ].join(" ")}
                >
                  {hall.isAvailableToday ? "Available" : "Booked Today"}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[var(--maroon-900)]">
                      {hall.name}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <FaMapMarkerAlt className="text-[var(--maroon-700)]" />
                      {hall.area}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 rounded-full bg-[var(--gold-100)] px-2 py-1 text-[11px] font-bold text-[var(--gold-700)] ring-1 ring-[var(--gold-400)]/40">
                    <FaStar className="text-[10px] text-[var(--gold-600)]" />
                    {hall.rating}
                    <span className="font-normal text-[var(--text-muted)]">
                      ({hall.reviewCount})
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-4 text-xs text-[var(--text-muted)]">
                  <span className="flex items-center gap-1">
                    <FaUsers className="text-[var(--maroon-700)]" />
                    Up to {hall.capacity} guests
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {hall.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="flex items-center gap-1 rounded-full bg-[var(--maroon-900)]/5 px-2 py-1 text-[10px] font-medium text-[var(--maroon-800)] ring-1 ring-[var(--maroon-700)]/10"
                    >
                      {amenityIcon(amenity)}
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--gold-300)]/30 pt-3">
                  <span className="flex items-center gap-0.5 font-serif text-base font-bold text-[var(--maroon-900)]">
                    <FaRupeeSign className="text-sm" />
                    {hall.pricePerDay.toLocaleString("en-IN")}
                    <span className="ml-1 text-xs font-normal text-[var(--text-muted)]">
                      /day
                    </span>
                  </span>

                  <div className="flex gap-2">
                    <a
                      href={toTelHref(hall.mobile)}
                      className="grid h-8 w-8 place-items-center rounded-full bg-[var(--maroon-800)] text-[var(--gold-100)] shadow-[var(--shadow-maroon)]"
                      aria-label="Call"
                    >
                      <FaPhoneAlt className="text-xs" />
                    </a>
                    <a
                      href={toWhatsAppHref(hall.whatsapp, hall.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-8 items-center gap-1.5 rounded-full bg-emerald-600 px-3 text-xs font-semibold text-white shadow-sm"
                    >
                      <FaCalendarCheck className="text-[10px]" />
                      Enquire
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredHalls.length === 0 && (
          <div className="mt-10 flex flex-col items-center rounded-2xl bg-[var(--paper)] py-10 text-center ring-1 ring-[var(--gold-300)]/30">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-[var(--maroon-900)]/10">
              <FaBuilding className="text-xl text-[var(--maroon-800)]" />
            </div>
            <p className="mt-3 text-sm font-semibold text-[var(--maroon-900)]">
              No venues found
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Try a different search or capacity range
            </p>
          </div>
        )}
      </div>

      {/* ---------- List your hall CTA ---------- */}
      <div className="mt-8 px-5">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[var(--gold-500)] to-[var(--gold-600)] p-5 shadow-[var(--shadow-gold)]">
          <div className="pointer-events-none absolute -bottom-8 -right-4 h-24 w-24 rounded-full bg-[var(--maroon-900)]/10" />
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--maroon-950)]/70">
            Own a hall or lawn?
          </p>
          <h3 className="mt-1 font-serif text-lg font-bold text-[var(--maroon-950)]">
            List it for the community
          </h3>
          <button className="mt-3 flex items-center gap-2 rounded-full bg-[var(--maroon-900)] px-4 py-2 text-xs font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)]">
            <FaChevronRight className="text-[10px]" />
            Add Your Venue
          </button>
        </div>
      </div>

      {/* ---------- Sticky mobile CTA ---------- */}
      <div className="fixed inset-x-0 bottom-4 z-20 flex justify-center px-5 sm:hidden">
        <button className="flex w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[var(--maroon-900)] py-3 text-sm font-semibold text-[var(--gold-100)] shadow-[var(--shadow-maroon)] ring-1 ring-[var(--gold-500)]/40">
          <FaCalendarCheck className="text-xs" />
          Check Availability
        </button>
      </div>
    </div>
  );
}