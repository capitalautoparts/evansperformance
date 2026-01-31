export interface LocationServiceFAQ {
  question: string;
  answer: string;
}

export interface LocationServiceData {
  serviceSlug: string;
  locationSlug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  localIntro: string;
  faqs: LocationServiceFAQ[];
}

// Priority services for location-specific pages
export const priorityServices = [
  "diesel-repair",
  "powerstroke-performance",
  "general-auto-repair",
  "brake-service",
  "custom-paint-bodywork",
  "vehicle-restoration",
];

// Priority locations for location-specific service pages
export const priorityLocations = [
  "winchester",
  "morrisburg",
  "chesterville",
  "iroquois",
  "long-sault",
  "finch",
  "alexandria",
  "lancaster",
  "maxville",
  "williamstown",
  "embrun",
];

export const locationServices: Record<string, LocationServiceData> = {
  // ========================================
  // DIESEL REPAIR + LOCATIONS
  // ========================================
  "diesel-repair-winchester": {
    serviceSlug: "diesel-repair",
    locationSlug: "winchester",
    metaTitle: "Diesel Repair in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Expert diesel truck repair in Winchester. Powerstroke, Cummins & Duramax specialists. Diagnostics, injectors, turbos & more. Call (613) 265-2418.",
    h1: "Diesel Repair Services in Winchester, Ontario",
    localIntro:
      "When your diesel truck needs repair in Winchester, Evan's Performance delivers expert service from our nearby Chesterville facility. We specialize in Powerstroke, Cummins, and Duramax diesel platforms, providing everything from routine maintenance to complex diagnostics and major repairs. Winchester's farming community depends on diesel trucks, and we keep them running reliably. Our technicians understand diesel systems inside and out — injectors, turbos, exhaust systems, and more.",
    faqs: [
      {
        question: "What diesel brands do you service for Winchester customers?",
        answer:
          "We service all major diesel platforms including Ford Powerstroke, Dodge/Ram Cummins, GM Duramax, and other diesel engines. Powerstroke is our particular specialty.",
      },
      {
        question: "Can you diagnose diesel engine problems?",
        answer:
          "Yes, we have professional diagnostic equipment for diesel engines. We can read codes, perform injector tests, check turbo performance, and identify issues accurately.",
      },
      {
        question: "Do you do diesel performance upgrades?",
        answer:
          "Yes, we offer performance tuning, exhaust upgrades, and other modifications for diesel trucks. We can discuss your goals and recommend appropriate upgrades.",
      },
      {
        question: "How quickly can you service my diesel truck?",
        answer:
          "Scheduling depends on the work needed. Routine services are typically booked within a few days. For urgent issues, call us at (613) 265-2418 and we'll do our best to accommodate you.",
      },
    ],
  },

  "diesel-repair-morrisburg": {
    serviceSlug: "diesel-repair",
    locationSlug: "morrisburg",
    metaTitle: "Diesel Repair in Morrisburg, Ontario | Evan's Performance",
    metaDescription:
      "Morrisburg diesel truck repair from local experts. Powerstroke, Cummins & Duramax service. South Dundas diesel specialists. (613) 265-2418.",
    h1: "Diesel Repair Services in Morrisburg, Ontario",
    localIntro:
      "Morrisburg and South Dundas truck owners trust Evan's Performance for expert diesel repair. Our Chesterville shop specializes in Powerstroke, Cummins, and Duramax diesel platforms. Whether you're dealing with injector issues, turbo problems, exhaust system concerns, or need routine diesel maintenance, our experienced technicians diagnose and fix diesel problems efficiently. Many South Dundas farmers and truck owners drive to our shop for diesel expertise you won't find at general repair shops.",
    faqs: [
      {
        question: "Do you specialize in diesel trucks for Morrisburg customers?",
        answer:
          "Yes, diesel repair is one of our core specialties. We service Powerstroke, Cummins, Duramax, and other diesel platforms with expert knowledge and proper equipment.",
      },
      {
        question: "Can you work on my diesel truck's fuel system?",
        answer:
          "Yes, we service diesel fuel systems including injectors, high-pressure fuel pumps, fuel filters, and fuel system diagnostics. Fuel system work requires specialized knowledge and we have it.",
      },
      {
        question: "How far is your shop from Morrisburg?",
        answer:
          "Our Chesterville shop is about 25 minutes from Morrisburg. Many South Dundas diesel truck owners make the drive for our specialized expertise.",
      },
      {
        question: "Do you offer diesel maintenance programs?",
        answer:
          "Yes, we can set up maintenance schedules for diesel trucks including oil changes with proper diesel-rated oils, fuel filter changes, and regular inspections to prevent costly problems.",
      },
    ],
  },

  "diesel-repair-chesterville": {
    serviceSlug: "diesel-repair",
    locationSlug: "chesterville",
    metaTitle: "Diesel Repair in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville's diesel repair specialists. Powerstroke, Cummins & Duramax service at our purpose-built facility. Expert diagnostics. (613) 265-2418.",
    h1: "Diesel Repair Services in Chesterville, Ontario",
    localIntro:
      "Evan's Performance is Chesterville's home for expert diesel repair. Our purpose-built facility features dedicated diesel service bays with the equipment needed to diagnose and repair modern diesel engines. Powerstroke is our heritage, but we service all diesel platforms — Cummins, Duramax, and more. From injector replacement and turbo service to routine diesel maintenance, Chesterville truck owners get expert diesel care right in their community.",
    faqs: [
      {
        question: "Why is Evan's Performance the best choice for diesel repair in Chesterville?",
        answer:
          "We built our reputation on Powerstroke diesel expertise. Our purpose-built facility has dedicated diesel bays and diagnostic equipment. You're getting specialist-level diesel service from a local shop.",
      },
      {
        question: "What diesel services do you offer in Chesterville?",
        answer:
          "Complete diesel service: diagnostics, injector testing and replacement, turbo service, exhaust system work, fuel system service, oil changes with proper diesel oils, and performance upgrades.",
      },
      {
        question: "Can you do Powerstroke performance work?",
        answer:
          "Absolutely — Powerstroke performance is in our name. Tuning, exhaust, intake, and other upgrades to get more from your diesel truck.",
      },
      {
        question: "How do I schedule diesel service?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca. We'll discuss your diesel needs and schedule an appointment.",
      },
    ],
  },

  "diesel-repair-iroquois": {
    serviceSlug: "diesel-repair",
    locationSlug: "iroquois",
    metaTitle: "Diesel Repair in Iroquois, Ontario | Evan's Performance",
    metaDescription:
      "Iroquois diesel truck repair from specialists. Powerstroke, Cummins & Duramax. Expert diagnostics and service. (613) 265-2418.",
    h1: "Diesel Repair Services in Iroquois, Ontario",
    localIntro:
      "Iroquois and South Dundas diesel truck owners count on Evan's Performance for expert repair service. Our Chesterville facility specializes in all diesel platforms — Powerstroke, Cummins, Duramax, and more. Whether it's injector problems, turbo issues, or routine maintenance, our diesel expertise keeps your truck running strong.",
    faqs: [
      {
        question: "Do you work on all diesel truck brands?",
        answer: "Yes — Powerstroke, Cummins, Duramax, and other diesel platforms. Powerstroke is our specialty, but we're expert with all diesels.",
      },
      {
        question: "Can you diagnose check engine lights on diesel trucks?",
        answer: "Yes, we have professional diesel diagnostic equipment to identify and resolve issues quickly and accurately.",
      },
      {
        question: "Do you stock diesel parts?",
        answer: "We maintain common diesel parts and have excellent supplier relationships for quick parts sourcing when needed.",
      },
      {
        question: "How do I book diesel service from Iroquois?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  // ========================================
  // POWERSTROKE PERFORMANCE + LOCATIONS
  // ========================================
  "powerstroke-performance-winchester": {
    serviceSlug: "powerstroke-performance",
    locationSlug: "winchester",
    metaTitle: "Powerstroke Performance in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester Powerstroke performance specialists. Tuning, exhaust, intake & power upgrades for Ford diesel trucks. (613) 265-2418.",
    h1: "Powerstroke Performance Services in Winchester, Ontario",
    localIntro:
      "Winchester Powerstroke owners: get the performance you want from your Ford diesel at Evan's Performance. From tuning and exhaust upgrades to intake systems and more, we help you get the most from your Powerstroke. Our technicians live and breathe Ford diesel — it's our heritage and our passion. Visit our Chesterville facility for expert Powerstroke performance work.",
    faqs: [
      {
        question: "What Powerstroke performance services do you offer?",
        answer: "Tuning, exhaust systems, intake upgrades, turbo upgrades, and other performance modifications. We work on all Powerstroke generations.",
      },
      {
        question: "Will performance mods void my warranty?",
        answer: "We can discuss which modifications may affect warranty coverage and help you make informed decisions based on your truck and goals.",
      },
      {
        question: "Can you increase my Powerstroke's towing capacity?",
        answer: "Performance tuning and upgrades can improve power and torque for better towing. We'll discuss your needs and recommend appropriate upgrades.",
      },
      {
        question: "How do I get started?",
        answer: "Call (613) 265-2418 to discuss your Powerstroke goals. We'll recommend the right upgrades for your truck and budget.",
      },
    ],
  },

  "powerstroke-performance-chesterville": {
    serviceSlug: "powerstroke-performance",
    locationSlug: "chesterville",
    metaTitle: "Powerstroke Performance in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville's Powerstroke performance headquarters. Tuning, exhaust, intake & power upgrades at our purpose-built facility. (613) 265-2418.",
    h1: "Powerstroke Performance Services in Chesterville, Ontario",
    localIntro:
      "Evan's Performance in Chesterville is the region's Powerstroke performance headquarters. Our purpose-built facility is equipped for everything from basic tuning to full performance builds. We work on all Powerstroke generations and understand these engines at a deep level. If you want more power, better towing, or just a better driving experience from your Ford diesel, come see us.",
    faqs: [
      {
        question: "Why choose Evan's Performance for Powerstroke work?",
        answer: "Powerstroke is our heritage — it's in our name. We have deep expertise with all Powerstroke generations, proper diagnostic equipment, and a purpose-built facility.",
      },
      {
        question: "What Powerstroke generations do you work on?",
        answer: "All of them — from 7.3L and 6.0L to 6.4L, 6.7L, and beyond. Each generation has its characteristics and we know them all.",
      },
      {
        question: "Can you fix known Powerstroke issues?",
        answer: "Yes, we're familiar with common issues across all Powerstroke generations — 6.0L EGR and head bolts, 6.4L DPF issues, 6.7L turbo concerns — and know the right solutions.",
      },
      {
        question: "How do I schedule Powerstroke work?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  // ========================================
  // GENERAL AUTO REPAIR + LOCATIONS
  // ========================================
  "general-auto-repair-winchester": {
    serviceSlug: "general-auto-repair",
    locationSlug: "winchester",
    metaTitle: "Auto Repair in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester general auto repair. Oil changes, diagnostics, engine repair & more for all makes and models. Honest pricing. (613) 265-2418.",
    h1: "General Auto Repair in Winchester, Ontario",
    localIntro:
      "Evan's Performance provides complete general auto repair for Winchester vehicle owners. From routine oil changes and fluid services to engine diagnostics and major repairs, our skilled technicians handle it all. We service all makes and models at our Chesterville facility, providing the honest, quality service Winchester drivers deserve.",
    faqs: [
      {
        question: "What general auto repair services do you offer for Winchester?",
        answer: "Oil changes, engine diagnostics, brake service, suspension work, exhaust repair, fluid services, belt and hose replacement, and more. We're a full-service auto repair shop.",
      },
      {
        question: "Do you work on all vehicle makes?",
        answer: "Yes — domestic and import, gas and diesel. All makes and models welcome.",
      },
      {
        question: "Do you provide estimates?",
        answer: "Always. We diagnose, explain, and quote before starting any work.",
      },
      {
        question: "How do I book service?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "general-auto-repair-morrisburg": {
    serviceSlug: "general-auto-repair",
    locationSlug: "morrisburg",
    metaTitle: "Auto Repair in Morrisburg, Ontario | Evan's Performance",
    metaDescription:
      "Morrisburg general auto repair. All makes and models serviced. Oil changes, diagnostics, engine work & more. (613) 265-2418.",
    h1: "General Auto Repair in Morrisburg, Ontario",
    localIntro:
      "Morrisburg vehicle owners trust Evan's Performance for reliable general auto repair. Our Chesterville shop services all makes and models with honest diagnosis and quality workmanship. From routine maintenance to complex repairs, we keep Morrisburg vehicles running safely and reliably.",
    faqs: [
      {
        question: "What vehicles do you service for Morrisburg customers?",
        answer: "All makes and models — cars, trucks, SUVs, gas and diesel. We're a full-service auto repair shop.",
      },
      {
        question: "Do you do routine maintenance?",
        answer: "Yes — oil changes, fluid services, brake inspections, filter replacements, and all scheduled maintenance items.",
      },
      {
        question: "How far is your shop from Morrisburg?",
        answer: "About 25 minutes via Highway 43. Many South Dundas customers find the drive worthwhile.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "general-auto-repair-chesterville": {
    serviceSlug: "general-auto-repair",
    locationSlug: "chesterville",
    metaTitle: "Auto Repair in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville's full-service auto repair shop. All makes, all models. Oil changes, diagnostics, engine work & more at our purpose-built facility. (613) 265-2418.",
    h1: "General Auto Repair in Chesterville, Ontario",
    localIntro:
      "Evan's Performance is Chesterville's hometown auto repair shop. Our purpose-built facility handles everything from oil changes to engine rebuilds. We service all makes and models with the same attention to quality and honest pricing. Chesterville drivers enjoy the convenience of having a full-service shop right in their community.",
    faqs: [
      {
        question: "What general services do you offer in Chesterville?",
        answer: "Complete auto repair: oil changes, diagnostics, engine work, suspension, exhaust, brakes, fluid services, and more. If it's on a vehicle, we can fix it.",
      },
      {
        question: "Do you work on imports?",
        answer: "Yes, we service domestic and import vehicles — all makes and models.",
      },
      {
        question: "Do you offer maintenance packages?",
        answer: "We can set up scheduled maintenance for your vehicle based on manufacturer recommendations and your driving habits.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "general-auto-repair-iroquois": {
    serviceSlug: "general-auto-repair",
    locationSlug: "iroquois",
    metaTitle: "Auto Repair in Iroquois, Ontario | Evan's Performance",
    metaDescription:
      "Iroquois general auto repair. All makes serviced with honest pricing. Oil changes, diagnostics & more. (613) 265-2418.",
    h1: "General Auto Repair in Iroquois, Ontario",
    localIntro:
      "Iroquois vehicle owners count on Evan's Performance for honest, quality auto repair. Our Chesterville shop services all makes and models — routine maintenance, diagnostics, and major repairs. We keep South Dundas vehicles running reliably.",
    faqs: [
      {
        question: "Do you service all vehicle types?",
        answer: "Yes — cars, trucks, SUVs, gas and diesel. All makes and models.",
      },
      {
        question: "Do you provide quotes?",
        answer: "Always — clear diagnosis and quote before any work.",
      },
      {
        question: "Can you do engine diagnostics?",
        answer: "Yes, we have professional diagnostic equipment for all vehicle types.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  // ========================================
  // BRAKE SERVICE + LOCATIONS
  // ========================================
  "brake-service-winchester": {
    serviceSlug: "brake-service",
    locationSlug: "winchester",
    metaTitle: "Brake Service in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester brake repair and service. Pads, rotors, calipers & complete brake systems for all vehicles. Safe stops guaranteed. (613) 265-2418.",
    h1: "Brake Service in Winchester, Ontario",
    localIntro:
      "Your brakes are your most important safety system. Evan's Performance provides complete brake service for Winchester vehicle owners — pads, rotors, calipers, brake lines, and complete system diagnosis. Whether you're hearing squealing, feeling vibration, or just due for an inspection, our technicians ensure your brakes are safe and reliable.",
    faqs: [
      {
        question: "What brake services do you offer?",
        answer: "Complete brake service: pad replacement, rotor resurfacing or replacement, caliper service, brake line repair, brake fluid flush, and full system diagnosis.",
      },
      {
        question: "How do I know if my brakes need service?",
        answer: "Warning signs include squealing, grinding, vibration when braking, longer stopping distances, or a soft brake pedal. If you notice any of these, get your brakes checked.",
      },
      {
        question: "Do you service brakes on trucks and cars?",
        answer: "Yes, we service brakes on all vehicle types — cars, trucks, SUVs, and diesel trucks.",
      },
      {
        question: "How do I schedule brake service?",
        answer: "Call (613) 265-2418 to book your brake inspection or service.",
      },
    ],
  },

  "brake-service-chesterville": {
    serviceSlug: "brake-service",
    locationSlug: "chesterville",
    metaTitle: "Brake Service in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville brake repair. Pads, rotors & complete brake systems at our local facility. All vehicles serviced. (613) 265-2418.",
    h1: "Brake Service in Chesterville, Ontario",
    localIntro:
      "Evan's Performance provides expert brake service right here in Chesterville. From routine pad replacement to complete brake system overhauls, our technicians ensure your vehicle stops safely. We service brakes on all makes and models, including heavy-duty truck brake systems.",
    faqs: [
      {
        question: "How often should I get my brakes inspected?",
        answer: "We recommend brake inspections at least once a year or whenever you notice changes in braking performance. Trucks that tow frequently should be checked more often.",
      },
      {
        question: "Do you use quality brake parts?",
        answer: "Yes, we use quality parts from trusted suppliers. We can discuss options that balance performance and budget for your specific vehicle.",
      },
      {
        question: "Can you service heavy-duty truck brakes?",
        answer: "Yes, we service brakes on light-duty, medium-duty, and heavy-duty trucks including diesel trucks.",
      },
      {
        question: "How do I book brake service?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "brake-service-morrisburg": {
    serviceSlug: "brake-service",
    locationSlug: "morrisburg",
    metaTitle: "Brake Service in Morrisburg, Ontario | Evan's Performance",
    metaDescription:
      "Morrisburg brake repair. Pads, rotors & complete brake service for all vehicles. Safe, reliable stops. (613) 265-2418.",
    h1: "Brake Service in Morrisburg, Ontario",
    localIntro:
      "Morrisburg drivers trust Evan's Performance for reliable brake service. Our Chesterville shop handles everything from pad replacement to complete brake overhauls on all vehicle types.",
    faqs: [
      {
        question: "Do you service brakes on all vehicles?",
        answer: "Yes — cars, trucks, SUVs, and diesel trucks. All makes and models.",
      },
      {
        question: "What does brake service include?",
        answer: "Inspection, pad replacement, rotor service, caliper repair, brake fluid flush, and line repair as needed.",
      },
      {
        question: "How do I know when I need brakes?",
        answer: "Squealing, grinding, vibration, longer stopping distances, or soft pedal. When in doubt, get them inspected.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "brake-service-iroquois": {
    serviceSlug: "brake-service",
    locationSlug: "iroquois",
    metaTitle: "Brake Service in Iroquois, Ontario | Evan's Performance",
    metaDescription:
      "Iroquois brake repair and service. All vehicles, quality parts, fair pricing. (613) 265-2418.",
    h1: "Brake Service in Iroquois, Ontario",
    localIntro:
      "Evan's Performance provides brake service for Iroquois vehicle owners. Complete brake diagnosis and repair for all makes and models at our Chesterville facility.",
    faqs: [
      {
        question: "Do you service truck brakes?",
        answer: "Yes, including heavy-duty diesel truck brakes.",
      },
      {
        question: "Do you provide brake estimates?",
        answer: "Always — we inspect and quote before starting any work.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  // ========================================
  // CUSTOM PAINT & BODYWORK + LOCATIONS
  // ========================================
  "custom-paint-bodywork-winchester": {
    serviceSlug: "custom-paint-bodywork",
    locationSlug: "winchester",
    metaTitle: "Custom Paint & Bodywork in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester custom auto paint and bodywork. Professional paint booth, collision repair, custom colors & restoration finishes. (613) 265-2418.",
    h1: "Custom Paint & Bodywork in Winchester, Ontario",
    localIntro:
      "Evan's Performance offers professional custom paint and bodywork for Winchester vehicle owners. Our purpose-built Chesterville facility includes a professional downdraft paint booth for flawless finishes. Whether you need collision repair, custom colors, restoration paint, or rust repair, our skilled team delivers show-quality results.",
    faqs: [
      {
        question: "What paint services do you offer?",
        answer: "Collision repair and refinishing, custom colors, multi-stage finishes, restoration-quality paint, rust repair and prevention, and color matching.",
      },
      {
        question: "Do you have a professional paint booth?",
        answer: "Yes, our purpose-built facility features a professional downdraft paint booth for dust-free, high-quality finishes.",
      },
      {
        question: "Can you match my vehicle's original color?",
        answer: "Yes, we do precise color matching for repairs and panels to ensure seamless results.",
      },
      {
        question: "How do I get a paint estimate?",
        answer: "Call (613) 265-2418 or bring your vehicle in for an assessment. We'll discuss your goals and provide a clear quote.",
      },
    ],
  },

  "custom-paint-bodywork-chesterville": {
    serviceSlug: "custom-paint-bodywork",
    locationSlug: "chesterville",
    metaTitle: "Custom Paint & Bodywork in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville's custom paint specialists. Professional paint booth, collision repair, custom finishes & restoration. (613) 265-2418.",
    h1: "Custom Paint & Bodywork in Chesterville, Ontario",
    localIntro:
      "Evan's Performance in Chesterville features a professional downdraft paint booth — one of the region's best facilities for automotive paint work. From collision repair to custom show-quality finishes and complete restoration paint, our team delivers exceptional results. Chesterville drivers have this capability right in their community.",
    faqs: [
      {
        question: "What makes your paint booth special?",
        answer: "Our professional downdraft booth provides a controlled, dust-free environment for flawless paint application. It's a significant investment that shows in the quality of our finishes.",
      },
      {
        question: "Do you do collision repair?",
        answer: "Yes — bodywork, panel repair, and professional refinishing to restore your vehicle to pre-collision condition.",
      },
      {
        question: "Can you do custom paint jobs?",
        answer: "Absolutely — custom colors, multi-stage finishes, stripes, and show-quality work. If you can envision it, we can paint it.",
      },
      {
        question: "How do I schedule paint work?",
        answer: "Call (613) 265-2418 for a consultation and estimate.",
      },
    ],
  },

  // ========================================
  // VEHICLE RESTORATION + LOCATIONS
  // ========================================
  "vehicle-restoration-winchester": {
    serviceSlug: "vehicle-restoration",
    locationSlug: "winchester",
    metaTitle: "Vehicle Restoration in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester vehicle restoration. Classic trucks, vintage cars & project vehicles restored with care. Professional paint booth. (613) 265-2418.",
    h1: "Vehicle Restoration Services in Winchester, Ontario",
    localIntro:
      "Evan's Performance brings vehicles back to life for Winchester enthusiasts. Our Chesterville facility with professional paint booth is equipped for complete restorations — from mechanical rebuilds to bodywork and show-quality paint. Whether it's a classic truck, vintage car, or a project vehicle, our team has the skills and passion to do it right.",
    faqs: [
      {
        question: "What types of vehicles do you restore?",
        answer: "Classic trucks, vintage cars, muscle cars, and project vehicles of all types. If you're passionate about it, we'll restore it with care.",
      },
      {
        question: "Do you do complete restorations?",
        answer: "Yes — mechanical, bodywork, and paint. We can handle the full restoration or specific aspects depending on your needs.",
      },
      {
        question: "Can you source parts for classic vehicles?",
        answer: "We leverage our network of suppliers, reproduction parts sources, and connections to locate the components your restoration needs.",
      },
      {
        question: "How do I discuss a restoration project?",
        answer: "Call (613) 265-2418 or bring your vehicle by. We'll assess the project and discuss scope, timeline, and budget.",
      },
    ],
  },

  "vehicle-restoration-chesterville": {
    serviceSlug: "vehicle-restoration",
    locationSlug: "chesterville",
    metaTitle: "Vehicle Restoration in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville vehicle restoration at our purpose-built facility. Classic trucks, vintage cars, professional paint booth. (613) 265-2418.",
    h1: "Vehicle Restoration Services in Chesterville, Ontario",
    localIntro:
      "Evan's Performance in Chesterville is your local vehicle restoration shop. Our purpose-built facility with professional paint booth makes us ideal for restoration projects — from mechanical work to flawless paint finishes. Chesterville enthusiasts can bring their classic trucks, vintage cars, and project vehicles to a shop that cares about doing it right.",
    faqs: [
      {
        question: "Why choose your shop for restoration?",
        answer: "Purpose-built facility, professional paint booth, skilled team, and a genuine passion for vehicles. We treat every restoration as if it were our own.",
      },
      {
        question: "How long does a restoration take?",
        answer: "It depends on scope — from weeks for specific work to months for complete frame-off restorations. We'll provide a realistic timeline for your project.",
      },
      {
        question: "Can you do partial restorations?",
        answer: "Yes — paint only, mechanical only, or specific aspects. Whatever your project needs.",
      },
      {
        question: "How do I get started?",
        answer: "Call (613) 265-2418 to discuss your project.",
      },
    ],
  },

  // ========================================
  // Additional location+service combos for priority locations
  // ========================================
  "diesel-repair-long-sault": {
    serviceSlug: "diesel-repair",
    locationSlug: "long-sault",
    metaTitle: "Diesel Repair in Long Sault, Ontario | Evan's Performance",
    metaDescription:
      "Long Sault diesel truck repair. Powerstroke, Cummins & Duramax specialists at Evan's Performance. (613) 265-2418.",
    h1: "Diesel Repair Services in Long Sault, Ontario",
    localIntro:
      "Evan's Performance serves Long Sault diesel truck owners with expert repair service from our Chesterville facility. We specialize in Powerstroke, Cummins, and Duramax platforms.",
    faqs: [
      {
        question: "Do you service diesel trucks from Long Sault?",
        answer: "Yes, many South Stormont diesel truck owners come to us for specialized service.",
      },
      {
        question: "What diesel platforms do you work on?",
        answer: "Powerstroke, Cummins, Duramax, and all other diesel platforms.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-finch": {
    serviceSlug: "diesel-repair",
    locationSlug: "finch",
    metaTitle: "Diesel Repair in Finch, Ontario | Evan's Performance",
    metaDescription:
      "Finch diesel truck repair. Powerstroke, Cummins & Duramax service from nearby Chesterville experts. (613) 265-2418.",
    h1: "Diesel Repair Services in Finch, Ontario",
    localIntro:
      "Finch farmers and truck owners trust Evan's Performance for diesel repair. Our Chesterville shop is nearby and specializes in all diesel platforms.",
    faqs: [
      {
        question: "Do you serve Finch for diesel repair?",
        answer: "Yes, we're just a short drive from Finch in Chesterville.",
      },
      {
        question: "What's your diesel specialty?",
        answer: "Powerstroke is our heritage, plus Cummins, Duramax, and all diesel engines.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-alexandria": {
    serviceSlug: "diesel-repair",
    locationSlug: "alexandria",
    metaTitle: "Diesel Repair in Alexandria, Ontario | Evan's Performance",
    metaDescription:
      "Alexandria diesel truck repair from specialists. Powerstroke, Cummins & Duramax. (613) 265-2418.",
    h1: "Diesel Repair Services in Alexandria, Ontario",
    localIntro:
      "Evan's Performance serves Alexandria and North Glengarry diesel truck owners with expert service from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Alexandria?",
        answer: "Yes, many North Glengarry truck owners come to us for diesel expertise.",
      },
      {
        question: "What diesel brands do you work on?",
        answer: "Powerstroke, Cummins, Duramax, and all diesel platforms.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-embrun": {
    serviceSlug: "diesel-repair",
    locationSlug: "embrun",
    metaTitle: "Diesel Repair in Embrun, Ontario | Evan's Performance",
    metaDescription:
      "Embrun diesel truck repair. Powerstroke, Cummins & Duramax specialists. (613) 265-2418.",
    h1: "Diesel Repair Services in Embrun, Ontario",
    localIntro:
      "Evan's Performance serves Embrun and Russell Township diesel truck owners. Our Chesterville facility specializes in all diesel platforms.",
    faqs: [
      {
        question: "Do you serve Embrun for diesel?",
        answer: "Yes, many Russell Township truck owners drive to us for specialized diesel service.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel, plus Cummins, Duramax, and all diesel engines.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-long-sault": {
    serviceSlug: "general-auto-repair",
    locationSlug: "long-sault",
    metaTitle: "Auto Repair in Long Sault, Ontario | Evan's Performance",
    metaDescription:
      "Long Sault general auto repair. All makes and models, honest pricing. (613) 265-2418.",
    h1: "General Auto Repair in Long Sault, Ontario",
    localIntro:
      "Evan's Performance provides general auto repair for Long Sault vehicle owners from our Chesterville facility. All makes and models serviced.",
    faqs: [
      {
        question: "Do you serve Long Sault?",
        answer: "Yes, our Chesterville shop serves South Stormont communities.",
      },
      {
        question: "What services do you offer?",
        answer: "Complete auto repair — oil changes, diagnostics, brakes, engine work, and more.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-finch": {
    serviceSlug: "general-auto-repair",
    locationSlug: "finch",
    metaTitle: "Auto Repair in Finch, Ontario | Evan's Performance",
    metaDescription:
      "Finch general auto repair from nearby Chesterville. All makes, honest pricing. (613) 265-2418.",
    h1: "General Auto Repair in Finch, Ontario",
    localIntro:
      "Evan's Performance provides general auto repair for Finch vehicle owners. Our nearby Chesterville shop services all makes and models.",
    faqs: [
      {
        question: "Do you serve Finch?",
        answer: "Yes, we're just down the road in Chesterville.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models — cars, trucks, SUVs, gas and diesel.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-alexandria": {
    serviceSlug: "general-auto-repair",
    locationSlug: "alexandria",
    metaTitle: "Auto Repair in Alexandria, Ontario | Evan's Performance",
    metaDescription:
      "Alexandria general auto repair. All makes serviced at Evan's Performance. (613) 265-2418.",
    h1: "General Auto Repair in Alexandria, Ontario",
    localIntro:
      "Evan's Performance serves Alexandria with general auto repair from our Chesterville facility. All makes and models, honest pricing.",
    faqs: [
      {
        question: "Do you serve Alexandria?",
        answer: "Yes, we serve North Glengarry from our Chesterville shop.",
      },
      {
        question: "What do you offer?",
        answer: "Complete auto repair — maintenance, diagnostics, brakes, engine work, and more.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-embrun": {
    serviceSlug: "general-auto-repair",
    locationSlug: "embrun",
    metaTitle: "Auto Repair in Embrun, Ontario | Evan's Performance",
    metaDescription:
      "Embrun general auto repair from Evan's Performance. All makes, honest pricing. (613) 265-2418.",
    h1: "General Auto Repair in Embrun, Ontario",
    localIntro:
      "Evan's Performance serves Embrun and Russell Township with general auto repair. All makes and models at our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Embrun?",
        answer: "Yes, many Russell Township customers come to our Chesterville shop.",
      },
      {
        question: "What services do you offer?",
        answer: "Complete auto repair for all makes and models.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "brake-service-long-sault": {
    serviceSlug: "brake-service",
    locationSlug: "long-sault",
    metaTitle: "Brake Service in Long Sault, Ontario | Evan's Performance",
    metaDescription:
      "Long Sault brake repair. Pads, rotors & complete brake service for all vehicles. (613) 265-2418.",
    h1: "Brake Service in Long Sault, Ontario",
    localIntro:
      "Evan's Performance provides brake service for Long Sault vehicle owners. Complete brake diagnosis, repair, and replacement at our Chesterville facility.",
    faqs: [
      {
        question: "Do you service brakes for Long Sault vehicles?",
        answer: "Yes, complete brake service for all makes and models.",
      },
      {
        question: "What brake work do you do?",
        answer: "Pads, rotors, calipers, brake lines, fluid flush, and full system diagnosis.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "brake-service-finch": {
    serviceSlug: "brake-service",
    locationSlug: "finch",
    metaTitle: "Brake Service in Finch, Ontario | Evan's Performance",
    metaDescription:
      "Finch brake repair and service. All vehicles, quality parts, fair pricing. (613) 265-2418.",
    h1: "Brake Service in Finch, Ontario",
    localIntro:
      "Evan's Performance provides brake service for Finch vehicle owners from our nearby Chesterville shop.",
    faqs: [
      {
        question: "Do you do brakes for Finch vehicles?",
        answer: "Yes, all makes and models.",
      },
      {
        question: "Do you inspect brakes?",
        answer: "Yes, we do thorough brake inspections and provide honest recommendations.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-lancaster": {
    serviceSlug: "general-auto-repair",
    locationSlug: "lancaster",
    metaTitle: "Auto Repair in Lancaster, Ontario | Evan's Performance",
    metaDescription:
      "Lancaster general auto repair from Evan's Performance. All makes, honest pricing. (613) 265-2418.",
    h1: "General Auto Repair in Lancaster, Ontario",
    localIntro:
      "Evan's Performance serves Lancaster with general auto repair from our Chesterville facility. All makes and models, quality work, fair prices.",
    faqs: [
      {
        question: "Do you serve Lancaster?",
        answer: "Yes, we serve South Glengarry from our Chesterville shop.",
      },
      {
        question: "What services do you offer?",
        answer: "Full-service auto repair for all makes and models.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-maxville": {
    serviceSlug: "general-auto-repair",
    locationSlug: "maxville",
    metaTitle: "Auto Repair in Maxville, Ontario | Evan's Performance",
    metaDescription:
      "Maxville general auto repair. All makes serviced. (613) 265-2418.",
    h1: "General Auto Repair in Maxville, Ontario",
    localIntro:
      "Evan's Performance serves Maxville with general auto repair from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Maxville?",
        answer: "Yes, we serve North Glengarry.",
      },
      {
        question: "What do you offer?",
        answer: "Complete auto repair for all makes.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "general-auto-repair-williamstown": {
    serviceSlug: "general-auto-repair",
    locationSlug: "williamstown",
    metaTitle: "Auto Repair in Williamstown, Ontario | Evan's Performance",
    metaDescription:
      "Williamstown general auto repair from Evan's Performance. All makes. (613) 265-2418.",
    h1: "General Auto Repair in Williamstown, Ontario",
    localIntro:
      "Evan's Performance serves Williamstown with general auto repair from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Williamstown?",
        answer: "Yes, we serve South Glengarry from Chesterville.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-lancaster": {
    serviceSlug: "diesel-repair",
    locationSlug: "lancaster",
    metaTitle: "Diesel Repair in Lancaster, Ontario | Evan's Performance",
    metaDescription:
      "Lancaster diesel truck repair. Powerstroke, Cummins & Duramax. (613) 265-2418.",
    h1: "Diesel Repair in Lancaster, Ontario",
    localIntro:
      "Evan's Performance serves Lancaster diesel truck owners with expert service from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Lancaster for diesel?",
        answer: "Yes, many South Glengarry truck owners come to us.",
      },
      {
        question: "What diesel brands?",
        answer: "Powerstroke, Cummins, Duramax, and all diesel platforms.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-maxville": {
    serviceSlug: "diesel-repair",
    locationSlug: "maxville",
    metaTitle: "Diesel Repair in Maxville, Ontario | Evan's Performance",
    metaDescription:
      "Maxville diesel truck repair from specialists. (613) 265-2418.",
    h1: "Diesel Repair in Maxville, Ontario",
    localIntro:
      "Evan's Performance serves Maxville diesel truck owners from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Maxville for diesel?",
        answer: "Yes, we serve North Glengarry.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke, plus all diesel platforms.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },

  "diesel-repair-williamstown": {
    serviceSlug: "diesel-repair",
    locationSlug: "williamstown",
    metaTitle: "Diesel Repair in Williamstown, Ontario | Evan's Performance",
    metaDescription:
      "Williamstown diesel truck repair from Evan's Performance. (613) 265-2418.",
    h1: "Diesel Repair in Williamstown, Ontario",
    localIntro:
      "Evan's Performance serves Williamstown diesel truck owners from our Chesterville facility.",
    faqs: [
      {
        question: "Do you serve Williamstown?",
        answer: "Yes, we serve South Glengarry.",
      },
      {
        question: "What diesel brands?",
        answer: "All diesel platforms — Powerstroke, Cummins, Duramax, and more.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418.",
      },
    ],
  },
};

// Helper functions
export function getLocationServiceKey(serviceSlug: string, locationSlug: string): string {
  return `${serviceSlug}-${locationSlug}`;
}

export function getLocationService(
  serviceSlug: string,
  locationSlug: string
): LocationServiceData | undefined {
  return locationServices[getLocationServiceKey(serviceSlug, locationSlug)];
}

export function getLocationServicesForLocation(
  locationSlug: string
): LocationServiceData[] {
  return Object.values(locationServices).filter(
    (ls) => ls.locationSlug === locationSlug
  );
}

export function getLocationServicesForService(
  serviceSlug: string
): LocationServiceData[] {
  return Object.values(locationServices).filter(
    (ls) => ls.serviceSlug === serviceSlug
  );
}

export function getLocationServiceData(serviceSlug: string, locationSlug: string): LocationServiceData | null {
  return getLocationService(serviceSlug, locationSlug) || null;
}

export function getLocationServicesByService(serviceSlug: string): LocationServiceData[] {
  return getLocationServicesForService(serviceSlug);
}

export function getAllLocationServiceCombinations(): { serviceSlug: string; locationSlug: string }[] {
  return Object.values(locationServices).map(data => ({
    serviceSlug: data.serviceSlug,
    locationSlug: data.locationSlug,
  }));
}

export function isValidLocationServiceCombination(serviceSlug: string, locationSlug: string): boolean {
  const key = getLocationServiceKey(serviceSlug, locationSlug);
  return key in locationServices;
}
