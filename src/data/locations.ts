export interface LocationFAQ {
  question: string;
  answer: string;
}

export type Region =
  | "North Dundas"
  | "South Dundas"
  | "North Stormont"
  | "South Stormont"
  | "North Glengarry"
  | "South Glengarry"
  | "Russell";

export interface LocationData {
  slug: string;
  name: string;
  region: Region;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  localContent: string;
  whyChooseUs: {
    title: string;
    description: string;
  }[];
  servicesHighlight: string;
  nearbyCommunities: string[];
  faqs: LocationFAQ[];
}

export const locations: Record<string, LocationData> = {
  winchester: {
    slug: "winchester",
    name: "Winchester",
    region: "North Dundas",
    metaTitle: "Auto Repair Services in Winchester, Ontario | Evan's Performance",
    metaDescription:
      "Winchester's trusted auto repair shop. Diesel repair, Powerstroke specialists, brake service & general maintenance for North Dundas vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Winchester, Ontario",
    intro:
      "Evan's Performance proudly serves Winchester and the surrounding North Dundas community with comprehensive auto repair services. As a locally-owned shop based nearby in Chesterville, we understand the demands placed on vehicles in rural Eastern Ontario. Whether you need diesel truck repair, brake service, routine maintenance, or performance upgrades, our skilled technicians deliver prompt, professional service to Winchester vehicle owners.",
    localContent:
      "Winchester serves as the administrative centre of North Dundas Township, with a rich history dating back to the mid-1800s. This vibrant community of approximately 2,200 residents enjoys small-town charm while having access to amenities and services. The local economy includes agriculture, small businesses, and service industries, with many residents commuting to nearby Ottawa for work. Winchester's farming community relies heavily on trucks and diesel vehicles for daily operations. From farm trucks hauling equipment to family vehicles navigating rural roads, Winchester drivers need a repair shop that understands their vehicles and their lifestyle. We've serviced countless Winchester vehicles, from Powerstroke diesel trucks to everyday commuters.",
    whyChooseUs: [
      {
        title: "Close to Winchester",
        description:
          "Based in nearby Chesterville, we respond quickly to Winchester customers. When your truck breaks down or your vehicle needs attention, you need a local shop — not a dealership in Ottawa.",
      },
      {
        title: "We Know Your Vehicles",
        description:
          "Winchester's mix of farm trucks, diesel pickups, work vehicles, and family cars — we've worked on all of them. We understand what rural Eastern Ontario vehicles go through.",
      },
    ],
    servicesHighlight:
      "Winchester vehicle owners trust Evan's Performance for diesel repair and Powerstroke service, general auto repair, brake service, oil changes, custom paint and bodywork, vehicle restoration, and fleet maintenance. We service all makes and models at our purpose-built Chesterville facility.",
    nearbyCommunities: [
      "Chesterville",
      "Morewood",
      "Inkerman",
      "Hallville",
      "Mountain",
    ],
    faqs: [
      {
        question: "How quickly can you service my vehicle from Winchester?",
        answer:
          "We're based in nearby Chesterville, so Winchester is a short drive away. Most scheduled services can be booked within a few days, and we prioritize urgent repairs. Call us at (613) 265-2418.",
      },
      {
        question: "Do you work on older vehicles and trucks from Winchester?",
        answer:
          "Absolutely. We work on vehicles of all ages, from classic trucks to modern vehicles. Our team has experience with older farm trucks, vintage restorations, and everything in between.",
      },
      {
        question: "What brands and makes do you service for Winchester customers?",
        answer:
          "We service all makes and models. We're especially known for Ford Powerstroke diesel expertise, but we work on Cummins, Duramax, and all gas-powered vehicles — domestic and import.",
      },
      {
        question: "Do you offer fleet service for Winchester businesses?",
        answer:
          "Yes, we work with local businesses and farms to maintain their vehicle fleets. We can set up scheduled maintenance programs to keep your work vehicles running reliably.",
      },
      {
        question: "How can I reduce my vehicle maintenance costs?",
        answer:
          "Regular preventive maintenance is the best way to avoid expensive repairs. Oil changes, brake inspections, and fluid checks catch small issues before they become big problems. We can set up a maintenance schedule for your vehicle.",
      },
    ],
  },

  morrisburg: {
    slug: "morrisburg",
    name: "Morrisburg",
    region: "South Dundas",
    metaTitle: "Auto Repair Services in Morrisburg, Ontario | Evan's Performance",
    metaDescription:
      "Morrisburg auto repair experts. Diesel service, brake repair, general maintenance & custom paint. Serving South Dundas vehicle owners. Call (613) 265-2418.",
    h1: "Auto Repair Services in Morrisburg, Ontario",
    intro:
      "Evan's Performance provides professional auto repair services to Morrisburg and the South Dundas community. Located along the scenic St. Lawrence River, Morrisburg drivers need reliable vehicles year-round. Our team delivers dependable repair and maintenance services for all types of vehicles, from diesel trucks to family cars. Whether it's routine maintenance or a major repair, we're the shop Morrisburg vehicle owners count on.",
    localContent:
      "Morrisburg has a fascinating history, with the original village relocated in the 1950s during the St. Lawrence Seaway construction. Today, this community of approximately 2,300 residents serves as a service centre for South Dundas Township. The town's mix of commuters, farmers, and local business owners all depend on reliable transportation. Many Morrisburg residents drive diesel trucks for farm work and towing, while others need dependable daily drivers for commutes along Highway 2 and the 401. Our experience serving South Dundas means we understand the demands placed on vehicles here — from salt-heavy winter roads to gravel farm lanes.",
    whyChooseUs: [
      {
        title: "Diesel & Truck Specialists",
        description:
          "Many Morrisburg and South Dundas residents rely on diesel trucks for work. We specialize in Powerstroke, Cummins, and Duramax repair and performance.",
      },
      {
        title: "Honest, Local Service",
        description:
          "We're a local shop that treats every customer like a neighbor. No upselling, no hidden fees — just honest diagnosis and quality repair work.",
      },
      {
        title: "Full-Service Auto Repair",
        description:
          "From oil changes and brake service to engine repair, custom paint, and vehicle restoration — we handle it all at our purpose-built Chesterville facility.",
      },
    ],
    servicesHighlight:
      "Morrisburg residents count on Evan's Performance for diesel truck repair, Powerstroke service, general auto maintenance, brake service, oil changes, custom paint and bodywork, vehicle restoration, and fleet service. We work on all makes and models.",
    nearbyCommunities: [
      "Iroquois",
      "Williamsburg",
      "Riverside Heights",
      "Mariatown",
      "Cardinal",
    ],
    faqs: [
      {
        question: "Do you service diesel trucks from the Morrisburg area?",
        answer:
          "Absolutely. Diesel repair is one of our specialties. We service Powerstroke, Cummins, Duramax, and other diesel platforms. Many South Dundas truck owners bring their vehicles to us for expert diesel service.",
      },
      {
        question: "What types of vehicles do you work on?",
        answer:
          "We service all makes and models — cars, trucks, SUVs, and diesel vehicles. From routine oil changes to complex engine repairs, we handle it all.",
      },
      {
        question: "How far is your shop from Morrisburg?",
        answer:
          "Our shop is in Chesterville, about a 25-minute drive from Morrisburg via Highway 43. Many South Dundas customers find the drive worthwhile for our expertise and fair pricing.",
      },
      {
        question: "Do you do custom paint work for Morrisburg customers?",
        answer:
          "Yes, our purpose-built facility includes a professional paint booth. We do collision repair, custom paint, color matching, and show-quality finishes for vehicles of all types.",
      },
      {
        question: "Can you work on my farm equipment vehicles?",
        answer:
          "We specialize in trucks and automotive vehicles. For farm trucks, diesel pickups, and work vehicles, we're your go-to shop. We understand the demands of agricultural work on vehicles.",
      },
    ],
  },

  chesterville: {
    slug: "chesterville",
    name: "Chesterville",
    region: "North Dundas",
    metaTitle: "Auto Repair in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Chesterville's own auto repair shop. Powerstroke specialist, diesel repair, brakes, custom paint booth & full-service maintenance. Visit our new facility! (613) 265-2418.",
    h1: "Auto Repair Services in Chesterville, Ontario",
    intro:
      "Evan's Performance is Chesterville's hometown auto repair shop. Our purpose-built facility right here in the village features a professional paint booth and fully equipped service bays. Whether you need diesel truck repair, Powerstroke performance work, brake service, custom paint, or just a routine oil change, we're your neighbors and we're here to help. We're committed to honest pricing, quality work, and building lasting relationships with our customers.",
    localContent:
      "Chesterville is a charming village in North Dundas Township with deep agricultural roots and a strong community spirit. The village sits along the South Nation River, with a mix of historic Main Street buildings and residential neighborhoods that have grown over generations. As the home of Evan's Performance, Chesterville residents enjoy the convenience of having a full-service auto repair shop right in their community. Our new purpose-built facility was designed specifically for the work we do — from dedicated diesel service bays to a professional downdraft paint booth for custom and collision work. Whether you're a local farmer needing your truck serviced or a family needing reliable daily transportation, we're right here in your community.",
    whyChooseUs: [
      {
        title: "Right Here in Chesterville",
        description:
          "We're not just serving Chesterville — we're part of Chesterville. Our new purpose-built facility is right in the village, making us the most convenient choice for local vehicle owners.",
      },
      {
        title: "Purpose-Built Facility",
        description:
          "Our new shop was designed for professional auto repair. Dedicated diesel bays, a professional paint booth, and modern equipment mean better results for your vehicle.",
      },
      {
        title: "Powerstroke & Diesel Experts",
        description:
          "Chesterville's farming community relies on diesel trucks. We specialize in Powerstroke repair and performance, plus all diesel platforms.",
      },
    ],
    servicesHighlight:
      "Chesterville vehicle owners rely on Evan's Performance for diesel repair and Powerstroke service, general auto repair and maintenance, brake service, oil changes, custom paint and bodywork, collision repair, vehicle restoration, welding and fabrication, and fleet maintenance. All work done right here in our Chesterville facility.",
    nearbyCommunities: [
      "Winchester",
      "Morewood",
      "Finch",
      "Berwick",
      "Crysler",
    ],
    faqs: [
      {
        question: "Where exactly is Evan's Performance in Chesterville?",
        answer:
          "We're located right in Chesterville village at our new purpose-built facility. Call us at (613) 265-2418 for directions or to book an appointment.",
      },
      {
        question: "What makes your Chesterville shop different?",
        answer:
          "Our facility was purpose-built for professional auto repair. We have dedicated diesel service bays, a professional downdraft paint booth, and modern diagnostic equipment. Plus, we're locally owned and operated — you deal directly with the people who work on your vehicle.",
      },
      {
        question: "Do you do custom paint work in Chesterville?",
        answer:
          "Yes! Our professional paint booth is one of our biggest advantages. We do collision repair, custom paint jobs, color matching, show-quality finishes, and restoration paintwork — all in-house.",
      },
      {
        question: "Can you work on my Powerstroke diesel truck?",
        answer:
          "Powerstroke diesel is our specialty. From routine maintenance to performance upgrades and major repairs, we have the expertise and equipment to handle any Powerstroke issue.",
      },
      {
        question: "Do you offer towing to your Chesterville shop?",
        answer:
          "While we don't operate our own tow trucks, we can recommend local towing services that regularly bring vehicles to our shop. Call us and we'll help coordinate getting your vehicle here.",
      },
    ],
  },

  iroquois: {
    slug: "iroquois",
    name: "Iroquois",
    region: "South Dundas",
    metaTitle: "Auto Repair Services in Iroquois, Ontario | Evan's Performance",
    metaDescription:
      "Iroquois auto repair specialists. Diesel truck service, brakes, maintenance & custom paint for South Dundas vehicles. Honest work, fair prices. (613) 265-2418.",
    h1: "Auto Repair Services in Iroquois, Ontario",
    intro:
      "Evan's Performance serves Iroquois with professional auto repair services for South Dundas vehicle owners. This historic Seaway village needs reliable mechanics who understand local vehicles and driving conditions. Our skilled technicians provide repair and maintenance services for all types of vehicles — from diesel work trucks to everyday drivers. When Iroquois residents need quality auto repair, they trust Evan's Performance.",
    localContent:
      "Iroquois is a historic village in South Dundas Township, relocated to higher ground during the St. Lawrence Seaway construction in the late 1950s. This unique history gives the village its distinctive character. Today, Iroquois residents rely on their vehicles for commuting, farm work, and daily life. The combination of highway driving, rural roads, and demanding winter conditions means vehicles need regular maintenance and quality repairs. Many Iroquois residents drive diesel trucks for agricultural work and towing, making our diesel expertise especially valuable for this community.",
    whyChooseUs: [
      {
        title: "Diesel Truck Experts",
        description:
          "Iroquois and South Dundas truck owners count on us for Powerstroke, Cummins, and Duramax diesel service. We know diesel inside and out.",
      },
      {
        title: "All Makes & Models",
        description:
          "Whether you drive a diesel work truck, a family SUV, or a classic vehicle, our technicians have the skills and equipment to service it properly.",
      },
      {
        title: "Quality Work, Fair Prices",
        description:
          "We provide honest diagnosis and quality repairs at fair prices. No upselling, no surprises — just good work from people who care.",
      },
    ],
    servicesHighlight:
      "Iroquois vehicle owners depend on Evan's Performance for diesel repair and Powerstroke service, general auto maintenance, brake service, oil changes, custom paint and bodywork, vehicle restoration, and fleet maintenance for local businesses.",
    nearbyCommunities: [
      "Morrisburg",
      "Cardinal",
      "Brinston",
      "Williamsburg",
      "Riverside Heights",
    ],
    faqs: [
      {
        question: "Do you specialize in any particular vehicle types for Iroquois customers?",
        answer:
          "We're especially known for diesel truck service — Powerstroke, Cummins, and Duramax. But we service all makes and models, from trucks and SUVs to cars and classics.",
      },
      {
        question: "How far is your shop from Iroquois?",
        answer:
          "Our shop in Chesterville is about 25 minutes from Iroquois. Many South Dundas customers make the drive for our expertise, especially for diesel and custom work.",
      },
      {
        question: "Do you do bodywork and paint for Iroquois customers?",
        answer:
          "Yes, we have a professional paint booth at our Chesterville facility. We handle collision repair, custom paint, restoration finishes, and more.",
      },
      {
        question: "Can you service my vehicle's brakes?",
        answer:
          "Absolutely. Brake service is one of our core offerings — pads, rotors, calipers, brake lines, and complete brake system diagnosis and repair.",
      },
      {
        question: "Do you offer vehicle inspections?",
        answer:
          "Yes, we perform thorough vehicle inspections and can help identify issues before they become major problems. Regular inspections are especially important for work trucks and older vehicles.",
      },
    ],
  },

  mountain: {
    slug: "mountain",
    name: "Mountain",
    region: "North Dundas",
    metaTitle: "Auto Repair Services in Mountain, Ontario | Evan's Performance",
    metaDescription:
      "Mountain, ON auto repair for rural vehicles. Diesel trucks, farm vehicles & family cars. Faster service than Ottawa shops. Local expertise. (613) 265-2418.",
    h1: "Auto Repair Services in Mountain, Ontario",
    intro:
      "Evan's Performance provides reliable auto repair services to Mountain and the surrounding North Dundas area. This rural community deserves professional vehicle service from technicians who understand country driving conditions. Whether you need diesel truck repair, brake service, routine maintenance, or custom work, our skilled team delivers prompt, quality service to Mountain vehicle owners.",
    localContent:
      "Mountain is a rural community in North Dundas Township, characterized by its agricultural heritage and peaceful countryside setting. The area features a mix of historic farmhouses, rural properties, and newer country homes. Mountain residents depend on their vehicles — from diesel trucks hauling farm equipment to family vehicles navigating country roads. The combination of gravel roads, heavy loads, and harsh winters means vehicles in the Mountain area need regular attention from a shop that understands rural driving demands. As a local shop in nearby Chesterville, we provide faster, more accessible service than Ottawa dealerships.",
    whyChooseUs: [
      {
        title: "We Understand Rural Vehicles",
        description:
          "Mountain's farm trucks and rural vehicles take a beating. We understand the demands of country driving and know how to keep your vehicles running reliably.",
      },
      {
        title: "Closer Than Ottawa",
        description:
          "Why drive to Ottawa when expert auto repair is available locally? Our Chesterville shop is much closer and provides personalized service.",
      },
      {
        title: "Diesel & Truck Specialists",
        description:
          "We service diesel trucks of all makes — Powerstroke, Cummins, Duramax — plus all gas vehicles. From routine maintenance to major repairs.",
      },
    ],
    servicesHighlight:
      "Mountain vehicle owners trust Evan's Performance for diesel repair, Powerstroke service, general auto maintenance, brake service, oil changes, custom paint and bodywork, vehicle restoration, welding, and fleet maintenance for farm operations.",
    nearbyCommunities: [
      "South Mountain",
      "Hallville",
      "Winchester",
      "Inkerman",
      "Kemptville",
    ],
    faqs: [
      {
        question: "How far is your shop from Mountain?",
        answer:
          "Our Chesterville shop is a short drive from the Mountain area — much closer than driving to Ottawa or Kemptville for quality auto repair.",
      },
      {
        question: "Do you work on farm trucks from the Mountain area?",
        answer:
          "Absolutely. Farm trucks and diesel vehicles are a big part of what we do. We understand the demands of agricultural use and keep farm vehicles running reliably.",
      },
      {
        question: "Can you do rust repair on Mountain-area vehicles?",
        answer:
          "Yes, rust repair and prevention is important for rural vehicles. We do bodywork, welding, and have a professional paint booth for complete rust repair and refinishing.",
      },
      {
        question: "Do you service older trucks and vehicles?",
        answer:
          "We work on vehicles of all ages. From vintage trucks to modern vehicles, our team has the experience to diagnose and repair them properly.",
      },
      {
        question: "What are your shop hours for Mountain customers?",
        answer:
          "We're open Monday through Friday, with Saturday hours available. Call (613) 265-2418 to book an appointment or check availability.",
      },
    ],
  },

  "south-mountain": {
    slug: "south-mountain",
    name: "South Mountain",
    region: "North Dundas",
    metaTitle: "Auto Repair Services in South Mountain, Ontario | Evan's Performance",
    metaDescription:
      "South Mountain's local auto repair team. Diesel trucks, brake service, general maintenance & custom paint. Honest quotes, fair prices. (613) 265-2418.",
    h1: "Auto Repair Services in South Mountain, Ontario",
    intro:
      "Evan's Performance delivers professional auto repair services to South Mountain and the North Dundas community. This charming village and surrounding area needs dependable vehicle service from mechanics who understand rural driving conditions. Our skilled technicians handle everything from diesel truck repair to routine maintenance, custom paint, and vehicle restoration. We're the shop South Mountain residents trust for quality work and honest service.",
    localContent:
      "South Mountain is a small village in North Dundas Township with a welcoming rural character. The community serves as a hub for the surrounding agricultural area, with local businesses and services supporting nearby farms and rural residents. South Mountain vehicles endure demanding conditions — gravel roads, heavy towing loads, salt-heavy winters, and long commutes. Whether it's a diesel work truck, a family minivan, or a classic pickup, vehicles in this area need a reliable local mechanic. Our Chesterville shop is conveniently close and provides the full range of auto repair services South Mountain drivers need.",
    whyChooseUs: [
      {
        title: "Local & Accessible",
        description:
          "Our Chesterville shop is a short drive from South Mountain — much closer than heading to Ottawa or Brockville for vehicle service.",
      },
      {
        title: "Full-Service Facility",
        description:
          "Our purpose-built shop handles everything: diesel repair, general maintenance, brakes, custom paint, bodywork, and restoration. One shop for all your vehicle needs.",
      },
      {
        title: "Honest & Transparent",
        description:
          "We diagnose the problem, explain your options, and give you a fair quote. No pressure, no upselling — just honest auto repair.",
      },
    ],
    servicesHighlight:
      "South Mountain residents count on Evan's Performance for diesel repair, Powerstroke service, general auto maintenance, brake service, oil changes, custom paint and bodywork, collision repair, vehicle restoration, and fleet maintenance.",
    nearbyCommunities: [
      "Mountain",
      "Inkerman",
      "Hallville",
      "Winchester",
      "Kemptville",
    ],
    faqs: [
      {
        question: "What auto repair services do you offer for South Mountain?",
        answer:
          "We provide complete auto repair services including diesel truck service, general maintenance, brake repair, oil changes, custom paint and bodywork, collision repair, vehicle restoration, and welding. We service all makes and models.",
      },
      {
        question: "Do you work on diesel trucks from the South Mountain area?",
        answer:
          "Yes, diesel repair is one of our specialties. We service Powerstroke, Cummins, Duramax, and other diesel platforms. Many South Mountain farmers and truck owners rely on us for their diesel service.",
      },
      {
        question: "How can I keep my vehicle maintenance costs down?",
        answer:
          "Regular preventive maintenance is the most cost-effective approach. Oil changes, brake inspections, fluid checks, and catching small issues early all save money in the long run. We can set up a maintenance schedule for your vehicle.",
      },
      {
        question: "Can you do bodywork and paint for South Mountain customers?",
        answer:
          "Yes, our professional paint booth and bodywork capabilities are a big advantage. We handle collision repair, rust repair, custom paint, and show-quality finishes.",
      },
      {
        question: "Do you provide estimates before starting work?",
        answer:
          "Always. We diagnose the issue, explain what's needed, and provide a clear quote before starting any repair work. No surprises.",
      },
    ],
  },

  williamsburg: {
    slug: "williamsburg",
    name: "Williamsburg",
    region: "South Dundas",
    metaTitle: "Auto Repair Services in Williamsburg, Ontario | Evan's Performance",
    metaDescription:
      "Williamsburg auto repair from local experts. Diesel truck service, brakes, maintenance & custom paint. Serving South Dundas vehicle owners. (613) 265-2418.",
    h1: "Auto Repair Services in Williamsburg, Ontario",
    intro:
      "Evan's Performance proudly serves Williamsburg with comprehensive auto repair services. This South Dundas community along Highway 31 needs reliable vehicle service, and our Chesterville shop delivers. From diesel truck repair and brake service to custom paint and vehicle restoration, our skilled technicians provide professional work at fair prices. When you need auto repair in Williamsburg, you're calling local experts who care about quality.",
    localContent:
      "Williamsburg is a historic community in South Dundas Township with roots dating back to the Loyalist settlement era. Today, this village along Highway 31 serves residents with local businesses and community services while maintaining its rural character. Williamsburg drivers face the same challenges as all Eastern Ontario motorists — harsh winters, salt-covered roads, and the demands of rural and agricultural driving. Many residents depend on trucks and diesel vehicles for farm work and trades. Our proximity in Chesterville means Williamsburg customers get local, accessible service without the long drive to a city dealership.",
    whyChooseUs: [
      {
        title: "Your Local Auto Repair Shop",
        description:
          "We're based in nearby Chesterville and committed to serving our South Dundas neighbors with professional, reliable auto repair service.",
      },
      {
        title: "Diesel & Performance Specialists",
        description:
          "From Powerstroke diesel trucks to performance upgrades, we have the expertise and equipment to handle specialized work that other shops can't.",
      },
      {
        title: "Complete Auto Repair Services",
        description:
          "General maintenance, diesel service, brakes, custom paint, bodywork, restoration — we handle everything at our purpose-built facility.",
      },
    ],
    servicesHighlight:
      "Williamsburg vehicle owners rely on Evan's Performance for diesel repair and Powerstroke service, general auto maintenance, brake service, oil changes, custom paint and bodywork, collision repair, vehicle restoration, and fleet maintenance.",
    nearbyCommunities: [
      "Morrisburg",
      "Chesterville",
      "Winchester",
      "Iroquois",
      "Brinston",
    ],
    faqs: [
      {
        question: "Is Evan's Performance a local shop near Williamsburg?",
        answer:
          "Yes, we're based in Chesterville, just a short drive from Williamsburg. We serve all of South Dundas and North Dundas with quality auto repair services.",
      },
      {
        question: "What makes you different from other auto repair shops?",
        answer:
          "Our purpose-built facility with a professional paint booth, our Powerstroke diesel expertise, and our commitment to honest pricing and quality work set us apart. We're a local shop that takes pride in every job.",
      },
      {
        question: "Do you work on all vehicle makes and models?",
        answer:
          "Yes, we service all makes and models — domestic and import, gas and diesel. We're known for diesel truck expertise but work on everything from compact cars to heavy-duty trucks.",
      },
      {
        question: "Can you handle collision repair for Williamsburg vehicles?",
        answer:
          "Yes, we do collision repair including bodywork, panel replacement, and professional paint refinishing in our paint booth. We restore vehicles to their pre-collision condition.",
      },
      {
        question: "How do I book an appointment from Williamsburg?",
        answer:
          "Call us at (613) 265-2418 or email info@evansperformance.ca. We'll schedule a convenient time for your service or repair.",
      },
    ],
  },

  brinston: {
    slug: "brinston",
    name: "Brinston",
    region: "South Dundas",
    metaTitle: "Auto Repair Services in Brinston, Ontario | Evan's Performance",
    metaDescription:
      "Brinston auto repair from a nearby shop. Diesel trucks, general maintenance, brakes & custom paint for rural South Dundas vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Brinston, Ontario",
    intro:
      "Evan's Performance serves Brinston and the surrounding South Dundas area with professional auto repair services. This rural community between Morrisburg and Iroquois needs reliable vehicle service from a shop that understands country driving. From diesel truck repair to brake service and routine maintenance, our technicians keep Brinston vehicles running strong.",
    localContent:
      "Brinston is a small rural community in South Dundas Township, situated in the agricultural heartland between Morrisburg and Iroquois. The area is characterized by farmland, country properties, and a close-knit community atmosphere. Brinston residents depend heavily on their vehicles — especially diesel trucks for farm work and towing. Rural roads, gravel, heavy loads, and harsh winters all take their toll on vehicles. Our Chesterville shop provides accessible, quality auto repair for Brinston residents without the long drive to a city shop.",
    whyChooseUs: [
      {
        title: "Rural Vehicle Experts",
        description:
          "We understand the demands placed on rural vehicles. Farm trucks, work vehicles, and daily drivers all get the expert attention they need.",
      },
      {
        title: "Diesel Specialists",
        description:
          "Many Brinston residents drive diesel trucks. We specialize in Powerstroke, Cummins, and Duramax service and repair.",
      },
      {
        title: "Full-Service Shop",
        description:
          "Diesel repair, general maintenance, brakes, custom paint, bodywork, and restoration — all at our purpose-built Chesterville facility.",
      },
    ],
    servicesHighlight:
      "Brinston residents depend on Evan's Performance for diesel repair, general auto maintenance, brake service, oil changes, custom paint and bodywork, vehicle restoration, and fleet maintenance for farm operations.",
    nearbyCommunities: [
      "Williamsburg",
      "Iroquois",
      "Morrisburg",
      "Dixon Corners",
      "Inkerman",
    ],
    faqs: [
      {
        question: "Do you service vehicles from the Brinston area?",
        answer:
          "Absolutely. Brinston is within our regular service area. Our Chesterville shop is a convenient drive from Brinston, and many South Dundas customers rely on us.",
      },
      {
        question: "Can you work on my diesel truck?",
        answer:
          "Yes, diesel trucks are one of our specialties. We service Powerstroke, Cummins, Duramax, and other diesel platforms — from routine maintenance to major repairs.",
      },
      {
        question: "What should I do if my vehicle breaks down near Brinston?",
        answer:
          "Call us at (613) 265-2418. We can recommend towing services to get your vehicle to our shop, and we'll prioritize your repair.",
      },
      {
        question: "Do you do rust repair for rural vehicles?",
        answer:
          "Yes, rust repair is common for rural Eastern Ontario vehicles. We do bodywork, welding, and professional paint refinishing to address rust damage.",
      },
      {
        question: "Can you service my farm's fleet of vehicles?",
        answer:
          "Yes, we work with farms and businesses to maintain vehicle fleets. We can set up maintenance schedules to keep your work vehicles reliable and minimize downtime.",
      },
    ],
  },
};

