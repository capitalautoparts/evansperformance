export interface LocationFAQ {
  question: string;
  answer: string;
}

export interface LocationData {
  slug: string;
  name: string;
  region: "North Dundas" | "South Dundas";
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
    metaTitle: "HVAC Services in Winchester, Ontario | Alpine Air Heating & Cooling",
    metaDescription:
      "Professional heating and cooling services in Winchester, Ontario. Furnace repair, AC installation, heat pumps, and more. Local HVAC experts serving North Dundas.",
    h1: "HVAC Services in Winchester, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Winchester and the surrounding North Dundas community with comprehensive heating and cooling services. As a locally-owned HVAC company, we understand the unique climate challenges of Eastern Ontario and provide solutions designed for our cold winters and humid summers. Whether you need emergency furnace repair, a new air conditioning system, or regular maintenance to keep your equipment running efficiently, our certified technicians deliver prompt, professional service to Winchester homeowners.",
    localContent:
      "Winchester serves as the administrative centre of North Dundas Township, with a rich history dating back to the mid-1800s. This vibrant community of approximately 2,200 residents enjoys small-town charm while having access to amenities and services. The local economy includes agriculture, small businesses, and service industries, with many residents commuting to nearby Ottawa for work. Winchester's older housing stock, including many century homes and post-war builds, presents unique HVAC challenges that our experienced team understands well. We've helped countless Winchester homeowners upgrade aging heating systems, add modern air conditioning, and improve indoor air quality. Our familiarity with local building styles means we know which solutions work best for Winchester homes.",
    whyChooseUs: [
      {
        title: "Local Knowledge and Response",
        description:
          "Based in the North Dundas area, we respond quickly to Winchester service calls. When your furnace stops working on a cold January night, you need a local team who can be there fast, not a company dispatching from Ottawa.",
      },
      {
        title: "Experience with Local Homes",
        description:
          "Winchester's mix of heritage homes, farmhouses, and modern builds each have different HVAC needs. We've worked on all types and understand the challenges of heating and cooling older structures as well as new construction.",
      },
      {
        title: "Community Commitment",
        description:
          "We live and work in this community. Our reputation matters to us, and we build relationships with our customers through honest service and quality work that lasts.",
      },
      {
        title: "Complete HVAC Services",
        description:
          "From furnace and AC installation to repairs, maintenance, and indoor air quality solutions, we handle all your heating and cooling needs with one trusted local provider.",
      },
    ],
    servicesHighlight:
      "Winchester homeowners trust Alpine Air for furnace installation and repair, air conditioning services, heat pump systems, boiler service, duct cleaning, smart thermostat installation, and annual maintenance plans. We service all major HVAC brands and offer energy-efficient equipment options that help reduce heating and cooling costs.",
    nearbyCommunities: [
      "Chesterville",
      "Morewood",
      "Hallville",
      "Mountain",
      "South Mountain",
      "Inkerman",
      "Marionville",
    ],
    faqs: [
      {
        question: "How quickly can you respond to HVAC emergencies in Winchester?",
        answer:
          "We prioritize emergency calls from Winchester and surrounding areas. Our proximity to the community means we can typically respond same-day for urgent heating or cooling failures, with many emergencies addressed within hours.",
      },
      {
        question: "Do you service older homes in Winchester?",
        answer:
          "We have extensive experience with Winchester's older homes, including century properties and those with unique layouts. We understand the challenges of adding modern HVAC to older structures and can recommend solutions that work with your home's character.",
      },
      {
        question: "What HVAC brands do you recommend for Winchester homes?",
        answer:
          "We install quality equipment from Lennox, Carrier, Trane, Goodman, and other trusted brands. For Winchester's climate, we often recommend cold-climate heat pumps and high-efficiency furnaces that handle our harsh winters efficiently.",
      },
      {
        question: "Do you offer financing for HVAC installation in Winchester?",
        answer:
          "Yes, we offer flexible financing options to help Winchester homeowners afford new heating and cooling systems. Contact us to discuss payment plans that fit your budget.",
      },
      {
        question: "Can you help improve energy efficiency in my Winchester home?",
        answer:
          "We help many Winchester homeowners reduce energy bills through high-efficiency equipment, smart thermostats, proper system sizing, and regular maintenance. We can assess your current system and recommend cost-effective improvements.",
      },
    ],
  },

  morrisburg: {
    slug: "morrisburg",
    name: "Morrisburg",
    region: "South Dundas",
    metaTitle: "HVAC Services in Morrisburg, Ontario | Alpine Air Heating & Cooling",
    metaDescription:
      "Expert heating and cooling services in Morrisburg, Ontario. Furnace repair, AC installation, and HVAC maintenance. Serving South Dundas with reliable service.",
    h1: "HVAC Services in Morrisburg, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides professional HVAC services to Morrisburg and the South Dundas community. Located along the scenic St. Lawrence River, Morrisburg experiences the full range of Eastern Ontario weather, from frigid winters to humid summers. Our team delivers reliable heating and cooling solutions tailored to local conditions, helping Morrisburg homeowners stay comfortable year-round while managing energy costs. From routine maintenance to complete system installations, we're your local HVAC experts.",
    localContent:
      "Morrisburg has a fascinating history, with the original village relocated in the 1950s during the St. Lawrence Seaway construction. Today, this community of approximately 2,300 residents serves as a service centre for South Dundas Township. The town's proximity to the St. Lawrence creates unique microclimates, with river influence moderating some temperature extremes but also bringing humidity challenges. Morrisburg's housing includes relocated heritage homes, mid-century builds, and newer construction, each with distinct HVAC considerations. Many homes in the area use oil or propane heat due to limited natural gas availability, though heat pump technology is increasingly popular for reducing fuel dependence. Our experience with Morrisburg homes means we understand these local factors and can recommend appropriate heating and cooling solutions.",
    whyChooseUs: [
      {
        title: "Understanding of South Dundas Needs",
        description:
          "We know that many Morrisburg homes rely on oil, propane, or electric heat. We help homeowners evaluate options including modern heat pumps that can reduce or eliminate fossil fuel dependence while maintaining comfort.",
      },
      {
        title: "Reliable Service You Can Count On",
        description:
          "When temperatures drop and your heating system fails, you need responsive service. We prioritize emergency calls and work efficiently to restore your comfort quickly.",
      },
      {
        title: "Energy-Efficient Solutions",
        description:
          "With varying fuel costs in the South Dundas area, we help homeowners choose equipment and strategies that balance upfront costs with long-term operating expenses.",
      },
      {
        title: "Full-Service HVAC Provider",
        description:
          "Installation, repair, maintenance, and air quality services—we handle all your heating and cooling needs with professionalism and expertise.",
      },
    ],
    servicesHighlight:
      "Morrisburg residents count on Alpine Air for furnace and boiler service, air conditioning installation and repair, cold-climate heat pumps, oil-to-electric conversions, duct cleaning, indoor air quality solutions, and comprehensive maintenance plans. We service all equipment types and help homeowners navigate heating options.",
    nearbyCommunities: [
      "Iroquois",
      "Williamsburg",
      "Riverside Heights",
      "Mariatown",
      "Brinston",
      "Dixon Corners",
      "Dundela",
    ],
    faqs: [
      {
        question: "Can you convert my oil furnace to a heat pump in Morrisburg?",
        answer:
          "Yes, we specialize in helping Morrisburg homeowners transition from oil heat to efficient heat pump systems. Modern cold-climate heat pumps work effectively in our winters and can significantly reduce heating costs compared to oil.",
      },
      {
        question: "Do you service both oil and propane heating systems?",
        answer:
          "We service all heating system types common in the Morrisburg area, including oil furnaces, propane systems, and electric heating. We can also help you evaluate switching to more efficient alternatives.",
      },
      {
        question: "What's the best heating option for Morrisburg without natural gas?",
        answer:
          "Cold-climate heat pumps are increasingly popular in Morrisburg as an efficient alternative to oil or propane. They provide both heating and cooling from one system. We can assess your home and provide recommendations based on your specific situation.",
      },
      {
        question: "How does river proximity affect HVAC needs in Morrisburg?",
        answer:
          "The St. Lawrence moderates some temperature extremes but increases humidity. We often recommend whole-home humidity control solutions alongside heating and cooling systems to maintain comfort and protect homes from moisture-related issues.",
      },
      {
        question: "Do you offer emergency HVAC service to Morrisburg?",
        answer:
          "Yes, we provide emergency heating and cooling service to Morrisburg and throughout South Dundas. We understand that system failures don't wait for convenient times and prioritize urgent calls.",
      },
    ],
  },

  chesterville: {
    slug: "chesterville",
    name: "Chesterville",
    region: "North Dundas",
    metaTitle: "HVAC Services in Chesterville, Ontario | Alpine Air Heating & Cooling",
    metaDescription:
      "Reliable heating and cooling services in Chesterville, Ontario. Furnace repair, AC installation, maintenance plans. Local HVAC contractor serving North Dundas.",
    h1: "HVAC Services in Chesterville, Ontario",
    intro:
      "Alpine Air Heating and Cooling delivers quality HVAC services to Chesterville and the North Dundas area. This welcoming community deserves reliable heating and cooling from technicians who understand local needs. Whether you're dealing with a furnace that won't start, an air conditioner that's not cooling properly, or you're ready to upgrade to more efficient equipment, our team provides the expertise and service Chesterville homeowners depend on. We're committed to honest pricing, quality work, and building lasting relationships with our customers.",
    localContent:
      "Chesterville is a charming village in North Dundas Township with deep agricultural roots and a strong community spirit. The village sits along the South Nation River, with a mix of historic Main Street buildings and residential neighborhoods that have grown over generations. Chesterville's housing stock includes well-maintained older homes, mid-century family residences, and newer construction on the village edges. Many properties have been updated over the years, sometimes with HVAC additions that weren't originally designed into the homes. Our technicians are experienced with the challenges of adding or upgrading heating and cooling in Chesterville's varied housing, from ensuring proper ductwork design to selecting equipment that fits available spaces.",
    whyChooseUs: [
      {
        title: "Small-Town Service Standards",
        description:
          "We treat every customer the way we'd want to be treated. In a close community like Chesterville, reputation matters, and we earn trust through honest, quality service.",
      },
      {
        title: "Quick Local Response",
        description:
          "Being nearby means we can respond quickly when Chesterville residents need us. No waiting for a technician to drive from a distant city—we're local and ready to help.",
      },
      {
        title: "Experience with Village Homes",
        description:
          "Chesterville's mix of older and newer homes each present different HVAC opportunities. We've worked throughout the village and understand what solutions work best.",
      },
      {
        title: "Honest Recommendations",
        description:
          "We'll tell you what you need, not what costs the most. If a repair makes sense, we'll repair it. If replacement is the better investment, we'll explain why.",
      },
    ],
    servicesHighlight:
      "Chesterville homeowners rely on Alpine Air for furnace installation, repair, and maintenance, central air conditioning services, heat pump installation, ductless mini-split systems, indoor air quality solutions, and smart thermostat installation. We service all major brands and offer free quotes on new equipment.",
    nearbyCommunities: [
      "Winchester",
      "Finch",
      "Crysler",
      "Berwick",
      "Morewood",
      "Dunbar",
      "Goldfield",
    ],
    faqs: [
      {
        question: "How soon can you service my HVAC system in Chesterville?",
        answer:
          "We typically schedule Chesterville service calls within 1-2 business days for non-emergency issues. Emergency heating or cooling failures receive priority response, often same-day.",
      },
      {
        question: "Do you work on older homes in Chesterville?",
        answer:
          "Yes, we frequently work on Chesterville's older homes. We understand the unique challenges of adding modern HVAC to homes that weren't originally designed for it and can recommend practical solutions.",
      },
      {
        question: "What size furnace do I need for my Chesterville home?",
        answer:
          "Furnace sizing depends on your home's square footage, insulation, windows, and other factors. We perform proper load calculations to recommend correctly sized equipment—not too big, not too small—for efficient comfort.",
      },
      {
        question: "Can you add air conditioning to my Chesterville home?",
        answer:
          "Yes, we install central air conditioning and ductless mini-split systems. For homes with existing ductwork, central AC is often straightforward. For homes without ducts, mini-splits provide efficient cooling without major renovation.",
      },
      {
        question: "Do you offer maintenance plans for Chesterville residents?",
        answer:
          "Yes, our maintenance plans include scheduled seasonal tune-ups, priority service, and repair discounts. Plans keep your equipment running efficiently and help prevent unexpected breakdowns.",
      },
    ],
  },

  iroquois: {
    slug: "iroquois",
    name: "Iroquois",
    region: "South Dundas",
    metaTitle: "HVAC Services in Iroquois, Ontario | Alpine Air Heating & Cooling",
    metaDescription:
      "Professional heating and cooling services in Iroquois, Ontario. Furnace repair, AC installation, heat pumps. HVAC experts serving South Dundas homeowners.",
    h1: "HVAC Services in Iroquois, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Iroquois with professional heating and cooling services designed for South Dundas residents. This historic village along the St. Lawrence River needs reliable HVAC solutions to handle Eastern Ontario's demanding climate. Our certified technicians provide installation, repair, and maintenance services for all types of heating and cooling equipment. From emergency furnace repairs to planned AC installations, we're the HVAC company Iroquois homeowners trust for quality work and honest service.",
    localContent:
      "Iroquois is a historic village in South Dundas Township, relocated to higher ground during the St. Lawrence Seaway construction in the late 1950s. This unique history means much of the village's housing stock dates from the relocation era, with mid-century homes making up a significant portion of residences. The village's location along the St. Lawrence provides beautiful waterfront access but also brings humidity considerations for home comfort. Many Iroquois homes were built before central air conditioning was common, and some still use oil or propane heating. Our team helps homeowners navigate upgrade options, from adding modern cooling to transitioning away from oil heat. We understand Iroquois homes and provide practical recommendations based on each property's characteristics and the homeowner's goals.",
    whyChooseUs: [
      {
        title: "Knowledge of Local Housing",
        description:
          "Iroquois's relocated mid-century homes have specific characteristics we understand well. We know what works in these homes and can recommend appropriate HVAC solutions.",
      },
      {
        title: "Waterfront Climate Expertise",
        description:
          "Living near the St. Lawrence brings humidity challenges. We help Iroquois homeowners manage moisture with proper equipment sizing, humidity control, and ventilation solutions.",
      },
      {
        title: "Heating Fuel Flexibility",
        description:
          "Whether you're maintaining an oil system, considering propane, or interested in heat pump technology, we work with all fuel types and help you evaluate your options.",
      },
      {
        title: "Dependable Service",
        description:
          "When you call Alpine Air, you get responsive service from professionals who care about doing the job right. We stand behind our work and build relationships with our customers.",
      },
    ],
    servicesHighlight:
      "Iroquois homeowners depend on Alpine Air for furnace repair and installation, air conditioning services, heat pump systems ideal for replacing oil heat, boiler service, duct cleaning, whole-home humidity control, and regular maintenance to keep systems running efficiently.",
    nearbyCommunities: [
      "Morrisburg",
      "Cardinal",
      "Brinston",
      "Dundela",
      "Stampville",
      "Rainsville",
      "Pleasantville",
    ],
    faqs: [
      {
        question: "Is a heat pump a good option for my Iroquois home?",
        answer:
          "Heat pumps work well in Iroquois, providing efficient heating and cooling from one system. Modern cold-climate models handle our winters effectively. They're especially attractive for homes currently using oil or propane heat.",
      },
      {
        question: "How do I add air conditioning to my 1950s-60s Iroquois home?",
        answer:
          "Many Iroquois homes from the relocation era can accommodate central AC if ductwork exists or can be added. Ductless mini-splits are another excellent option that provides efficient cooling without major renovation.",
      },
      {
        question: "Do you service oil furnaces in Iroquois?",
        answer:
          "Yes, we service oil heating systems common in Iroquois. We can maintain your existing equipment or help you evaluate transitioning to more efficient alternatives like heat pumps.",
      },
      {
        question: "What about humidity problems in Iroquois homes?",
        answer:
          "River proximity increases humidity challenges. We recommend whole-home dehumidification, proper AC sizing, and ventilation solutions to manage moisture and maintain comfort in Iroquois homes.",
      },
      {
        question: "How can I reduce my heating costs in Iroquois?",
        answer:
          "Options include upgrading to high-efficiency equipment, installing a heat pump, adding a smart thermostat, and ensuring your system is properly maintained. We can assess your situation and recommend cost-effective improvements.",
      },
    ],
  },
};

