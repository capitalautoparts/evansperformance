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
    category: "Heating",
    items: [
      { name: "Furnace Installation", href: "/services/furnace-installation" },
      { name: "Furnace Repair", href: "/services/furnace-repair" },
      { name: "Furnace Maintenance", href: "/services/furnace-maintenance" },
      { name: "Heat Pumps", href: "/services/heat-pumps" },
      { name: "Boiler Services", href: "/services/boiler-services" },
    ],
  },
  {
    category: "Cooling",
    items: [
      { name: "AC Installation", href: "/services/ac-installation" },
      { name: "AC Repair", href: "/services/ac-repair" },
      { name: "AC Maintenance", href: "/services/ac-maintenance" },
      { name: "Ductless Mini-Splits", href: "/services/ductless-mini-splits" },
    ],
  },
  {
    category: "Other Services",
    items: [
      { name: "Indoor Air Quality", href: "/services/indoor-air-quality" },
      { name: "Duct Cleaning", href: "/services/duct-cleaning" },
      { name: "Thermostat Installation", href: "/services/thermostat-installation" },
      { name: "Maintenance Plans", href: "/services/maintenance-plans" },
    ],
  },
];

export const serviceAreas = {
  // Dundas
  northDundas: [
    // Primary
    { name: "Winchester", slug: "winchester" },
    { name: "Chesterville", slug: "chesterville" },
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
    { name: "Embrun", slug: "embrun" },
    { name: "Russell", slug: "russell" },
    { name: "Limoges", slug: "limoges" },
  ],
};

export const footerNavigation = {
  services: [
    { name: "Furnace Repair", href: "/services/furnace-repair" },
    { name: "AC Installation", href: "/services/ac-installation" },
    { name: "Heat Pumps", href: "/services/heat-pumps" },
    { name: "Duct Cleaning", href: "/services/duct-cleaning" },
    { name: "Maintenance Plans", href: "/services/maintenance-plans" },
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
