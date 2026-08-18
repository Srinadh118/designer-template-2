export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  typology: "Residential" | "Commercial" | "Hospitality" | "Penthouse" | "Modular";
  year: string;
  location: string;
  coordinates: string;
  area: string;
  status: "Built / Completed" | "Under Construction" | "Concept Phase";
  heroImage: string;
  gallery: string[];
  blueprintLayout: {
    room: string;
    dimensions: string;
    area: string;
    description: string;
  }[];
  materials: string[];
  description: string;
  concept: string;
  architecturalNotes: string;
  stats: {
    ceilingHeight: string;
    glazingRatio: string;
    acousticIndex: string;
    energyRating: string;
  };
}

export interface ServiceItem {
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
  timeline: string;
  scale: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  origin: string;
  textureImage: string;
  description: string;
  tactileFeel: string;
  acousticRating: string;
  sustainabilityIndex: string;
  idealApplication: string;
  hexTone: string;
}

export interface StudioConfig {
  name: string;
  code: string;
  estYear: string;
  city: string;
  country: string;
  coordinates: string;
  tagline: string;
  manifesto: string[];
  stats: {
    value: string;
    label: string;
    sublabel: string;
  }[];
  principles: {
    number: string;
    title: string;
    description: string;
  }[];
  contact: {
    email: string;
    phone: string;
    whatsappNumber: string;
    address: string;
    coordinates: string;
    socials: {
      instagram: string;
      archDaily: string;
      behance: string;
      linkedin: string;
    };
  };
  projects: Project[];
  services: ServiceItem[];
  materials: MaterialItem[];
  testimonials: {
    quote: string;
    client: string;
    role: string;
    project: string;
    location: string;
    year: string;
  }[];
}

