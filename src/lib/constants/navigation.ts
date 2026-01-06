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
      { name: "AC Installation", href: "/services/air-conditioning-installation" },
      { name: "AC Repair", href: "/services/air-conditioning-repair" },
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
      { name: "Maintenance Plans", href: "/services/hvac-maintenance-plans" },
    ],
  },
];

export const serviceAreas = {
  northDundas: [
    { name: "Winchester", slug: "winchester" },
    { name: "Chesterville", slug: "chesterville" },
    { name: "Mountain", slug: "mountain" },
    { name: "South Mountain", slug: "south-mountain" },
    { name: "Inkerman", slug: "inkerman" },
    { name: "Hallville", slug: "hallville" },
    { name: "Morewood", slug: "morewood" },
  ],
  southDundas: [
    { name: "Morrisburg", slug: "morrisburg" },
    { name: "Iroquois", slug: "iroquois" },
    { name: "Williamsburg", slug: "williamsburg" },
    { name: "Brinston", slug: "brinston" },
    { name: "Dixons Corners", slug: "dixons-corners" },
    { name: "Winchester Springs", slug: "winchester-springs" },
    { name: "Riverside Heights", slug: "riverside-heights" },
  ],
};

export const footerNavigation = {
  services: [
    { name: "Furnace Repair", href: "/services/furnace-repair" },
    { name: "AC Installation", href: "/services/air-conditioning-installation" },
    { name: "Heat Pumps", href: "/services/heat-pumps" },
    { name: "Duct Cleaning", href: "/services/duct-cleaning" },
    { name: "Maintenance Plans", href: "/services/hvac-maintenance-plans" },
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
