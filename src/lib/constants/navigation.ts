export const mainNavigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Service Areas", href: "/service-areas" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export const serviceNavigation = [
  {
    category: "Diesel & Performance",
    items: [
      { name: "Diesel Repair & Diagnostics", href: "/services/diesel-repair-diagnostics" },
      { name: "Powerstroke Performance", href: "/services/powerstroke-performance" },
      { name: "Exhaust Systems", href: "/services/exhaust-systems" },
    ],
  },
  {
    category: "Auto Repair",
    items: [
      { name: "General Auto Repair", href: "/services/general-auto-repair" },
      { name: "Brake Service & Repair", href: "/services/brake-service-repair" },
      { name: "Suspension & Steering", href: "/services/suspension-steering" },
      { name: "Engine Diagnostics & Repair", href: "/services/engine-diagnostics-repair" },
      { name: "Transmission Service", href: "/services/transmission-service" },
      { name: "Oil Change & Maintenance", href: "/services/oil-change-maintenance" },
      { name: "Electrical & Wiring", href: "/services/electrical-wiring" },
    ],
  },
  {
    category: "Paint, Restoration & More",
    items: [
      { name: "Custom Paint & Bodywork", href: "/services/custom-paint-bodywork" },
      { name: "Vehicle Restoration", href: "/services/vehicle-restoration" },
      { name: "Pre-Purchase Inspections", href: "/services/pre-purchase-inspections" },
      { name: "Fleet Maintenance", href: "/services/fleet-maintenance" },
      { name: "Welding & Fabrication", href: "/services/welding-fabrication" },
    ],
  },
];

export const serviceAreas = {
  // Dundas
  northDundas: [
    // Primary
    { name: "Chesterville", slug: "chesterville" },
    { name: "Winchester", slug: "winchester" },
    { name: "Mountain", slug: "mountain" },
    { name: "South Mountain", slug: "south-mountain" },
    // Secondary
    { name: "Inkerman", slug: "inkerman" },
    { name: "Hallville", slug: "hallville" },
    { name: "Morewood", slug: "morewood" },
    { name: "Marionville", slug: "marionville" },
  ],
  southDundas: [
    // Primary
    { name: "Morrisburg", slug: "morrisburg" },
    { name: "Iroquois", slug: "iroquois" },
    { name: "Williamsburg", slug: "williamsburg" },
    { name: "Brinston", slug: "brinston" },
    // Secondary
    { name: "Riverside Heights", slug: "riverside-heights" },
    { name: "Dixon Corners", slug: "dixon-corners" },
    { name: "Cardinal", slug: "cardinal" },
    { name: "Mariatown", slug: "mariatown" },
  ],
  // Stormont
  northStormont: [
    // Primary
    { name: "Finch", slug: "finch" },
    { name: "Crysler", slug: "crysler" },
    { name: "Berwick", slug: "berwick" },
    { name: "Avonmore", slug: "avonmore" },
    { name: "Moose Creek", slug: "moose-creek" },
    // Secondary
    { name: "Monkland", slug: "monkland" },
  ],
  southStormont: [
    // Primary
    { name: "Long Sault", slug: "long-sault" },
    { name: "Ingleside", slug: "ingleside" },
    { name: "St. Andrews West", slug: "st-andrews-west" },
    // Secondary
    { name: "Newington", slug: "newington" },
    { name: "Lunenburg", slug: "lunenburg" },
  ],
  // Glengarry
  northGlengarry: [
    // Primary
    { name: "Alexandria", slug: "alexandria" },
    { name: "Maxville", slug: "maxville" },
    { name: "Dalkeith", slug: "dalkeith" },
    // Secondary
    { name: "Glen Robertson", slug: "glen-robertson" },
    { name: "Dunvegan", slug: "dunvegan" },
  ],
  southGlengarry: [
    // Primary
    { name: "Lancaster", slug: "lancaster" },
    { name: "Williamstown", slug: "williamstown" },
    { name: "Martintown", slug: "martintown" },
    // Secondary
    { name: "Glen Walter", slug: "glen-walter" },
    { name: "Summerstown", slug: "summerstown" },
    { name: "Bainsville", slug: "bainsville" },
  ],
  // Prescott-Russell
  russellTownship: [
    { name: "Russell", slug: "russell" },
    { name: "Embrun", slug: "embrun" },
    { name: "Limoges", slug: "limoges" },
    { name: "Vars", slug: "vars" },
    { name: "Metcalfe", slug: "metcalfe" },
  ],
};

export const footerNavigation = {
  services: [
    { name: "Diesel Repair & Diagnostics", href: "/services/diesel-repair-diagnostics" },
    { name: "Powerstroke Performance", href: "/services/powerstroke-performance" },
    { name: "General Auto Repair", href: "/services/general-auto-repair" },
    { name: "Custom Paint & Bodywork", href: "/services/custom-paint-bodywork" },
    { name: "Vehicle Restoration", href: "/services/vehicle-restoration" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Service Areas", href: "/service-areas" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
  ],
};