export const STUDIO_CONFIG: StudioConfig = {
  name: "STUDIO XYZ",
  code: "ARCH / 01",
  estYear: "2018",
  city: "HYDERABAD",
  country: "INDIA",
  coordinates: "17.3850° N, 78.4867° E",
  tagline: "SPACES DESIGNED AROUND HUMAN INTENTION AND MATERIAL PURITY.",
  manifesto: [
    "WE BELIEVE",
    "A SPACE SHOULD NOT",
    "ONLY LOOK GOOD.",
    "IT SHOULD FEEL RIGHT.",
  ],
  stats: [
    { value: "12+", label: "YEARS OF PRACTICE", sublabel: "Research-driven spatial architecture" },
    { value: "160+", label: "BUILT ENVIRONMENTS", sublabel: "Residential, commercial & public" },
    { value: "14", label: "GLOBAL CITIES", sublabel: "Hyderabad • London • Singapore • Mumbai" },
    { value: "28", label: "DESIGN AWARDS", sublabel: "Awwwards • AD100 • Dezeen shortlist" },
  ],
  principles: [
    {
      number: "01",
      title: "RADICAL HONESTY OF MATERIALS",
      description: "We leave raw concrete, unvarnished smoked oak, and honed travertine exposed in their natural state. Material authenticity defines visual permanence.",
    },
    {
      number: "02",
      title: "SOLAR CHOREOGRAPHY & LIGHT DYNAMICS",
      description: "Architecture is the deliberate containment of light. Every window, lightwell, and aperture is aligned to seasonal solar paths.",
    },
    {
      number: "03",
      title: "SPATIAL TENSION & ASYMMETRIC HARMONY",
      description: "We reject symmetrical monotony. High-density functional zones open into expansive double-height voids to create emotional release.",
    },
    {
      number: "04",
      title: "ACOUSTIC DENSITY & TACTILE SILENCE",
      description: "A luxury space is first experienced through silence. We engineer micro-perforated timber, acoustic wools, and sound-absorbing masonry.",
    },
  ],
  contact: {
    email: "inquiries@studioxyz-architecture.com",
    phone: "+91 40 8921 4400",
    whatsappNumber: "919876543210",
    address: "Road No. 36, Jubilee Hills, Hyderabad, Telangana 500033",
    coordinates: "17.4326° N, 78.4071° E",
    socials: {
      instagram: "https://instagram.com/studioxyz",
      archDaily: "https://archdaily.com/studioxyz",
      behance: "https://behance.net/studioxyz",
      linkedin: "https://linkedin.com/company/studioxyz",
    },
  },
  projects: [
    {
      id: "residence-01-monolith",
      index: "01",
      title: "THE MONOLITH HOUSE",
      subtitle: "Cast Concrete & Travertine Sanctuary",
      typology: "Residential",
      year: "2026",
      location: "Jubilee Hills, Hyderabad",
      coordinates: "17.4375° N, 78.3980° E",
      area: "8,500 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 FOYER & REFLECTING POOL", dimensions: "4,200mm × 3,100mm", area: "13.0 SQ.M", description: "Granite threshold with recessed floor uplighting" },
        { room: "02 DOUBLE HEIGHT GALLERY", dimensions: "9,800mm × 6,400mm", area: "62.7 SQ.M", description: "6.8m soaring board-formed concrete ceiling" },
        { room: "03 MONOLITHIC ISLAND KITCHEN", dimensions: "5,600mm × 4,800mm", area: "26.8 SQ.M", description: "Single-slab Nero Marquina quartz island" },
        { room: "04 MASTER SUITE & COURTYARD", dimensions: "7,200mm × 5,500mm", area: "39.6 SQ.M", description: "Private sunken internal Japanese courtyard garden" },
      ],
      materials: ["Board-formed Cast Concrete", "Navona Travertine", "Smoked European Oak", "Fluted Glass Panels", "Black Patinated Steel"],
      description: "An architectural residence anchored by board-formed concrete massing and open courtyards. Designed as a serene urban fortress where morning light slices through brutalist geometries.",
      concept: "Conceived as an architectural carved stone monolith with subtracted voids that allow seasonal sunlight to animate living spaces throughout the diurnal cycle.",
      architecturalNotes: "Utilized self-compacting architectural concrete mixed with local granite aggregates. All window frames are custom concealed profiles set flush with floor screed.",
      stats: {
        ceilingHeight: "6.80 METERS",
        glazingRatio: "42% LOW-E GLASS",
        acousticIndex: "Rw 52 dB RATING",
        energyRating: "GRIHA 5-STAR PASSIVE",
      },
    },
    {
      id: "penthouse-02-aethel",
      index: "02",
      title: "THE AETHEL PENTHOUSE",
      subtitle: "Minimalist High-Rise Sky Residence",
      typology: "Penthouse",
      year: "2026",
      location: "Financial District, Hyderabad",
      coordinates: "17.4190° N, 78.3490° E",
      area: "6,200 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 SKY LIVING SALON", dimensions: "11,200mm × 7,500mm", area: "84.0 SQ.M", description: "Panoramic 270-degree floor-to-ceiling horizon views" },
        { room: "02 WINE & CIGAR ARCHIVE", dimensions: "3,800mm × 3,200mm", area: "12.1 SQ.M", description: "Climate-controlled brass and bronze enclosure" },
        { room: "03 CANTILEVERED BALCONY", dimensions: "8,400mm × 2,800mm", area: "23.5 SQ.M", description: "Seamless basalt stone infinity spillover edge" },
      ],
      materials: ["Silver Mist Marble", "Natural Walnut Millwork", "Brushed Bronze Hardware", "Acoustic Linen Ceilings"],
      description: "Occupying the 48th floor, this sky residence strips away extraneous ornamentation in favor of monolithic marble planes, floor-to-ceiling glazing, and concealed architectural hardware.",
      concept: "A floating gallery above the city where the horizon line becomes the principal piece of art.",
      architecturalNotes: "All HVAC grilles are integrated into 12mm continuous perimeter shadow reveals. Floating floor construction eliminates impact noise from upper sky decks.",
      stats: {
        ceilingHeight: "4.20 METERS",
        glazingRatio: "74% HIGH-SPEC GLASS",
        acousticIndex: "Rw 58 dB RATING",
        energyRating: "LEED PLATINUM INTERIOR",
      },
    },
    {
      id: "office-03-atelier",
      index: "03",
      title: "ATELIER KRONOS HEADQUARTERS",
      subtitle: "Biophilic Tech Venture Studio",
      typology: "Commercial",
      year: "2025",
      location: "Indiranagar, Bangalore",
      coordinates: "12.9784° N, 77.6408° E",
      area: "14,000 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 CENTRAL FORUM & AMPHITHEATRE", dimensions: "14,000mm × 10,000mm", area: "140.0 SQ.M", description: "Stepped birch plywood townhall seating" },
        { room: "02 DEEP WORK PODS", dimensions: "6,000mm × 4,000mm", area: "24.0 SQ.M", description: "Micro-perforated felt acoustic quiet capsules" },
        { room: "03 TACTILE LAB & WORKSHOP", dimensions: "8,500mm × 6,000mm", area: "51.0 SQ.M", description: "Continuous stainless steel prototyping bench" },
      ],
      materials: ["Exposed Microcement", "Baltic Birch Ply", "Perforated Acoustic Felt", "Industrial Raw Steel", "Indoor Lichen Moss"],
      description: "A progressive corporate environment that balances hyper-focused solitary chambers with dramatic communal amphitheaters. Raw materials celebrate unpretentious functionality.",
      concept: "The workplace re-imagined as an open urban workshop, cultivating spontaneous collaboration through layered spatial depth.",
      architecturalNotes: "Custom circadian rhythm lighting system shifts Kelvin temperature from 5500K at 09:00 to 2700K at 18:00 to sustain biological focus.",
      stats: {
        ceilingHeight: "5.10 METERS",
        glazingRatio: "55% DAYLIGHT PENETRATION",
        acousticIndex: "NRC 0.85 SPATIAL CEILING",
        energyRating: "WELL GOLD CERTIFIED",
      },
    },
    {
      id: "villa-04-solis",
      index: "04",
      title: "VILLA SOLIS COURTYARD",
      subtitle: "Climatic Brutalist Villa",
      typology: "Residential",
      year: "2025",
      location: "ECR, Chennai",
      coordinates: "12.8399° N, 80.2472° E",
      area: "11,200 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 CENTRAL RAINWATER COURTYARD", dimensions: "8,000mm × 8,000mm", area: "64.0 SQ.M", description: "Open-sky water catchment with endemic ferns" },
        { room: "02 SUNKEN SEATING LOUNGE", dimensions: "6,200mm × 5,400mm", area: "33.5 SQ.M", description: "Cast-in-place terrazzo conversational pit" },
        { room: "03 OCEAN-FACING LOGGIA", dimensions: "12,000mm × 3,600mm", area: "43.2 SQ.M", description: "Louvered teak shading fins with coastal breeze path" },
      ],
      materials: ["Terracotta Louvers", "Cast Terrazzo", "Reclaimed Teak Wood", "Lime Plaster (Chunam)", "Black Basalt"],
      description: "Engineered specifically for coastal tropical climate. Passive venturi wind corridors cool the living pavilions naturally without mechanical cooling for 8 months of the year.",
      concept: "A contemporary reinterpretation of the traditional Chettinad courtyard house, sculpted with monumental concrete fins and breathing lime plaster.",
      architecturalNotes: "Traditional Chunam lime plaster finish hand-burnished with egg whites and river shells, creating a velvety self-cooling thermal wall envelope.",
      stats: {
        ceilingHeight: "4.80 METERS",
        glazingRatio: "30% DEEP SHADED OPENINGS",
        acousticIndex: "Rw 48 dB RATING",
        energyRating: "NET-ZERO PASSIVE SOLAR",
      },
    },
    {
      id: "hospitality-05-umbra",
      index: "05",
      title: "UMBRA RESTAURANT & BAR",
      subtitle: "Atmospheric Shadow Dining",
      typology: "Hospitality",
      year: "2024",
      location: "Bandra West, Mumbai",
      coordinates: "19.0596° N, 72.8295° E",
      area: "4,500 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 MONOLITHIC BRASS COCKTAIL BAR", dimensions: "9,000mm × 3,200mm", area: "28.8 SQ.M", description: "Seamless 9-meter curved hand-beaten brass counter" },
        { room: "02 CAVERNOUS DINING VAULT", dimensions: "12,500mm × 8,000mm", area: "100.0 SQ.M", description: "Charred Shou Sugi Ban timber clad barrel vault" },
        { room: "03 SOMMELIER TASTING CELLAR", dimensions: "4,500mm × 3,500mm", area: "15.7 SQ.M", description: "Temperature locked volcanic stone tasting chamber" },
      ],
      materials: ["Charred Cedar (Shou Sugi Ban)", "Beaten Unlacquered Brass", "Volcanic Basalt", "Dark Amber Glass", "Acoustic Velvet"],
      description: "An homage to Japanese Tanizaki aesthetics ('In Praise of Shadows'). Low-key spotlighting, blackened timber, and glistening aged brass evoke mystery and quiet culinary theater.",
      concept: "Chiaroscuro architecture: creating intimate dining sanctuary where darkness is sculpted with precise pinpoint illumination.",
      architecturalNotes: "No direct downward glare in any seat; all tables lit with narrow 8-degree recessed optical beam spots focused strictly on the culinary presentations.",
      stats: {
        ceilingHeight: "3.90 METERS",
        glazingRatio: "15% INTIMATE SCREENING",
        acousticIndex: "NRC 0.90 ABSORPTION",
        energyRating: "LIGHTING LOAD 4.2 W/M²",
      },
    },
    {
      id: "modular-06-nexus",
      index: "06",
      title: "NEXUS CUBIC RESIDENCE",
      subtitle: "Prefabricated Modular Steel Architecture",
      typology: "Modular",
      year: "2024",
      location: "Gachibowli, Hyderabad",
      coordinates: "17.4401° N, 78.3489° E",
      area: "5,400 SQ.FT",
      status: "Built / Completed",
      heroImage: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=2000&auto=format&fit=crop",
      gallery: [
        "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=1600&auto=format&fit=crop",
      ],
      blueprintLayout: [
        { room: "01 CANTILEVERED WORK-STUDIO", dimensions: "6,000mm × 3,600mm", area: "21.6 SQ.M", description: "Floating structural steel truss over reflecting garden" },
        { room: "02 MODULAR KITCHEN & PANTRY", dimensions: "5,200mm × 4,400mm", area: "22.8 SQ.M", description: "Precision CNC milled aluminum modular carcass" },
        { room: "03 ROOFTOP ASTRONOMY TERRACE", dimensions: "8,000mm × 6,000mm", area: "48.0 SQ.M", description: "Perforated steel decking with integrated fire pit" },
      ],
      materials: ["Structural Corten Steel", "Anodized Black Aluminum", "Cast Polished Terrazzo", "Smart Switchable Glass"],
      description: "A precision-engineered modular home manufactured off-site in precision CNC jigs and assembled in 14 days on site. Extreme minimalism meets computational fabrication.",
      concept: "Demountable luxury: high-performance architecture built on a rigorous 1200mm structural grid module.",
      architecturalNotes: "Thermal break structural steel connections eliminate cold-bridging. 100% of internal joinery is modular and demountable for future spatial reconfigurations.",
      stats: {
        ceilingHeight: "3.60 METERS",
        glazingRatio: "60% SMART ELECTROCHROMIC",
        acousticIndex: "Rw 54 dB RATING",
        energyRating: "IGBC PLATINUM PREFAB",
      },
    },
  ],
  services: [
    {
      number: "01",
      title: "RESIDENTIAL ARCHITECTURE",
      category: "Private Mansions • Sky Penthouses • Coastal Villas",
      tagline: "Total architectural and interior orchestration for bespoke private residences.",
      description: "From concept masterplanning and structural massing to custom furniture joinery and curated art placement. We design homes that serve as timeless sanctuaries.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      deliverables: ["Architectural Space Planning", "Structural Coordination", "Bespoke Millwork Design", "Lighting & Acoustic Design", "Material Procurement & Supervision"],
      timeline: "6 – 14 MONTHS",
      scale: "4,000 – 25,000 SQ.FT",
    },
    {
      number: "02",
      title: "COMMERCIAL HEADQUARTERS",
      category: "Tech Campuses • Creative Studios • Executive Suites",
      tagline: "High-performance spatial ecosystems engineered for innovation and mental clarity.",
      description: "Workplaces that embody organizational culture through biophilic design, acoustic micro-zoning, and flexible modular assembly for evolving high-growth teams.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
      deliverables: ["Spatial Workflow Mapping", "Acoustic Engineering", "Modular Systems Integration", "Brand Architecture", "Turnkey Build Management"],
      timeline: "4 – 10 MONTHS",
      scale: "10,000 – 80,000 SQ.FT",
    },
    {
      number: "03",
      title: "LUXURY HOSPITALITY & DINING",
      category: "Boutique Hotels • Michelin-Grade Dining • Private Member Clubs",
      tagline: "Immersive sensory landscapes built around culinary ritual and experiential drama.",
      description: "We craft atmospheric hospitality spaces that command cultural relevance and guest loyalty through choreographed lighting, tactile materiality, and flawless circulation.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
      deliverables: ["Experiential Concept Narratives", "Bar & Kitchen Ergonomics", "Atmospheric Lighting Control", "Custom Hospitality Joinery", "Operational Flow Design"],
      timeline: "5 – 12 MONTHS",
      scale: "3,500 – 40,000 SQ.FT",
    },
    {
      number: "04",
      title: "BESPOKE MODULAR KITCHENS",
      category: "Culinary Laboratories • Hidden Pantries • Wine Archives",
      tagline: "Swiss-grade culinary precision wrapped in monolithic stone and smoked oak.",
      description: "Architectural kitchens engineered to the millimeter with Blum/Grass mechanical systems, concealed induction hobs, and integrated architectural extractor reveals.",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1200&auto=format&fit=crop",
      deliverables: ["Precision CNC Millwork", "Integrated Appliance Engineering", "Stone Fabrication Specs", "Ergonomic Layout Studies", "White-Glove Installation"],
      timeline: "2 – 4 MONTHS",
      scale: "300 – 1,500 SQ.FT",
    },
    {
      number: "05",
      title: "TURNKEY ARCHITECTURAL DELIVERY",
      category: "Full Execution • Material Sourcing • On-Site Quality Control",
      tagline: "Single-point accountability from the first 2D CAD blueprint to the handover keys.",
      description: "Complete design-build execution eliminating contractor misalignment. Every detail is supervised by our senior architects to ensure flawless build accuracy.",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200&auto=format&fit=crop",
      deliverables: ["Contractor Management", "Daily 4K Site Photologs", "Budget & Schedule Locking", "Snag-Free Quality Audit", "Comprehensive 5-Year Warranty"],
      timeline: "END-TO-END",
      scale: "ALL PROJECT SCALES",
    },
  ],
  materials: [
    {
      id: "travertine",
      name: "NAVONA TRAVERTINE",
      origin: "Tivoli Quarries, Italy",
      textureImage: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?q=80&w=1200&auto=format&fit=crop",
      description: "Porous sedimentary limestone with horizontal warm striations. Filled with transparent resin and honed to a matte velvet surface.",
      tactileFeel: "Cool, porous, velvety, timeless warmth",
      acousticRating: "Moderate sound reflection / Solid density",
      sustainabilityIndex: "100% natural, carbon-stable, 100+ year durability",
      idealApplication: "Monolithic bathroom vanities, double-height feature walls, flooring",
      hexTone: "#D7CFC2",
    },
    {
      id: "smoked-oak",
      name: "FUMED SMOKED OAK",
      origin: "Spessart Forest, Germany",
      textureImage: "https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?q=80&w=1200&auto=format&fit=crop",
      description: "Ammonia-fumed European white oak with deep chocolate undertones and open grain texture that absorbs ambient light.",
      tactileFeel: "Deep organic wood grain, natural oil finish",
      acousticRating: "High acoustic absorption when micro-slotted",
      sustainabilityIndex: "FSC Certified sustainable forest harvesting",
      idealApplication: "Full-height concealed architectural doors, wall panelling, bespoke wardrobes",
      hexTone: "#3A2E24",
    },
    {
      id: "brushed-steel",
      name: "PATINATED BLACK STEEL",
      origin: "Duisburg, Germany",
      textureImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=1200&auto=format&fit=crop",
      description: "Cold-rolled structural steel acid-etched to a deep charcoal gunmetal patina, sealed with microcrystalline beeswax.",
      tactileFeel: "Heavy, industrial, smooth, tactile resistance",
      acousticRating: "Zero porosity, high mass damping",
      sustainabilityIndex: "100% recyclable infinitely without degradation",
      idealApplication: "Cantilevered staircases, pivot door frames, fireplace mantels",
      hexTone: "#1D1E22",
    },
    {
      id: "fluted-glass",
      name: "ARCHITECTURAL FLUTED GLASS",
      origin: "Venice, Italy",
      textureImage: "https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=1200&auto=format&fit=crop",
      description: "Low-iron reeded glass with 12mm rhythmic vertical ribs that refract and soften light while preserving spatial privacy.",
      tactileFeel: "Rhythmic fluting, crisp glass edge, light scattering",
      acousticRating: "Rw 36 dB acoustic partition rating",
      sustainabilityIndex: "100% recyclable mineral glass",
      idealApplication: "Shower enclosures, room dividing sliding partitions, backlit wine displays",
      hexTone: "#C5D1D2",
    },
    {
      id: "raw-concrete",
      name: "BOARD-FORMED CONCRETE",
      origin: "Cast On-Site, Hyderabad",
      textureImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop",
      description: "Architectural concrete cast against rough-sawn pine boards, capturing knots, wood grain, and tactile relief lines in stone.",
      tactileFeel: "Rough timber wood grain fossilized in stone",
      acousticRating: "High thermal mass and sound transmission barrier",
      sustainabilityIndex: "Incorporates 30% slag fly-ash cement reduction",
      idealApplication: "Structural envelope walls, outdoor loggias, brutalist cantilever roofs",
      hexTone: "#8B8D8F",
    },
    {
      id: "linen",
      name: "BELGIAN ACOUSTIC LINEN",
      origin: "Flanders, Belgium",
      textureImage: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=1200&auto=format&fit=crop",
      description: "Heavy-weight organic flax linen with raw slub texture, backed with recycled acoustic wool padding for silent luxury.",
      tactileFeel: "Soft, earthy, textured, tactile comfort",
      acousticRating: "NRC 0.80 high frequency sound absorption",
      sustainabilityIndex: "Biodegradable, zero pesticide crop, OEKO-TEX certified",
      idealApplication: "Master suite headboard walls, home theater acoustic baffles, ceiling panels",
      hexTone: "#D9D0C1",
    },
  ],
  testimonials: [
    {
      quote: "THE RESIDENCE DOES NOT SIMPLY ACCOMMODATE OUR FAMILY; IT CALMS US. EVERY MORNING AT 07:15, SUNLIGHT REACHES THE INTERNAL COURTYARD EXACTLY AS PROMISED IN THE 3D SOLAR SIMULATION.",
      client: "Vikram & Ananya Reddy",
      role: "Tech Founders & Art Collectors",
      project: "The Monolith House",
      location: "Jubilee Hills, Hyderabad",
      year: "2026",
    },
    {
      quote: "STUDIO XYZ UNDERSTANDS ARCHITECTURAL WEIGHT. THEY STRIPPED AWAY EVERY LUXURY CLICHÉ AND GAVE US A PENTHOUSE THAT FEELS CLOSER TO A PRIVATE ART FOUNDATION IN ZURICH.",
      client: "Aditya Singhania",
      role: "Managing Director, Solis Capital",
      project: "The Aethel Penthouse",
      location: "Financial District, Hyderabad",
      year: "2026",
    },
    {
      quote: "OUR TEAM PRODUCTIVITY AND RETENTION SKYROCKETED AFTER MOVING INTO THE INDIRANAGAR HQ. THE ACOUSTIC SILENCE AND MATERIAL HONESTY ARE UNRIVALED IN BANGALORE.",
      client: "Radhika Mehra",
      role: "CEO, Kronos Ventures",
      project: "Atelier Kronos HQ",
      location: "Indiranagar, Bangalore",
      year: "2025",
    },
  ],
};