// Additional communities served (for service area page listing)
export const additionalCommunities = [
  { name: "Mountain", region: "North Dundas" },
  { name: "South Mountain", region: "North Dundas" },
  { name: "Inkerman", region: "North Dundas" },
  { name: "Hallville", region: "North Dundas" },
  { name: "Morewood", region: "North Dundas" },
  { name: "Marionville", region: "North Dundas" },
  { name: "Finch", region: "North Dundas" },
  { name: "Crysler", region: "North Dundas" },
  { name: "Berwick", region: "North Dundas" },
  { name: "Williamsburg", region: "South Dundas" },
  { name: "Riverside Heights", region: "South Dundas" },
  { name: "Brinston", region: "South Dundas" },
  { name: "Dixon Corners", region: "South Dundas" },
  { name: "Cardinal", region: "South Dundas" },
  { name: "Mariatown", region: "South Dundas" },
];

export function getLocationBySlug(slug: string): LocationData | undefined {
  return locations[slug];
}

export function getAllLocations(): LocationData[] {
  return Object.values(locations);
}

export function getLocationsByRegion(
  region: "North Dundas" | "South Dundas"
): LocationData[] {
  return Object.values(locations).filter((loc) => loc.region === region);
}

export function getPriorityLocationSlugs(): string[] {
  return Object.keys(locations);
}
