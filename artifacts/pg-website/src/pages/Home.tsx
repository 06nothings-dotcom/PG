import { useState } from "react";
import { MapPin, Phone, Users, Wifi, Coffee, Droplets, Zap, Utensils, Shirt, Wind, ShieldCheck, Tv, ChevronDown, ChevronUp, X } from "lucide-react";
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
  "WiFi": <Wifi className="w-4 h-4" />,
  "Meals Included": <Utensils className="w-4 h-4" />,
  "RO Water": <Droplets className="w-4 h-4" />,
  "Power Backup": <Zap className="w-4 h-4" />,
  "Laundry": <Shirt className="w-4 h-4" />,
  "AC": <Wind className="w-4 h-4" />,
  "CCTV Security": <ShieldCheck className="w-4 h-4" />,
  "TV Lounge": <Tv className="w-4 h-4" />,
  "Coffee/Tea": <Coffee className="w-4 h-4" />,
  "Housekeeping": <Coffee className="w-4 h-4" />,
};

const pgs: PG[] = [
  {
    id: 1,
    name: "Comfort PG - Koramangala",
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
    name: "Comfort PG - Near UST",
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
    name: "Comfort PG - Indiranagar",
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
    name: "Comfort PG - Whitefield",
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              data-testid={`lightbox-close-${pg.id}`}
              onClick={() => setLightboxOpen(false)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[hsl(20,15%,10%)] px-4 py-3 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-white/30" />
              <span className="text-white/80 text-sm font-medium truncate">{pg.name} — Room Photos</span>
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
      className="bg-white rounded-2xl border border-[hsl(30,15%,88%)] shadow-[0_4px_24px_0_rgba(0,0,0,0.08)] overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_8px_32px_0_rgba(0,0,0,0.14)] hover:-translate-y-1"
    >
      {/* Card Header */}
      <div className="bg-gradient-to-br from-[hsl(24,95%,53%)] via-[hsl(28,90%,48%)] to-[hsl(20,85%,42%)] p-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-2 right-2 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
          <div className="absolute bottom-0 left-4 w-20 h-20 rounded-full bg-white/15 blur-xl" />
        </div>
        <div className="relative z-10">
          <h2 className="text-white font-bold text-xl mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            {pg.name}
          </h2>
          <div className="flex items-center gap-1.5 text-white/90 text-sm">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="font-medium">{pg.location}</span>
          </div>
          <div className="text-white/70 text-xs mt-0.5 ml-5">{pg.area}</div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col gap-5 flex-1">

        {/* Description */}
        <p className="text-[hsl(20,10%,40%)] text-sm leading-relaxed">
          {pg.description}
        </p>

        {/* Rent / Sharing Options */}
        <div>
          <h3 className="text-[hsl(20,15%,15%)] font-semibold text-sm mb-3 flex items-center gap-2">
            <Users className="w-4 h-4 text-[hsl(24,95%,53%)]" />
            Sharing & Rent
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {pg.sharingOptions.map((option, index) => (
              <div
                key={index}
                data-testid={`rent-option-${pg.id}-${index}`}
                className="bg-[hsl(30,20%,97%)] rounded-xl p-3 border border-[hsl(30,15%,90%)]"
              >
                <div className="text-[hsl(20,10%,45%)] text-xs font-medium mb-1">{option.type}</div>
                <div className="text-[hsl(20,15%,15%)] font-bold text-base">
                  ₹{option.rent.toLocaleString()}
                  <span className="text-xs font-normal text-[hsl(20,10%,50%)]">/mo</span>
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
            className="w-full flex items-center justify-between text-[hsl(20,15%,15%)] font-semibold text-sm mb-2 hover:text-[hsl(24,95%,53%)] transition-colors"
          >
            <span>Amenities ({pg.amenities.length})</span>
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {/* Always show first 4, expand for rest */}
          <div className="flex flex-wrap gap-2">
            {(expanded ? pg.amenities : pg.amenities.slice(0, 4)).map((amenity, index) => (
              <span
                key={index}
                data-testid={`amenity-${pg.id}-${index}`}
                className="inline-flex items-center gap-1.5 bg-[hsl(30,20%,96%)] border border-[hsl(30,15%,88%)] text-[hsl(20,15%,25%)] text-xs font-medium px-3 py-1.5 rounded-full"
              >
                <span className="text-[hsl(24,95%,53%)]">
                  {amenityIcons[amenity] ?? <Wifi className="w-3.5 h-3.5" />}
                </span>
                {amenity}
              </span>
            ))}
            {!expanded && pg.amenities.length > 4 && (
              <span className="inline-flex items-center text-[hsl(24,95%,53%)] text-xs font-semibold px-2 py-1.5 cursor-pointer" onClick={() => setExpanded(true)}>
                +{pg.amenities.length - 4} more
              </span>
            )}
          </div>
        </div>

        {/* Contact */}
        <div className="flex items-center gap-3 bg-[hsl(30,20%,97%)] rounded-xl p-3 border border-[hsl(30,15%,90%)]">
          <div className="w-9 h-9 rounded-full bg-[hsl(24,95%,53%)] flex items-center justify-center flex-shrink-0">
            <Phone className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-xs text-[hsl(20,10%,50%)] font-medium">Call / WhatsApp</div>
            <a
              data-testid={`contact-pg-${pg.id}`}
              href={`tel:${pg.contactNumber.replace(/\s/g, '')}`}
              className="text-[hsl(20,15%,15%)] font-bold text-base hover:text-[hsl(24,95%,53%)] transition-colors"
            >
              {pg.contactNumber}
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-auto">
          <a
            data-testid={`btn-map-${pg.id}`}
            href={pg.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 bg-[hsl(24,95%,53%)] hover:bg-[hsl(24,95%,45%)] text-white font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-md active:scale-95"
          >
            <MapPin className="w-4 h-4" />
            View on Map
          </a>
          {pg.image ? (
            <button
              data-testid={`btn-photos-${pg.id}`}
              onClick={() => setLightboxOpen(true)}
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-[hsl(30,20%,97%)] text-[hsl(20,15%,15%)] border-2 border-[hsl(30,15%,85%)] hover:border-[hsl(24,95%,53%)] font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-md active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-[hsl(30,20%,97%)] text-[hsl(20,15%,15%)] border-2 border-[hsl(30,15%,85%)] hover:border-[hsl(24,95%,53%)] font-semibold text-sm py-3 rounded-xl transition-all duration-200 hover:shadow-md active:scale-95"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    <div className="min-h-screen bg-[hsl(30,20%,97%)]">
      {/* Hero / Header */}
      <header className="bg-white border-b border-[hsl(30,15%,88%)] sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[hsl(24,95%,53%)] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="font-bold text-[hsl(20,15%,15%)] text-lg leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                Comfort PG
              </div>
              <div className="text-[hsl(20,10%,50%)] text-xs">Premium Paying Guests, Bengaluru</div>
            </div>
          </div>
          <a
            data-testid="header-contact"
            href="tel:+919876543210"
            className="flex items-center gap-2 bg-[hsl(24,95%,53%)] hover:bg-[hsl(24,95%,45%)] text-white font-semibold text-sm px-4 py-2 rounded-xl transition-colors"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[hsl(24,95%,53%)] via-[hsl(26,88%,50%)] to-[hsl(20,80%,40%)] py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/8 blur-2xl" />
        </div>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h1 className="text-white font-bold text-4xl md:text-5xl mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Your Home Away From Home
          </h1>
          <p className="text-white/85 text-lg mb-2">
            Premium PG accommodations across 4 prime locations in Bengaluru
          </p>
          <p className="text-white/70 text-base">
            Fully furnished rooms with meals, WiFi, laundry & 24/7 security
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-5 py-2 rounded-full text-sm font-medium">
              4 Locations
            </div>
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-5 py-2 rounded-full text-sm font-medium">
              Starting ₹4,500/mo
            </div>
            <div className="bg-white/20 backdrop-blur-sm border border-white/30 text-white px-5 py-2 rounded-full text-sm font-medium">
              Meals Included
            </div>
          </div>
        </div>
      </section>

      {/* PG Listings */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <h2 className="text-[hsl(20,15%,15%)] font-bold text-3xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
            Our PG Locations
          </h2>
          <p className="text-[hsl(20,10%,45%)] text-base">
            Choose the location that works best for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pgs.map((pg) => (
            <PGCard key={pg.id} pg={pg} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[hsl(30,15%,88%)] py-8 px-4 mt-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[hsl(24,95%,53%)] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="font-bold text-[hsl(20,15%,15%)]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Comfort PG
                </div>
                <div className="text-[hsl(20,10%,50%)] text-xs">Premium Paying Guests, Bengaluru</div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[hsl(20,10%,45%)] text-sm">
              <Phone className="w-4 h-4 text-[hsl(24,95%,53%)]" />
              For enquiries call:
              <a
                data-testid="footer-contact"
                href="tel:+919876543210"
                className="font-semibold text-[hsl(24,95%,53%)] hover:underline"
              >
                +91 98765 43210
              </a>
            </div>
          </div>
          <div className="mt-6 pt-4 border-t border-[hsl(30,15%,90%)] text-center text-[hsl(20,10%,55%)] text-xs">
            © 2026 Comfort PG. All rights reserved. Bengaluru, Karnataka.
          </div>
        </div>
      </footer>
    </div>
  );
}