// Secondary locations - lighter content pages for smaller communities
export interface SecondaryLocationData {
  slug: string;
  name: string;
  region: Region;
  nearestPrimary: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  localDescription: string;
  services: string[];
  faqs: LocationFAQ[];
}

export const secondaryLocations: Record<string, SecondaryLocationData> = {
  inkerman: {
    slug: "inkerman",
    name: "Inkerman",
    region: "North Dundas",
    nearestPrimary: "winchester",
    metaTitle: "Auto Repair Services in Inkerman, Ontario | Evan's Performance",
    metaDescription:
      "Inkerman auto repair from a nearby shop. Diesel trucks, brakes, general maintenance & custom paint for rural North Dundas vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Inkerman, Ontario",
    intro:
      "Evan's Performance proudly serves Inkerman and the surrounding North Dundas area with professional auto repair services. This rural community between Winchester and South Mountain deserves reliable vehicle service from a local shop that responds quickly and understands country vehicles. Whether you need diesel truck repair, brake service, or routine maintenance, our skilled technicians provide quality service to Inkerman vehicle owners.",
    localDescription:
      "Inkerman is a small crossroads community in North Dundas Township, located along County Road 31 between Winchester and South Mountain. The area is characterized by productive farmland and rural residential properties. Many Inkerman residents rely on diesel trucks and work vehicles for their livelihoods, making quality auto repair service essential for keeping operations running smoothly.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service and inspection",
      "Oil changes for all vehicle types",
      "Custom paint and bodywork at our paint booth facility",
    ],
    faqs: [
      {
        question: "Do you provide auto repair service for Inkerman vehicles?",
        answer:
          "Yes, Inkerman is within our regular service area. We provide diesel repair, general maintenance, brake service, and more to vehicle owners throughout the Inkerman area.",
      },
      {
        question: "How quickly can you service my vehicle from Inkerman?",
        answer:
          "As a local shop in Chesterville, we're close to Inkerman. Most scheduled services can be booked within a few days. Call (613) 265-2418 to book.",
      },
      {
        question: "What types of vehicles do you service in Inkerman?",
        answer:
          "We service all makes and models — diesel trucks, gas vehicles, cars, SUVs, and more. Our Powerstroke diesel expertise is especially popular with Inkerman truck owners.",
      },
      {
        question: "Can you help reduce my vehicle maintenance costs?",
        answer:
          "Regular preventive maintenance is the best way to avoid expensive repairs. Oil changes, brake inspections, and fluid checks catch issues early. We can set up a maintenance schedule for your vehicle.",
      },
      {
        question: "Do you work on older farm trucks in the Inkerman area?",
        answer:
          "Absolutely. We work on vehicles of all ages, including older farm trucks and classic vehicles. Our team has experience with a wide range of vehicles.",
      },
    ],
  },

  hallville: {
    slug: "hallville",
    name: "Hallville",
    region: "North Dundas",
    nearestPrimary: "mountain",
    metaTitle: "Auto Repair Services in Hallville, Ontario | Evan's Performance",
    metaDescription:
      "Hallville auto repair from local experts. Diesel service, brakes, oil changes & custom paint for vehicles near Mountain and Kemptville. (613) 265-2418.",
    h1: "Auto Repair Services in Hallville, Ontario",
    intro:
      "Evan's Performance provides professional auto repair services to Hallville and the surrounding North Dundas community. Located between Mountain and Kemptville, Hallville residents benefit from our local presence and quality workmanship. We service all types of vehicles, from diesel trucks to family cars, with honest pricing and reliable results.",
    localDescription:
      "Hallville is a small community in North Dundas Township between Mountain and Kemptville. The surrounding agricultural area means many residents depend on trucks and work vehicles. Our Chesterville shop provides accessible, quality auto repair without the need to drive to Ottawa or Kemptville.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and routine maintenance",
      "Brake inspection and service",
      "Oil changes for all vehicle types",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you service vehicles from the Hallville area?",
        answer:
          "Yes, Hallville is within our service area. Our Chesterville shop is a convenient drive from Hallville.",
      },
      {
        question: "What auto repair services do you offer?",
        answer:
          "We offer complete auto repair services including diesel truck service, general maintenance, brake repair, oil changes, custom paint and bodywork, and vehicle restoration.",
      },
      {
        question: "Can you help reduce my repair costs?",
        answer:
          "Regular preventive maintenance catches small issues before they become expensive repairs. We can set up a maintenance schedule tailored to your vehicle and driving habits.",
      },
      {
        question: "Do you work on both cars and trucks?",
        answer:
          "Yes, we service all makes and models — from compact cars to heavy-duty diesel trucks. Every vehicle gets quality attention.",
      },
      {
        question: "How do I book an appointment?",
        answer:
          "Call us at (613) 265-2418 or email info@evansperformance.ca to schedule your service appointment.",
      },
    ],
  },

  morewood: {
    slug: "morewood",
    name: "Morewood",
    region: "North Dundas",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair Services in Morewood, Ontario | Evan's Performance",
    metaDescription:
      "Morewood residents: auto repair from your neighbor in Chesterville. Diesel trucks, brakes, oil changes & custom paint. Just down the road. (613) 265-2418.",
    h1: "Auto Repair Services in Morewood, Ontario",
    intro:
      "Evan's Performance serves Morewood with reliable auto repair services. This small North Dundas community near Chesterville and Winchester deserves professional vehicle service from technicians who respond quickly and do quality work. We handle diesel truck repair, brake service, general maintenance, and more for Morewood vehicle owners.",
    localDescription:
      "Morewood is a small village in North Dundas Township, located a short drive from both Chesterville and Winchester. Known for its close-knit community character, Morewood features mostly single-family homes on rural lots. The proximity to our Chesterville shop makes us the most convenient choice for Morewood drivers needing quality auto repair.",
    services: [
      "Diesel repair and Powerstroke specialist service",
      "General auto repair and maintenance",
      "Brake service and inspection",
      "Oil changes and fluid service",
      "Custom paint and bodywork in our paint booth",
    ],
    faqs: [
      {
        question: "How close is your shop to Morewood?",
        answer:
          "We're in Chesterville, just a few minutes from Morewood. We're one of the closest professional auto repair shops to the Morewood community.",
      },
      {
        question: "Do you service all types of vehicles?",
        answer:
          "Yes, we service all makes and models — diesel trucks, gas vehicles, cars, SUVs, and more.",
      },
      {
        question: "Can you do custom paint work?",
        answer:
          "Yes, our purpose-built facility includes a professional paint booth. We handle custom paint, collision repair, and restoration finishes.",
      },
      {
        question: "Do you work on diesel trucks?",
        answer:
          "Diesel is one of our specialties. We're known for Powerstroke expertise and also service Cummins, Duramax, and other diesel platforms.",
      },
      {
        question: "How do I schedule a service appointment?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca. We'll find a time that works for you.",
      },
    ],
  },

  marionville: {
    slug: "marionville",
    name: "Marionville",
    region: "North Dundas",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair Services in Marionville, Ontario | Evan's Performance",
    metaDescription:
      "Marionville auto repair from nearby Chesterville. Diesel service, brakes, general maintenance & custom paint. Local expertise for rural vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Marionville, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Marionville and the surrounding area. Our Chesterville shop is conveniently close, offering diesel repair, general maintenance, brake service, custom paint, and more to Marionville vehicle owners.",
    localDescription:
      "Marionville is a small community in North Dundas, just east of Chesterville. The rural location means residents rely on their vehicles daily, and having a quality auto repair shop nearby in Chesterville is a real convenience.",
    services: [
      "Diesel truck repair and service",
      "General auto repair for all makes",
      "Brake service and inspection",
      "Oil changes and routine maintenance",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "How far is your shop from Marionville?",
        answer:
          "Our Chesterville shop is just a few minutes from Marionville — very convenient for local residents.",
      },
      {
        question: "What vehicles do you work on?",
        answer:
          "All makes and models — diesel trucks, gas vehicles, cars, SUVs, and classic vehicles.",
      },
      {
        question: "Do you specialize in any particular service?",
        answer:
          "We're especially known for Powerstroke diesel expertise and custom paint work, but we're a full-service auto repair shop.",
      },
      {
        question: "Can I get a quote before work starts?",
        answer:
          "Always. We diagnose, explain, and quote before starting any work. No surprises.",
      },
      {
        question: "How do I contact you?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  finch: {
    slug: "finch",
    name: "Finch",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair Services in Finch, Ontario | Evan's Performance",
    metaDescription:
      "Finch auto repair from local experts in Chesterville. Diesel trucks, brakes, oil changes & custom paint. Serving North Stormont vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Finch, Ontario",
    intro:
      "Evan's Performance serves Finch and the North Stormont area with quality auto repair services. Our Chesterville shop is conveniently located nearby, providing diesel repair, general maintenance, brake service, and custom paint work for Finch vehicle owners.",
    localDescription:
      "Finch is a village in North Stormont Township, located north of Chesterville. The agricultural community depends on reliable vehicles for farm work and daily commutes. Our proximity makes us an accessible choice for Finch drivers needing quality auto repair.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service and inspection",
      "Oil changes for all vehicle types",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve the Finch area?",
        answer:
          "Yes, Finch is within our service area. Our Chesterville shop is a short drive south.",
      },
      {
        question: "Do you work on farm trucks?",
        answer:
          "Absolutely. Farm trucks and diesel vehicles are a big part of our business. We understand the demands of agricultural use.",
      },
      {
        question: "What makes and models do you service?",
        answer:
          "All makes and models — diesel and gas, domestic and import.",
      },
      {
        question: "Do you have a paint booth?",
        answer:
          "Yes, our purpose-built facility includes a professional downdraft paint booth for custom and collision work.",
      },
      {
        question: "How do I book service?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  crysler: {
    slug: "crysler",
    name: "Crysler",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair Services in Crysler, Ontario | Evan's Performance",
    metaDescription:
      "Crysler auto repair from nearby Chesterville. Diesel specialists, brake service, general maintenance & custom paint. North Stormont vehicles welcome. (613) 265-2418.",
    h1: "Auto Repair Services in Crysler, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Crysler and the North Stormont community. Our Chesterville shop is a convenient drive away, offering diesel repair, brake service, general maintenance, and custom paint work.",
    localDescription:
      "Crysler is a small village in North Stormont Township, east of Chesterville along County Road 13. The farming community relies on trucks and work vehicles, making quality auto repair service essential. Our nearby Chesterville facility provides accessible, professional vehicle service.",
    services: [
      "Diesel truck repair and service",
      "General auto repair for all makes",
      "Brake inspection and service",
      "Oil changes and routine maintenance",
      "Custom paint and collision repair",
    ],
    faqs: [
      {
        question: "How far are you from Crysler?",
        answer:
          "Our Chesterville shop is a short drive from Crysler — convenient for local residents.",
      },
      {
        question: "Do you repair diesel trucks?",
        answer:
          "Yes, diesel repair is one of our specialties. Powerstroke, Cummins, Duramax — we service all diesel platforms.",
      },
      {
        question: "Do you provide quotes before starting work?",
        answer:
          "Always. We diagnose and quote before starting any repair.",
      },
      {
        question: "Can you do paint work?",
        answer:
          "Yes, we have a professional paint booth for custom, collision, and restoration paint work.",
      },
      {
        question: "How do I reach you?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  berwick: {
    slug: "berwick",
    name: "Berwick",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair Services in Berwick, Ontario | Evan's Performance",
    metaDescription:
      "Berwick auto repair from local Chesterville shop. Diesel service, brakes, maintenance & paint. Serving North Stormont farm trucks & vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Berwick, Ontario",
    intro:
      "Evan's Performance serves Berwick and the surrounding North Stormont area with professional auto repair. Our Chesterville facility provides diesel repair, general maintenance, brake service, and custom paint work for Berwick vehicle owners.",
    localDescription:
      "Berwick is a small community in North Stormont Township, located east of Finch. The agricultural area depends on trucks and work vehicles, and our nearby Chesterville shop provides quality auto repair service without the long drive to a city.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Berwick?",
        answer:
          "Yes, Berwick is within our service area. Our Chesterville shop is accessible from Berwick.",
      },
      {
        question: "What vehicles do you work on?",
        answer:
          "All makes and models — diesel trucks, gas vehicles, cars, and SUVs.",
      },
      {
        question: "Are you a diesel specialist?",
        answer:
          "Yes, we specialize in Powerstroke and other diesel platforms while also being a full-service auto repair shop.",
      },
      {
        question: "Do you do collision repair?",
        answer:
          "Yes, including bodywork and professional paint refinishing in our paint booth.",
      },
      {
        question: "How do I book?",
        answer:
          "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "riverside-heights": {
    slug: "riverside-heights",
    name: "Riverside Heights",
    region: "South Dundas",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair Services in Riverside Heights, Ontario | Evan's Performance",
    metaDescription:
      "Riverside Heights auto repair. Diesel trucks, brakes, general maintenance & custom paint for South Dundas vehicles. Expert service. (613) 265-2418.",
    h1: "Auto Repair Services in Riverside Heights, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Riverside Heights and the South Dundas area. Our Chesterville shop offers diesel repair, general maintenance, brake service, and custom paint work for all vehicle types.",
    localDescription:
      "Riverside Heights is a community in South Dundas near Morrisburg. Residents depend on reliable vehicles for commuting and daily life. Our Chesterville shop provides professional auto repair service that's worth the short drive.",
    services: [
      "Diesel truck repair",
      "General auto repair",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you service Riverside Heights vehicles?",
        answer: "Yes, many South Dundas customers bring their vehicles to our Chesterville shop.",
      },
      {
        question: "What do you specialize in?",
        answer: "Diesel truck repair and Powerstroke service, plus full-service auto repair for all makes and models.",
      },
      {
        question: "Do you have a paint booth?",
        answer: "Yes, our professional paint booth handles custom, collision, and restoration paint work.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
      {
        question: "Do you provide estimates?",
        answer: "Yes, we always provide a clear quote before starting any work.",
      },
    ],
  },

  "dixon-corners": {
    slug: "dixon-corners",
    name: "Dixon Corners",
    region: "South Dundas",
    nearestPrimary: "williamsburg",
    metaTitle: "Auto Repair Services in Dixon Corners, Ontario | Evan's Performance",
    metaDescription:
      "Dixon Corners auto repair. Diesel service, brakes & maintenance for South Dundas rural vehicles. Local expertise from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Dixon Corners, Ontario",
    intro:
      "Evan's Performance serves Dixon Corners and the South Dundas area with quality auto repair. Our nearby Chesterville shop handles diesel repair, general maintenance, brakes, and custom paint for rural vehicle owners.",
    localDescription:
      "Dixon Corners is a small rural community in South Dundas. The agricultural area means vehicles work hard, and our local expertise keeps them running reliably.",
    services: [
      "Diesel truck repair",
      "General auto repair",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Dixon Corners?",
        answer: "Yes, our Chesterville shop is accessible from Dixon Corners.",
      },
      {
        question: "Do you work on diesel trucks?",
        answer: "Yes, diesel repair is one of our core specialties.",
      },
      {
        question: "Can you do rust repair?",
        answer: "Yes, we do bodywork, welding, and professional paint refinishing.",
      },
      {
        question: "Do you provide quotes?",
        answer: "Always — we quote before starting any work.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  cardinal: {
    slug: "cardinal",
    name: "Cardinal",
    region: "South Dundas",
    nearestPrimary: "iroquois",
    metaTitle: "Auto Repair Services in Cardinal, Ontario | Evan's Performance",
    metaDescription:
      "Cardinal auto repair specialists. Diesel trucks, brakes, general maintenance & custom paint. Serving South Dundas vehicle owners. (613) 265-2418.",
    h1: "Auto Repair Services in Cardinal, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Cardinal and the surrounding South Dundas area. Our Chesterville shop offers expert diesel repair, general maintenance, brake service, and custom paint work for Cardinal vehicle owners.",
    localDescription:
      "Cardinal is a village in South Dundas Township along the St. Lawrence River. The community's mix of commuters, trades workers, and farming families all need reliable vehicle service. Our Chesterville shop provides quality auto repair that's worth the drive.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "How far is your shop from Cardinal?",
        answer: "Our Chesterville shop is about 30 minutes from Cardinal. Many South Dundas customers find the drive worthwhile for our quality and expertise.",
      },
      {
        question: "Do you specialize in diesel trucks?",
        answer: "Yes, Powerstroke diesel is our specialty, and we also service Cummins, Duramax, and all other diesel platforms.",
      },
      {
        question: "Do you do collision repair?",
        answer: "Yes, including bodywork and professional paint refinishing in our paint booth.",
      },
      {
        question: "Do you service all vehicle makes?",
        answer: "Yes — domestic, import, gas, and diesel. All makes and models welcome.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  mariatown: {
    slug: "mariatown",
    name: "Mariatown",
    region: "South Dundas",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair Services in Mariatown, Ontario | Evan's Performance",
    metaDescription:
      "Mariatown auto repair from Evan's Performance. Diesel service, brakes, maintenance & custom paint for South Dundas vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Mariatown, Ontario",
    intro:
      "Evan's Performance serves Mariatown and the South Dundas area with professional auto repair. Our Chesterville facility offers diesel repair, brake service, general maintenance, and custom paint work.",
    localDescription:
      "Mariatown is a small community in South Dundas near Morrisburg. Residents rely on their vehicles for daily commutes and farm work. Our Chesterville shop provides accessible, quality auto repair.",
    services: [
      "Diesel truck repair",
      "General auto repair",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Mariatown?",
        answer: "Yes, our Chesterville shop serves all of South Dundas including Mariatown.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel repair, plus full-service auto repair for all makes and models.",
      },
      {
        question: "Do you have a paint booth?",
        answer: "Yes, a professional downdraft paint booth for custom and collision work.",
      },
      {
        question: "Do you give quotes first?",
        answer: "Always — clear diagnosis and quote before any work begins.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  avonmore: {
    slug: "avonmore",
    name: "Avonmore",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Avonmore, Ontario | Evan's Performance",
    metaDescription:
      "Avonmore auto repair from local experts. Diesel trucks, brakes & maintenance for North Stormont vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Avonmore, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Avonmore and the North Stormont area. Diesel repair, brake service, general maintenance, and custom paint — all available at our Chesterville facility.",
    localDescription:
      "Avonmore is a village in North Stormont with a strong agricultural community. Our Chesterville shop provides accessible auto repair for Avonmore vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Avonmore?",
        answer: "Yes, our Chesterville shop is accessible from Avonmore.",
      },
      {
        question: "Do you work on diesel trucks?",
        answer: "Yes, diesel repair is one of our core specialties.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "moose-creek": {
    slug: "moose-creek",
    name: "Moose Creek",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Moose Creek, Ontario | Evan's Performance",
    metaDescription:
      "Moose Creek auto repair. Diesel trucks, brakes & general maintenance from Evan's Performance in Chesterville. (613) 265-2418.",
    h1: "Auto Repair Services in Moose Creek, Ontario",
    intro:
      "Evan's Performance serves Moose Creek with quality auto repair from our Chesterville shop. Diesel repair, brakes, maintenance, and custom paint for all vehicle types.",
    localDescription:
      "Moose Creek is a community in North Stormont Township. Our Chesterville facility provides quality auto repair service for Moose Creek vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Moose Creek?",
        answer: "Yes, we serve all of North Stormont from our Chesterville shop.",
      },
      {
        question: "What do you specialize in?",
        answer: "Powerstroke diesel, plus full-service auto repair for all makes.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  monkland: {
    slug: "monkland",
    name: "Monkland",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Monkland, Ontario | Evan's Performance",
    metaDescription:
      "Monkland auto repair. Diesel service, brakes & maintenance from Evan's Performance. Serving North Stormont. (613) 265-2418.",
    h1: "Auto Repair Services in Monkland, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Monkland and the North Stormont area from our Chesterville facility.",
    localDescription:
      "Monkland is a small community in North Stormont along Highway 43. Our Chesterville shop is an accessible option for quality auto repair.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Monkland?",
        answer: "Yes, our Chesterville shop serves all of North Stormont.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models — diesel trucks, gas vehicles, cars, and SUVs.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "long-sault": {
    slug: "long-sault",
    name: "Long Sault",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Long Sault, Ontario | Evan's Performance",
    metaDescription:
      "Long Sault auto repair. Diesel trucks, brakes & general maintenance from Evan's Performance. Serving South Stormont. (613) 265-2418.",
    h1: "Auto Repair Services in Long Sault, Ontario",
    intro:
      "Evan's Performance serves Long Sault with professional auto repair from our Chesterville facility. Diesel repair, brakes, general maintenance, and custom paint for South Stormont vehicle owners.",
    localDescription:
      "Long Sault is a community in South Stormont Township. Our Chesterville shop provides quality auto repair for Long Sault drivers, including diesel truck service, brake repair, and custom paint work.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Long Sault?",
        answer: "Yes, we serve South Stormont from our Chesterville facility.",
      },
      {
        question: "Do you work on diesel trucks?",
        answer: "Yes, diesel repair is one of our specialties.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  ingleside: {
    slug: "ingleside",
    name: "Ingleside",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Ingleside, Ontario | Evan's Performance",
    metaDescription:
      "Ingleside auto repair. Diesel service, brakes & maintenance for South Stormont vehicles from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Ingleside, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Ingleside and the South Stormont area. Our Chesterville facility offers diesel repair, general maintenance, and custom paint work.",
    localDescription:
      "Ingleside is a community in South Stormont Township along the St. Lawrence. Our Chesterville shop provides quality auto repair for Ingleside vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Ingleside?",
        answer: "Yes, our Chesterville shop serves South Stormont communities.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel repair, plus full-service auto repair for all makes.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "st-andrews-west": {
    slug: "st-andrews-west",
    name: "St. Andrews West",
    region: "South Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in St. Andrews West, Ontario | Evan's Performance",
    metaDescription:
      "St. Andrews West auto repair. Diesel trucks, brakes & maintenance from local experts at Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in St. Andrews West, Ontario",
    intro:
      "Evan's Performance serves St. Andrews West with quality auto repair from our Chesterville facility. Diesel repair, brakes, maintenance, and custom paint for all vehicles.",
    localDescription:
      "St. Andrews West is a community in South Stormont near Cornwall. Our Chesterville shop provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve St. Andrews West?",
        answer: "Yes, our Chesterville shop serves South Stormont communities.",
      },
      {
        question: "Do you specialize in diesel?",
        answer: "Yes, Powerstroke diesel is our specialty, plus all diesel platforms and gas vehicles.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  newington: {
    slug: "newington",
    name: "Newington",
    region: "South Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Newington, Ontario | Evan's Performance",
    metaDescription:
      "Newington auto repair from Evan's Performance in Chesterville. Diesel trucks, brakes & general maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Newington, Ontario",
    intro:
      "Evan's Performance serves Newington with professional auto repair from our Chesterville shop. Diesel service, brakes, maintenance, and custom paint.",
    localDescription:
      "Newington is a community in South Stormont. Our nearby Chesterville facility provides accessible auto repair for Newington vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Newington?",
        answer: "Yes, we serve South Stormont from our Chesterville shop.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models — diesel trucks, gas vehicles, cars, and SUVs.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  lunenburg: {
    slug: "lunenburg",
    name: "Lunenburg",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Lunenburg, Ontario | Evan's Performance",
    metaDescription:
      "Lunenburg auto repair. Diesel service, brakes & maintenance from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Lunenburg, Ontario",
    intro:
      "Evan's Performance provides auto repair services to Lunenburg from our Chesterville facility. Diesel repair, brakes, maintenance, and custom paint.",
    localDescription:
      "Lunenburg is a community in South Stormont. Our Chesterville shop provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Lunenburg?",
        answer: "Yes, our Chesterville shop serves all of South Stormont.",
      },
      {
        question: "Do you work on diesel trucks?",
        answer: "Yes, diesel repair is a core specialty.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  alexandria: {
    slug: "alexandria",
    name: "Alexandria",
    region: "North Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Alexandria, Ontario | Evan's Performance",
    metaDescription:
      "Alexandria auto repair from Evan's Performance. Diesel trucks, brakes, maintenance & custom paint for North Glengarry vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Alexandria, Ontario",
    intro:
      "Evan's Performance serves Alexandria and the North Glengarry area with quality auto repair from our Chesterville facility. Diesel repair, general maintenance, brake service, and custom paint for all vehicle types.",
    localDescription:
      "Alexandria is the largest community in North Glengarry Township, serving as a commercial centre for the surrounding agricultural area. Many residents depend on trucks for farm work and trades, making quality auto repair service essential. Our Chesterville shop is an accessible option for Alexandria drivers seeking expert diesel and general repair service.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Alexandria?",
        answer: "Yes, we serve North Glengarry from our Chesterville facility. Many Alexandria customers drive to us for our diesel expertise and quality work.",
      },
      {
        question: "Do you specialize in diesel trucks?",
        answer: "Yes, Powerstroke diesel is our specialty, and we also service Cummins, Duramax, and all other platforms.",
      },
      {
        question: "Do you have a paint booth?",
        answer: "Yes, our professional paint booth handles custom, collision, and restoration paint work.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  maxville: {
    slug: "maxville",
    name: "Maxville",
    region: "North Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Maxville, Ontario | Evan's Performance",
    metaDescription:
      "Maxville auto repair. Diesel trucks, brakes & maintenance from Evan's Performance. Serving North Glengarry. (613) 265-2418.",
    h1: "Auto Repair Services in Maxville, Ontario",
    intro:
      "Evan's Performance serves Maxville with professional auto repair from our Chesterville shop. Diesel repair, brakes, general maintenance, and custom paint work.",
    localDescription:
      "Maxville is a village in North Glengarry known for the Highland Games. The farming community relies on quality auto repair, and our Chesterville shop is an accessible option.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Maxville?",
        answer: "Yes, we serve North Glengarry from our Chesterville facility.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel, plus full-service auto repair for all makes and models.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  dalkeith: {
    slug: "dalkeith",
    name: "Dalkeith",
    region: "North Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Dalkeith, Ontario | Evan's Performance",
    metaDescription:
      "Dalkeith auto repair. Diesel service & general maintenance from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Dalkeith, Ontario",
    intro:
      "Evan's Performance provides auto repair to Dalkeith and North Glengarry from our Chesterville facility.",
    localDescription:
      "Dalkeith is a rural community in North Glengarry. Our Chesterville shop provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Dalkeith?",
        answer: "Yes, we serve North Glengarry communities.",
      },
      {
        question: "Do you work on diesel?",
        answer: "Yes, diesel repair is one of our core specialties.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "glen-robertson": {
    slug: "glen-robertson",
    name: "Glen Robertson",
    region: "North Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Glen Robertson, Ontario | Evan's Performance",
    metaDescription:
      "Glen Robertson auto repair from Evan's Performance. Diesel trucks, brakes & maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Glen Robertson, Ontario",
    intro:
      "Evan's Performance serves Glen Robertson with auto repair from our Chesterville shop. Diesel repair, brakes, and general maintenance.",
    localDescription:
      "Glen Robertson is a community in North Glengarry. Our Chesterville facility provides accessible auto repair for local drivers.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Glen Robertson?",
        answer: "Yes, our Chesterville shop serves North Glengarry.",
      },
      {
        question: "What do you specialize in?",
        answer: "Powerstroke diesel, plus full-service auto repair.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  dunvegan: {
    slug: "dunvegan",
    name: "Dunvegan",
    region: "North Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Dunvegan, Ontario | Evan's Performance",
    metaDescription:
      "Dunvegan auto repair from Evan's Performance. Diesel service & general maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Dunvegan, Ontario",
    intro:
      "Evan's Performance provides auto repair to Dunvegan and the North Glengarry area from our Chesterville facility.",
    localDescription:
      "Dunvegan is a rural hamlet in North Glengarry. Our Chesterville shop is an accessible option for quality vehicle service.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Dunvegan?",
        answer: "Yes, we serve North Glengarry from our Chesterville shop.",
      },
      {
        question: "Do you work on farm trucks?",
        answer: "Absolutely — farm trucks and diesel vehicles are a big part of our business.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  lancaster: {
    slug: "lancaster",
    name: "Lancaster",
    region: "South Glengarry",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Lancaster, Ontario | Evan's Performance",
    metaDescription:
      "Lancaster auto repair from Evan's Performance. Diesel trucks, brakes & general maintenance for South Glengarry. (613) 265-2418.",
    h1: "Auto Repair Services in Lancaster, Ontario",
    intro:
      "Evan's Performance serves Lancaster and the South Glengarry area with quality auto repair from our Chesterville facility. Diesel repair, brakes, general maintenance, and custom paint.",
    localDescription:
      "Lancaster is a village in South Glengarry Township along the 401 and near the Quebec border. The mix of commuters, farmers, and cottagers all need reliable vehicle service. Our Chesterville shop provides expert auto repair that's worth the drive.",
    services: [
      "Diesel truck repair",
      "General auto repair",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Lancaster?",
        answer: "Yes, we serve South Glengarry from our Chesterville facility. Many Lancaster customers drive to us for our diesel expertise.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models — diesel trucks, gas vehicles, cars, SUVs, and classics.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  williamstown: {
    slug: "williamstown",
    name: "Williamstown",
    region: "South Glengarry",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Williamstown, Ontario | Evan's Performance",
    metaDescription:
      "Williamstown auto repair. Diesel trucks, brakes & maintenance from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Williamstown, Ontario",
    intro:
      "Evan's Performance serves Williamstown with auto repair from our Chesterville shop. Diesel repair, brakes, and general maintenance for South Glengarry vehicles.",
    localDescription:
      "Williamstown is a historic village in South Glengarry. Our Chesterville facility provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Williamstown?",
        answer: "Yes, our Chesterville shop serves South Glengarry.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel, plus full-service auto repair for all makes.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  martintown: {
    slug: "martintown",
    name: "Martintown",
    region: "South Glengarry",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Martintown, Ontario | Evan's Performance",
    metaDescription:
      "Martintown auto repair from Evan's Performance. Diesel service, brakes & maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Martintown, Ontario",
    intro:
      "Evan's Performance serves Martintown with quality auto repair from our Chesterville facility.",
    localDescription:
      "Martintown is a community in South Glengarry along the Raisin River. Our Chesterville shop provides accessible auto repair for local drivers.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Martintown?",
        answer: "Yes, we serve South Glengarry from our Chesterville shop.",
      },
      {
        question: "Do you work on diesel?",
        answer: "Yes, diesel is one of our specialties.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  "glen-walter": {
    slug: "glen-walter",
    name: "Glen Walter",
    region: "South Glengarry",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Glen Walter, Ontario | Evan's Performance",
    metaDescription:
      "Glen Walter auto repair. Diesel trucks, brakes & maintenance from Evan's Performance. (613) 265-2418.",
    h1: "Auto Repair Services in Glen Walter, Ontario",
    intro:
      "Evan's Performance provides auto repair to Glen Walter and South Glengarry from our Chesterville facility.",
    localDescription:
      "Glen Walter is a community in South Glengarry near Cornwall. Our Chesterville shop provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Glen Walter?",
        answer: "Yes, our Chesterville shop serves South Glengarry communities.",
      },
      {
        question: "What vehicles do you work on?",
        answer: "All makes and models — diesel trucks, gas vehicles, and more.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  summerstown: {
    slug: "summerstown",
    name: "Summerstown",
    region: "South Glengarry",
    nearestPrimary: "morrisburg",
    metaTitle: "Auto Repair in Summerstown, Ontario | Evan's Performance",
    metaDescription:
      "Summerstown auto repair from Evan's Performance. Diesel service & general maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Summerstown, Ontario",
    intro:
      "Evan's Performance serves Summerstown with auto repair from our Chesterville facility. Diesel repair, brakes, and general maintenance.",
    localDescription:
      "Summerstown is a community in South Glengarry along the St. Lawrence. Our Chesterville shop provides quality auto repair for local drivers.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Summerstown?",
        answer: "Yes, our Chesterville shop serves South Glengarry.",
      },
      {
        question: "Do you work on diesel?",
        answer: "Yes, diesel is a core specialty.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  bainsville: {
    slug: "bainsville",
    name: "Bainsville",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "Auto Repair in Bainsville, Ontario | Evan's Performance",
    metaDescription:
      "Bainsville auto repair from Evan's Performance. Diesel trucks, brakes & maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Bainsville, Ontario",
    intro:
      "Evan's Performance serves Bainsville with auto repair from our Chesterville facility. Diesel repair, brakes, and general maintenance.",
    localDescription:
      "Bainsville is a community in South Glengarry near the Quebec border. Our Chesterville shop is available for quality auto repair service.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Bainsville?",
        answer: "Yes, we serve South Glengarry from our Chesterville shop.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel, plus full-service auto repair.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  embrun: {
    slug: "embrun",
    name: "Embrun",
    region: "Russell",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Embrun, Ontario | Evan's Performance",
    metaDescription:
      "Embrun auto repair from Evan's Performance. Diesel trucks, brakes, maintenance & custom paint. Serving Russell Township. (613) 265-2418.",
    h1: "Auto Repair Services in Embrun, Ontario",
    intro:
      "Evan's Performance serves Embrun and the Russell Township area with quality auto repair from our Chesterville facility. Diesel repair, general maintenance, brakes, and custom paint for all vehicle types.",
    localDescription:
      "Embrun is a growing community in Russell Township, east of Ottawa. Many residents commute to Ottawa but also maintain trucks and vehicles for rural living. Our Chesterville shop provides an alternative to city dealerships with personalized, expert service — especially for diesel truck owners.",
    services: [
      "Diesel truck repair and Powerstroke service",
      "General auto repair and maintenance",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Embrun?",
        answer: "Yes, our Chesterville shop is a convenient drive from Embrun, and many Russell Township customers come to us for diesel expertise.",
      },
      {
        question: "Do you specialize in diesel?",
        answer: "Yes, Powerstroke diesel is our specialty, plus we service all diesel and gas vehicles.",
      },
      {
        question: "Do you have a paint booth?",
        answer: "Yes, our purpose-built facility includes a professional paint booth.",
      },
      {
        question: "How do I contact you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  russell: {
    slug: "russell",
    name: "Russell",
    region: "Russell",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Russell, Ontario | Evan's Performance",
    metaDescription:
      "Russell auto repair from Evan's Performance. Diesel trucks, brakes & maintenance for Russell Township vehicles. (613) 265-2418.",
    h1: "Auto Repair Services in Russell, Ontario",
    intro:
      "Evan's Performance serves Russell with professional auto repair from our Chesterville shop. Diesel repair, brakes, general maintenance, and custom paint.",
    localDescription:
      "Russell is a community in Russell Township southeast of Ottawa. Many residents drive trucks and SUVs for rural living. Our Chesterville shop provides expert auto repair, especially for diesel vehicles.",
    services: [
      "Diesel truck repair",
      "General auto repair",
      "Brake service",
      "Oil changes",
      "Custom paint and bodywork",
    ],
    faqs: [
      {
        question: "Do you serve Russell?",
        answer: "Yes, we serve Russell Township from our Chesterville facility.",
      },
      {
        question: "What's your specialty?",
        answer: "Powerstroke diesel repair, plus full-service auto repair for all makes.",
      },
      {
        question: "How do I book?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },

  limoges: {
    slug: "limoges",
    name: "Limoges",
    region: "Russell",
    nearestPrimary: "chesterville",
    metaTitle: "Auto Repair in Limoges, Ontario | Evan's Performance",
    metaDescription:
      "Limoges auto repair from Evan's Performance. Diesel trucks, brakes & maintenance. (613) 265-2418.",
    h1: "Auto Repair Services in Limoges, Ontario",
    intro:
      "Evan's Performance serves Limoges with auto repair from our Chesterville facility. Diesel repair, brakes, and general maintenance.",
    localDescription:
      "Limoges is a growing community in Russell Township. Our Chesterville shop provides quality auto repair for local vehicle owners.",
    services: ["Diesel repair", "General auto repair", "Brake service", "Oil changes", "Custom paint"],
    faqs: [
      {
        question: "Do you serve Limoges?",
        answer: "Yes, we serve Russell Township from our Chesterville shop.",
      },
      {
        question: "Do you work on diesel?",
        answer: "Yes, diesel is one of our specialties.",
      },
      {
        question: "How do I reach you?",
        answer: "Call (613) 265-2418 or email info@evansperformance.ca.",
      },
    ],
  },
};

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations[slug];
}

export function getSecondaryLocationBySlug(
  slug: string
): SecondaryLocationData | undefined {
  return secondaryLocations[slug];
}

export function getAllLocations(): LocationData[] {
  return Object.values(locations);
}

export function getAllSecondaryLocations(): SecondaryLocationData[] {
  return Object.values(secondaryLocations);
}

export function getLocationsByRegion(region: Region): LocationData[] {
  return Object.values(locations).filter((loc) => loc.region === region);
}

export function getSecondaryLocationsByRegion(
  region: Region
): SecondaryLocationData[] {
  return Object.values(secondaryLocations).filter((loc) => loc.region === region);
}

export function getPriorityLocationSlugs(): string[] {
  return Object.keys(locations);
}

export function getSecondaryLocationSlugs(): string[] {
  return Object.keys(secondaryLocations);
}

export function getAllLocationSlugs(): string[] {
  return [...Object.keys(locations), ...Object.keys(secondaryLocations)];
}
