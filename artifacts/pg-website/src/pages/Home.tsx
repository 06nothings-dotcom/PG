import { useState } from "react";
import { MapPin, Phone, Users, Wifi, Coffee, Droplets, Zap, Utensils, Shirt, Wind, ShieldCheck, Tv, ChevronDown, ChevronUp, X, ArrowRight } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import hsrRoomImg from "@assets/pg_image_sample_1777444770039.jpg";

interface SharingOption {
  type: string;
  rent: number;
}

interface PG {
  id: number;
  name: string;
  location: string;
  area: string;
  description: string;
  contactNumber: string;
  sharingOptions: SharingOption[];
  amenities: string[];
  mapUrl: string;
  photosUrl: string;
  image?: string;
}

const amenityIcons: Record<string, JSX.Element> = {
  "WiFi": <Wifi className="w-3.5 h-3.5" />,
  "Meals Included": <Utensils className="w-3.5 h-3.5" />,
  "RO Water": <Droplets className="w-3.5 h-3.5" />,
  "Power Backup": <Zap className="w-3.5 h-3.5" />,
  "Laundry": <Shirt className="w-3.5 h-3.5" />,
  "AC": <Wind className="w-3.5 h-3.5" />,
  "CCTV Security": <ShieldCheck className="w-3.5 h-3.5" />,
  "TV Lounge": <Tv className="w-3.5 h-3.5" />,
  "Coffee/Tea": <Coffee className="w-3.5 h-3.5" />,
  "Housekeeping": <Coffee className="w-3.5 h-3.5" />,
};

const pgs: PG[] = [
  {
    id: 1,
    name: "Comfort PG — Koramangala",
    location: "Koramangala, Bengaluru",
    area: "3rd Block, near Forum Mall",
    description: "Premium paying guest accommodation located in the heart of Koramangala. Ideal for working professionals and students. Fully furnished rooms with top-class facilities and 24/7 security.",
    contactNumber: "+91 98765 43210",
    sharingOptions: [
      { type: "Single Occupancy", rent: 12000 },
      { type: "Double Sharing", rent: 8500 },
      { type: "Triple Sharing", rent: 6500 },
    ],
    amenities: ["WiFi", "Meals Included", "RO Water", "Power Backup", "Laundry", "CCTV Security", "Housekeeping"],
    mapUrl: "https://www.google.com/maps/search/PG+Accommodation+Koramangala+Bengaluru",
    photosUrl: "https://www.google.com/search?q=PG+accommodation+Koramangala+Bengaluru&tbm=isch",
  },
  {
    id: 2,
    name: "Comfort PG — Near UST",
    location: "HSR Layout, Bengaluru",
    area: "Near UST Global, HSR Layout",
    description: "Spacious and well-maintained PG accommodation conveniently located near UST Global. Perfectly suited for IT professionals working in nearby tech parks. Peaceful environment with all modern amenities.",
    contactNumber: "+91 98765 43210",
    sharingOptions: [
      { type: "Single Occupancy", rent: 11000 },
      { type: "Double Sharing", rent: 7800 },
      { type: "Triple Sharing", rent: 6000 },
    ],
    amenities: ["WiFi", "Meals Included", "RO Water", "Power Backup", "AC", "CCTV Security", "TV Lounge"],
    mapUrl: "https://www.google.com/maps/search/PG+Accommodation+HSR+Layout+Bengaluru",
    photosUrl: "https://www.google.com/search?q=PG+accommodation+HSR+Layout+Bengaluru&tbm=isch",
    image: hsrRoomImg,
  },
  {
    id: 3,
    name: "Comfort PG — Indiranagar",
    location: "Indiranagar, Bengaluru",
    area: "100 Feet Road, near CMH Road",
    description: "Stylish PG accommodation in vibrant Indiranagar. Close to restaurants, cafes, and excellent public transport connectivity. A great choice for those who enjoy city life with all the comforts of home.",
    contactNumber: "+91 98765 43210",
    sharingOptions: [
      { type: "Single Occupancy", rent: 13500 },
      { type: "Double Sharing", rent: 9000 },
      { type: "Triple Sharing", rent: 7000 },
    ],
    amenities: ["WiFi", "Meals Included", "RO Water", "Power Backup", "Laundry", "AC", "CCTV Security", "Coffee/Tea"],
    mapUrl: "https://www.google.com/maps/search/PG+Accommodation+Indiranagar+Bengaluru",
    photosUrl: "https://www.google.com/search?q=PG+accommodation+Indiranagar+Bengaluru&tbm=isch",
  },
  {
    id: 4,
    name: "Comfort PG — Whitefield",
    location: "Whitefield, Bengaluru",
    area: "EPIP Zone, near ITPL",
    description: "Affordable and comfortable PG situated right in Whitefield's IT corridor. Designed specifically for tech professionals working in ITPL, EPIP Zone, and surrounding tech parks. Budget-friendly with no compromise on quality.",
    contactNumber: "+91 98765 43210",
    sharingOptions: [
      { type: "Single Occupancy", rent: 10000 },
      { type: "Double Sharing", rent: 7000 },
      { type: "Triple Sharing", rent: 5500 },
      { type: "4-Sharing", rent: 4500 },
    ],
    amenities: ["WiFi", "Meals Included", "RO Water", "Power Backup", "Laundry", "CCTV Security", "TV Lounge"],
    mapUrl: "https://www.google.com/maps/search/PG+Accommodation+Whitefield+Bengaluru+ITPL",
    photosUrl: "https://www.google.com/search?q=PG+accommodation+Whitefield+Bengaluru&tbm=isch",
  },
];

function PGCard({ pg }: { pg: PG }) {
  const [expanded, setExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      {/* Lightbox Modal */}
      {lightboxOpen && pg.image && (
        <div
          data-testid={`lightbox-pg-${pg.id}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#1e3d1a] px-5 py-3 flex items-center justify-between">
              <span className="text-white/90 text-sm tracking-widest uppercase font-medium">{pg.name} — Room Photos</span>
              <button
                data-testid={`lightbox-close-${pg.id}`}
                onClick={() => setLightboxOpen(false)}
                className="text-white/70 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={pg.image}
              alt={`Room at ${pg.name}`}
              className="w-full object-contain max-h-[70vh]"
            />
          </div>
        </div>
      )}

      <div
        data-testid={`card-pg-${pg.id}`}
        className="bg-white border border-[#d6ddd4] flex flex-col transition-all duration-300 hover:shadow-[0_6px_28px_0_rgba(30,61,26,0.12)] hover:-translate-y-0.5"
      >
        {/* Card Header */}
        <div className="bg-[#1e3d1a] px-6 py-5">
          <h2
            className="text-white text-2xl mb-1 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            {pg.name}
          </h2>
          <div className="flex items-center gap-1.5 text-white/70 text-xs tracking-wide uppercase mt-1">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span>{pg.location}</span>
            <span className="mx-1 opacity-40">·</span>
            <span className="opacity-70">{pg.area}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="px-6 py-5 flex flex-col gap-5 flex-1">

          {/* Description */}
          <p className="text-[#4a5548] text-sm leading-relaxed border-b border-[#e8ede6] pb-5">
            {pg.description}
          </p>

          {/* Rent / Sharing Options */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 border-t border-[#2d5a27]" />
              <h3 className="text-[#2d5a27] text-xs tracking-widest uppercase font-medium flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Sharing & Rent
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {pg.sharingOptions.map((option, index) => (
                <div
                  key={index}
                  data-testid={`rent-option-${pg.id}-${index}`}
                  className="border border-[#d6ddd4] bg-[#f7f5f0] px-3 py-2.5"
                >
                  <div className="text-[#6b7869] text-xs uppercase tracking-wide mb-0.5">{option.type}</div>
                  <div className="text-[#1e3d1a] font-semibold text-lg" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    ₹{option.rent.toLocaleString()}
                    <span className="text-xs font-normal text-[#6b7869] ml-0.5">/mo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <button
              data-testid={`toggle-amenities-${pg.id}`}
              onClick={() => setExpanded(!expanded)}
              className="w-full flex items-center justify-between mb-3 group"
            >
              <div className="flex items-center gap-2">
                <div className="w-4 border-t border-[#2d5a27]" />
                <span className="text-[#2d5a27] text-xs tracking-widest uppercase font-medium group-hover:text-[#1e3d1a] transition-colors">
                  Amenities ({pg.amenities.length})
                </span>
              </div>
              {expanded
                ? <ChevronUp className="w-3.5 h-3.5 text-[#2d5a27]" />
                : <ChevronDown className="w-3.5 h-3.5 text-[#2d5a27]" />}
            </button>
            <div className="flex flex-wrap gap-2">
              {(expanded ? pg.amenities : pg.amenities.slice(0, 4)).map((amenity, index) => (
                <span
                  key={index}
                  data-testid={`amenity-${pg.id}-${index}`}
                  className="inline-flex items-center gap-1.5 border border-[#c8d5c5] text-[#2d5a27] text-xs px-2.5 py-1.5"
                >
                  {amenityIcons[amenity] ?? <Wifi className="w-3.5 h-3.5" />}
                  {amenity}
                </span>
              ))}
              {!expanded && pg.amenities.length > 4 && (
                <span
                  className="inline-flex items-center text-[#2d5a27] text-xs px-2 py-1.5 cursor-pointer underline underline-offset-2"
                  onClick={() => setExpanded(true)}
                >
                  +{pg.amenities.length - 4} more
                </span>
              )}
            </div>
          </div>

          {/* Contact */}
          <div className="flex items-center gap-3 bg-[#f0f4ef] border border-[#c8d5c5] px-4 py-3">
            <Phone className="w-4 h-4 text-[#2d5a27] flex-shrink-0" />
            <div>
              <div className="text-[#6b7869] text-xs uppercase tracking-wide">Call / WhatsApp</div>
              <a
                data-testid={`contact-pg-${pg.id}`}
                href={`tel:${pg.contactNumber.replace(/\s/g, '')}`}
                className="text-[#1e3d1a] font-semibold text-base hover:text-[#2d5a27] transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}
              >
                {pg.contactNumber}
              </a>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-auto pt-1">
            <a
              data-testid={`btn-map-${pg.id}`}
              href={pg.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 bg-[#2d5a27] hover:bg-[#1e3d1a] text-white text-xs tracking-widest uppercase font-medium py-3 transition-colors duration-200"
            >
              <MapPin className="w-3.5 h-3.5" />
              View on Map
            </a>
            {pg.image ? (
              <button
                data-testid={`btn-photos-${pg.id}`}
                onClick={() => setLightboxOpen(true)}
                className="flex-1 flex items-center justify-center gap-2 border border-[#2d5a27] text-[#2d5a27] hover:bg-[#2d5a27] hover:text-white text-xs tracking-widest uppercase font-medium py-3 transition-colors duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                View Photos
              </button>
            ) : (
              <a
                data-testid={`btn-photos-${pg.id}`}
                href={pg.photosUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 border border-[#2d5a27] text-[#2d5a27] hover:bg-[#2d5a27] hover:text-white text-xs tracking-widest uppercase font-medium py-3 transition-colors duration-200"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                View Photos
              </a>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f7f5f0" }}>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#d6ddd4]" style={{ backgroundColor: "#f0ede6" }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="text-[#1e3d1a] text-xl tracking-wide"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Comfort <span className="text-[#2d5a27]">PG</span>
          </div>
          <a
            data-testid="header-contact"
            href="tel:+919876543210"
            className="bg-[#2d5a27] hover:bg-[#1e3d1a] text-white text-xs tracking-widest uppercase font-medium px-5 py-2.5 transition-colors duration-200"
          >
            Enquire Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white border-b border-[#d6ddd4]">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-2xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 border-t border-[#2d5a27]" />
              <span className="text-[#2d5a27] text-xs tracking-widest uppercase font-medium">
                Bengaluru's Trusted PG
              </span>
            </div>

            {/* Main heading */}
            <h1
              className="text-[#1a2619] mb-5 leading-tight"
              style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 5vw, 3.8rem)", fontWeight: 600 }}
            >
              A place you'll be<br className="hidden sm:block" /> proud to call home
            </h1>

            {/* Subtext */}
            <p className="text-[#4a5548] text-base leading-relaxed mb-10 max-w-lg">
              Safe, clean, and well-managed paying guest accommodations for working professionals and students across Bengaluru.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#properties"
                className="bg-[#2d5a27] hover:bg-[#1e3d1a] text-white text-xs tracking-widest uppercase font-medium px-7 py-3.5 transition-colors duration-200"
              >
                View Properties
              </a>
              <a
                href="tel:+919876543210"
                className="flex items-center gap-2 text-[#2d5a27] hover:text-[#1e3d1a] text-xs tracking-widest uppercase font-medium transition-colors duration-200"
              >
                Call Us <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-[#e0dbd2]">
              {[
                { value: "4", label: "Locations" },
                { value: "₹4,500+", label: "Starting rent / mo" },
                { value: "24/7", label: "Security" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div
                    className="text-[#1e3d1a] text-2xl"
                    style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 700 }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-[#6b7869] text-xs tracking-wide uppercase mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PG Listings */}
      <main id="properties" className="max-w-6xl mx-auto px-6 py-16">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 border-t border-[#2d5a27]" />
            <span className="text-[#2d5a27] text-xs tracking-widest uppercase font-medium">Our Locations</span>
          </div>
          <h2
            className="text-[#1a2619] text-4xl"
            style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
          >
            Find your perfect PG
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pgs.map((pg) => (
            <PGCard key={pg.id} pg={pg} />
          ))}
        </div>
      </main>

      {/* Floating WhatsApp Button */}
      <a
        data-testid="whatsapp-float"
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs tracking-widest uppercase font-medium pl-4 pr-5 py-3 shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 group"
        aria-label="Chat on WhatsApp"
      >
        <SiWhatsapp className="w-5 h-5 flex-shrink-0" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>

      {/* Footer */}
      <footer className="border-t border-[#d6ddd4] bg-[#1e3d1a] py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div
                className="text-white text-xl tracking-wide mb-1"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontWeight: 600 }}
              >
                Comfort PG
              </div>
              <div className="text-white/50 text-xs uppercase tracking-widest">Bengaluru, Karnataka</div>
            </div>
            <div className="flex items-center gap-3 text-white/70 text-sm">
              <Phone className="w-4 h-4 text-white/50" />
              <a
                data-testid="footer-contact"
                href="tel:+919876543210"
                className="hover:text-white transition-colors"
                style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem" }}
              >
                +91 98765 43210
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-white/30 text-xs text-center tracking-wide">
            © 2026 Comfort PG. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
