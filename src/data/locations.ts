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
    metaTitle: "HVAC Services in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Winchester's trusted HVAC company. Same-day furnace repair, AC installation & heat pumps for North Dundas homes. Family-owned, locally operated. (613) 363-9011.",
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
    metaTitle: "HVAC Services in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Morrisburg heating & cooling experts. Emergency furnace service, AC installs, oil-to-heat-pump conversions. Serving South Dundas waterfront communities since day one.",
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
    metaTitle: "HVAC Services in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Chesterville HVAC services you can count on. Furnace tune-ups, central AC, ductless mini-splits & more. Quick response times for North Dundas village and rural homes.",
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
    metaTitle: "HVAC Services in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Iroquois HVAC specialists for Seaway Valley homes. Humidity control, efficient heating options & 24/7 emergency repairs. Understand mid-century homes like yours.",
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

  mountain: {
    slug: "mountain",
    name: "Mountain",
    region: "North Dundas",
    metaTitle: "HVAC Services in Mountain, Ontario | Alpine Air",
    metaDescription:
      "Mountain, ON heating and cooling for rural properties. Propane, oil & heat pump service. Faster response than Ottawa contractors. Farmhouse HVAC specialists.",
    h1: "HVAC Services in Mountain, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Mountain and the surrounding North Dundas area. This rural community deserves professional heating and cooling service from technicians who understand the unique needs of country properties. Whether you need emergency furnace repair, a new air conditioning system, or regular maintenance to keep your equipment running efficiently, our certified team delivers prompt, quality service to Mountain homeowners.",
    localContent:
      "Mountain is a rural community in North Dundas Township, characterized by its agricultural heritage and peaceful countryside setting. The area features a mix of historic farmhouses, rural properties, and newer country homes spread across the rolling landscape. Many Mountain properties are larger than typical village lots, with homes that may have additions built over generations. Heating challenges in the area include longer response times from Ottawa-based contractors and homes that weren't originally designed for modern HVAC systems. As a local company, we provide faster service to Mountain residents and understand the specific needs of rural Eastern Ontario homes, from sizing equipment for larger spaces to working with properties that rely on propane, oil, or electric heat.",
    whyChooseUs: [
      {
        title: "Rural Property Expertise",
        description:
          "Mountain's country homes and farmhouses have different HVAC needs than village properties. We understand these challenges and provide practical solutions for larger, rural properties.",
      },
      {
        title: "Faster Local Response",
        description:
          "Being based nearby means we can reach Mountain faster than contractors dispatching from Ottawa. When your heat goes out in winter, response time matters.",
      },
      {
        title: "All Heating Fuel Types",
        description:
          "We service propane, oil, and electric heating systems common in rural areas. We also install heat pumps for homeowners looking to reduce fuel costs.",
      },
      {
        title: "Honest Country Service",
        description:
          "We provide straightforward recommendations and fair pricing. No unnecessary upselling—just honest advice about what your home needs.",
      },
    ],
    servicesHighlight:
      "Mountain homeowners trust Alpine Air for furnace installation and repair, air conditioning services, heat pump systems, propane and oil heating service, duct cleaning, smart thermostats, and maintenance plans that keep rural homes comfortable year-round.",
    nearbyCommunities: [
      "South Mountain",
      "Inkerman",
      "Hallville",
      "Winchester",
      "Kemptville",
      "Oxford Mills",
      "Burritts Rapids",
    ],
    faqs: [
      {
        question: "Do you service rural properties in Mountain?",
        answer:
          "Yes, we regularly service rural homes and farms throughout the Mountain area. We understand the unique needs of country properties including larger heating requirements and various fuel types.",
      },
      {
        question: "What heating options work best for Mountain homes?",
        answer:
          "Many Mountain homes use propane or oil heat. We also install cold-climate heat pumps that work efficiently in our winters and can reduce dependence on delivered fuels. The best option depends on your specific property and preferences.",
      },
      {
        question: "How quickly can you respond to emergencies in Mountain?",
        answer:
          "As a local company, we can typically respond to Mountain emergencies faster than Ottawa-based contractors. We prioritize heating emergencies, especially during cold weather.",
      },
      {
        question: "Can you install central air in older Mountain farmhouses?",
        answer:
          "Yes, we've added air conditioning to many older rural homes. Depending on your existing setup, we may recommend central AC with new ductwork or ductless mini-splits that don't require ducts.",
      },
      {
        question: "Do you offer maintenance plans for Mountain residents?",
        answer:
          "Yes, our maintenance plans include scheduled seasonal tune-ups with priority service and repair discounts. Regular maintenance is especially important for rural properties to prevent inconvenient breakdowns.",
      },
    ],
  },

  "south-mountain": {
    slug: "south-mountain",
    name: "South Mountain",
    region: "North Dundas",
    metaTitle: "HVAC Services in South Mountain, Ontario | Alpine Air",
    metaDescription:
      "South Mountain's local HVAC team. Gas, propane & oil heating service plus AC and heat pumps. Honest quotes, responsive service. North Dundas comfort specialists.",
    h1: "HVAC Services in South Mountain, Ontario",
    intro:
      "Alpine Air Heating and Cooling delivers professional HVAC services to South Mountain and the North Dundas community. This charming village and surrounding area needs dependable heating and cooling solutions to handle Eastern Ontario's demanding climate. Our certified technicians provide installation, repair, and maintenance for all types of heating and cooling equipment. From emergency furnace repairs to planned system upgrades, we're the HVAC company South Mountain residents trust for quality workmanship and honest service.",
    localContent:
      "South Mountain is a small village in North Dundas Township with a welcoming rural character. The community serves as a hub for the surrounding agricultural area, with local businesses and services supporting nearby farms and rural residents. Housing in South Mountain ranges from village homes along the main streets to country properties on the outskirts. Many homes in the area were built decades ago and have been updated over time, sometimes with HVAC systems added after original construction. The area's mix of natural gas, propane, and oil heating means homeowners benefit from a contractor experienced with all fuel types. Our familiarity with South Mountain homes helps us recommend practical heating and cooling solutions that fit both the properties and the budgets of local residents.",
    whyChooseUs: [
      {
        title: "Local Community Knowledge",
        description:
          "We know South Mountain and its mix of village and rural properties. This local knowledge helps us recommend the right solutions for each home.",
      },
      {
        title: "All Fuel Types Serviced",
        description:
          "Whether your home uses natural gas, propane, oil, or electric heat, we service and install all types of heating equipment common in the South Mountain area.",
      },
      {
        title: "Responsive Service",
        description:
          "Our proximity to South Mountain means faster response times than waiting for contractors from larger centers. We prioritize local customers.",
      },
      {
        title: "Fair, Transparent Pricing",
        description:
          "We provide honest quotes and explain your options clearly. No pressure tactics—just straightforward information to help you make good decisions.",
      },
    ],
    servicesHighlight:
      "South Mountain residents count on Alpine Air for furnace repair and installation, central air conditioning, cold-climate heat pumps, ductless mini-splits, boiler service, duct cleaning, indoor air quality solutions, and comprehensive maintenance plans.",
    nearbyCommunities: [
      "Mountain",
      "Inkerman",
      "Hallville",
      "Winchester",
      "Kemptville",
      "Spencerville",
      "Shanly",
    ],
    faqs: [
      {
        question: "What HVAC services do you offer in South Mountain?",
        answer:
          "We provide complete heating and cooling services including furnace and AC installation, repair, and maintenance. We also install heat pumps, service boilers, clean ducts, and offer indoor air quality solutions.",
      },
      {
        question: "Do you service propane and oil heating in South Mountain?",
        answer:
          "Yes, we service all heating fuel types common in the South Mountain area including natural gas, propane, and oil systems. We can also help you evaluate switching to more efficient options.",
      },
      {
        question: "How can I improve my home's energy efficiency?",
        answer:
          "Options include upgrading to high-efficiency heating equipment, installing a heat pump for heating and cooling, adding a smart thermostat, and ensuring regular maintenance. We can assess your specific situation and recommend practical improvements.",
      },
      {
        question: "Do you provide emergency HVAC service to South Mountain?",
        answer:
          "Yes, we offer emergency heating and cooling service throughout the South Mountain area. Heating emergencies receive priority response, especially during cold weather.",
      },
      {
        question: "Can you add air conditioning to my South Mountain home?",
        answer:
          "Yes, we install central air conditioning and ductless mini-split systems. The best option depends on whether your home has existing ductwork and your specific cooling needs.",
      },
    ],
  },

  williamsburg: {
    slug: "williamsburg",
    name: "Williamsburg",
    region: "South Dundas",
    metaTitle: "HVAC Services in Williamsburg, Ontario | Alpine Air",
    metaDescription:
      "Based in Williamsburg, serving our neighbors with honest HVAC work. Furnace repair, cooling installs & heat pump experts. Your local heating contractor. Call today.",
    h1: "HVAC Services in Williamsburg, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Williamsburg with comprehensive heating and cooling services. Based in the Williamsburg area, we understand the needs of South Dundas homeowners and provide reliable HVAC solutions for our harsh winters and humid summers. Our certified technicians deliver professional installation, repair, and maintenance services for all types of heating and cooling equipment. When you need HVAC service in Williamsburg, you're calling your local experts.",
    localContent:
      "Williamsburg is a historic community in South Dundas Township with roots dating back to the Loyalist settlement era. Today, this village along Highway 31 serves residents with local businesses and community services while maintaining its rural character. Williamsburg's housing stock includes historic homes, mid-century family residences, and newer construction. Many properties in the area rely on propane or oil heat due to limited natural gas infrastructure, making heating fuel costs a significant consideration for homeowners. The community's location between Ottawa and the St. Lawrence means residents experience both the region's harsh winters and summer humidity. Our experience with Williamsburg homes helps us recommend heating and cooling solutions that address these local conditions while managing energy costs.",
    whyChooseUs: [
      {
        title: "Your Local HVAC Company",
        description:
          "We're based in the Williamsburg area and committed to serving our neighbors with professional, reliable HVAC service.",
      },
      {
        title: "Understanding of Local Conditions",
        description:
          "We know the heating challenges of South Dundas, from cold winters to limited natural gas availability. We help homeowners find practical solutions.",
      },
      {
        title: "Heat Pump Specialists",
        description:
          "For homes using propane or oil, we specialize in cold-climate heat pumps that can significantly reduce heating costs while providing air conditioning.",
      },
      {
        title: "Complete HVAC Services",
        description:
          "From installation to repair to maintenance, we handle all your heating and cooling needs with one trusted local provider.",
      },
    ],
    servicesHighlight:
      "Williamsburg homeowners rely on Alpine Air for furnace installation and repair, air conditioning services, cold-climate heat pumps, propane and oil system service, boiler maintenance, duct cleaning, indoor air quality solutions, and maintenance plans that keep homes comfortable year-round.",
    nearbyCommunities: [
      "Morrisburg",
      "Chesterville",
      "Winchester",
      "Elma",
      "Dunbar",
      "Grantley",
      "Boucks Hill",
    ],
    faqs: [
      {
        question: "Are you really based in Williamsburg?",
        answer:
          "Yes, Alpine Air Heating and Cooling is based in the Williamsburg area. We're your local HVAC company, committed to serving South Dundas and North Dundas communities.",
      },
      {
        question: "What heating options do you recommend for Williamsburg homes?",
        answer:
          "For homes without natural gas, we often recommend cold-climate heat pumps that provide efficient heating and cooling. We also service and install propane and oil heating systems. The best choice depends on your specific situation.",
      },
      {
        question: "Can heat pumps really handle Williamsburg winters?",
        answer:
          "Yes, modern cold-climate heat pumps are designed to work efficiently in temperatures well below freezing. Many Williamsburg homeowners have successfully switched from oil or propane to heat pumps as their primary heating source.",
      },
      {
        question: "Do you offer emergency service in Williamsburg?",
        answer:
          "Absolutely. Being local means we can respond quickly to Williamsburg heating and cooling emergencies. We prioritize emergency calls, especially during extreme weather.",
      },
      {
        question: "How can I reduce my heating costs in Williamsburg?",
        answer:
          "Options include upgrading to more efficient equipment, installing a heat pump, adding a smart thermostat, and maintaining your system properly. We can assess your home and recommend the most cost-effective improvements.",
      },
    ],
  },

  brinston: {
    slug: "brinston",
    name: "Brinston",
    region: "South Dundas",
    metaTitle: "HVAC Services in Brinston, Ontario | Alpine Air",
    metaDescription:
      "Brinston area farms and country homes deserve reliable HVAC. We service all fuel types, respond faster than city contractors. South Dundas rural heating pros.",
    h1: "HVAC Services in Brinston, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Brinston and the surrounding South Dundas area. This rural community deserves professional heating and cooling service from technicians who understand country properties and respond quickly when needed. Whether you're dealing with a heating emergency, planning a system upgrade, or need routine maintenance, our certified team delivers quality service to Brinston homeowners.",
    localContent:
      "Brinston is a small rural community in South Dundas Township, situated in the agricultural heartland between Morrisburg and Iroquois. The area is characterized by farmland, country properties, and a close-knit community atmosphere. Housing in Brinston ranges from historic farmhouses to more modern rural homes, with many properties on larger lots than typical village homes. Like much of rural South Dundas, many Brinston homes rely on propane or oil heating, and properties may have been built before central air conditioning was common. Our experience with rural South Dundas properties means we understand these unique circumstances and can recommend practical heating and cooling solutions that work for country homes and budgets.",
    whyChooseUs: [
      {
        title: "Rural Property Experience",
        description:
          "We regularly service farms and country homes throughout South Dundas. We understand the unique HVAC needs of rural properties.",
      },
      {
        title: "Quick Local Response",
        description:
          "As a nearby contractor, we can reach Brinston faster than companies dispatching from Ottawa. When your heat fails in January, that matters.",
      },
      {
        title: "All Fuel Types",
        description:
          "We service propane, oil, and electric heating systems common in rural areas. We also install efficient heat pumps for homeowners looking for alternatives.",
      },
      {
        title: "Practical Solutions",
        description:
          "We focus on what works for your property and budget. Honest recommendations without pressure to buy more than you need.",
      },
    ],
    servicesHighlight:
      "Brinston residents depend on Alpine Air for furnace repair and installation, air conditioning services, heat pump systems for rural properties, propane and oil heating service, duct cleaning, and maintenance plans designed for country homes.",
    nearbyCommunities: [
      "Iroquois",
      "Morrisburg",
      "Williamsburg",
      "Dixon Corners",
      "Dundela",
      "Rainsville",
      "Stampville",
    ],
    faqs: [
      {
        question: "Do you service farms and rural properties in Brinston?",
        answer:
          "Yes, we regularly work on farms and country properties throughout the Brinston area. We understand the unique heating and cooling needs of rural homes.",
      },
      {
        question: "What heating systems do you recommend for Brinston homes?",
        answer:
          "The best system depends on your specific situation. We work with propane, oil, and electric heating. Many rural homeowners are also considering heat pumps as an efficient alternative to delivered fuels.",
      },
      {
        question: "How fast can you respond to heating emergencies in Brinston?",
        answer:
          "Being local, we can typically respond to Brinston emergencies faster than Ottawa-based contractors. We prioritize heating emergencies, especially during cold weather.",
      },
      {
        question: "Can you add air conditioning to older Brinston homes?",
        answer:
          "Yes, we install central air conditioning and ductless mini-splits. For homes without existing ductwork, mini-splits often provide the best combination of efficiency and ease of installation.",
      },
      {
        question: "Do you offer maintenance plans for Brinston residents?",
        answer:
          "Yes, our maintenance plans include scheduled seasonal service with priority response and repair discounts. Regular maintenance is especially valuable for rural properties where unexpected breakdowns are particularly inconvenient.",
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
    metaTitle: "HVAC Services in Inkerman, Ontario | Alpine Air",
    metaDescription:
      "Inkerman heating service from a nearby team. Furnace repairs, AC installs & heat pumps for rural North Dundas. Quick response, fair pricing. Book your appointment.",
    h1: "HVAC Services in Inkerman, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Inkerman and the surrounding North Dundas area with professional heating and cooling services. This rural community between Winchester and South Mountain deserves reliable HVAC service from a local company that responds quickly and understands country properties. Whether you need furnace repair, air conditioning installation, or regular maintenance, our certified technicians provide quality service to Inkerman homeowners. We work with all heating fuel types common in the area and help homeowners find practical solutions for their comfort needs.",
    localDescription:
      "Inkerman is a small crossroads community in North Dundas Township, located along County Road 31 between Winchester and South Mountain. The area is characterized by productive farmland and rural residential properties. Many Inkerman homes rely on propane or oil heating due to limited natural gas infrastructure, making efficient heating choices particularly important for managing energy costs through our cold winters.",
    services: [
      "Emergency furnace repair with fast rural response times",
      "Central air conditioning installation and service",
      "Cold-climate heat pumps to reduce propane/oil dependence",
      "Duct cleaning for country homes with dusty conditions",
      "Annual maintenance plans with priority scheduling",
    ],
    faqs: [
      {
        question: "Do you provide HVAC service to Inkerman?",
        answer:
          "Yes, Inkerman is within our regular service area. We provide furnace repair, AC installation, heat pump service, and maintenance to homes throughout the Inkerman area.",
      },
      {
        question: "How quickly can you respond to Inkerman?",
        answer:
          "As a local company, we can typically reach Inkerman faster than Ottawa-based contractors. We prioritize heating emergencies and often provide same-day service.",
      },
      {
        question: "What heating systems do you service in Inkerman?",
        answer:
          "We service all heating types including propane, oil, electric, and natural gas systems. We also install efficient heat pumps for homeowners looking to reduce fuel costs.",
      },
      {
        question: "Can you help reduce my heating costs in Inkerman?",
        answer:
          "Yes, we help many rural homeowners reduce heating costs through high-efficiency equipment upgrades, heat pump installations, smart thermostats, and regular maintenance that keeps systems running efficiently.",
      },
      {
        question: "Do you work on older farmhouses in the Inkerman area?",
        answer:
          "Absolutely. We have extensive experience with older rural homes and understand their unique heating challenges. We can recommend solutions that work with your home's characteristics and your budget.",
      },
    ],
  },

  hallville: {
    slug: "hallville",
    name: "Hallville",
    region: "North Dundas",
    nearestPrimary: "mountain",
    metaTitle: "HVAC Services in Hallville, Ontario | Alpine Air",
    metaDescription:
      "Hallville HVAC help when you need it. Furnace diagnostics, cooling systems & boiler service for homes near Mountain and Kemptville. Certified local technicians.",
    h1: "HVAC Services in Hallville, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides professional HVAC services to Hallville and the surrounding North Dundas community. Located in the rural area between Mountain and Kemptville, Hallville residents benefit from our local presence and quick response times. We service all types of heating and cooling equipment, from furnaces and air conditioners to heat pumps and boilers. Our experienced technicians understand the needs of rural properties and provide honest, reliable service to Hallville homeowners.",
    localDescription:
      "Hallville is a quiet rural hamlet in North Dundas Township, situated in the rolling farmland between Mountain and Kemptville. The community features a mix of century-old farmsteads and newer rural homes on larger properties. Its location near the border of North Grenville means residents sometimes find it challenging to get timely service from contractors based in more distant areas—which is where our local presence makes a real difference.",
    services: [
      "Furnace repair and installation for all fuel types",
      "Central and ductless air conditioning systems",
      "Heat pump installation for energy-efficient heating and cooling",
      "Boiler service and maintenance",
      "Indoor air quality solutions including filtration and humidity control",
    ],
    faqs: [
      {
        question: "Do you service the Hallville area?",
        answer:
          "Yes, Hallville is within our service area. We regularly provide heating and cooling services to homes in and around Hallville.",
      },
      {
        question: "What services do you offer in Hallville?",
        answer:
          "We offer complete HVAC services including furnace and AC installation, repair, and maintenance. We also install heat pumps, service boilers, and provide indoor air quality solutions.",
      },
      {
        question: "Can you help reduce heating costs for Hallville homes?",
        answer:
          "Yes, we help homeowners evaluate options including high-efficiency equipment, heat pumps, smart thermostats, and proper maintenance to reduce energy costs.",
      },
      {
        question: "Do you service boilers in the Hallville area?",
        answer:
          "Yes, we service hot water and steam boilers. Whether you need maintenance, repair, or are considering upgrading to a more efficient system, we can help.",
      },
      {
        question: "How far is Hallville from your service base?",
        answer:
          "Hallville is well within our regular service area. Being based locally means we can respond to Hallville calls much faster than contractors coming from Ottawa or other distant locations.",
      },
    ],
  },

  morewood: {
    slug: "morewood",
    name: "Morewood",
    region: "North Dundas",
    nearestPrimary: "chesterville",
    metaTitle: "HVAC Services in Morewood, Ontario | Alpine Air",
    metaDescription:
      "Morewood residents: get heating and cooling service from a local company. Emergency furnace repair, AC installation, propane system service. We're just down the road.",
    h1: "HVAC Services in Morewood, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Morewood with reliable heating and cooling services. This small North Dundas community near Chesterville and Winchester deserves professional HVAC service from technicians who respond quickly and do quality work. We handle furnace repair, air conditioning installation, heat pump systems, and regular maintenance for Morewood homeowners. As a local company, we understand the heating challenges of rural Eastern Ontario and provide practical solutions that work.",
    localDescription:
      "Morewood is a small village in North Dundas Township, located a short drive from both Chesterville and Winchester. Known for its close-knit community character, Morewood features mostly single-family homes on rural lots. Like many small Eastern Ontario communities, natural gas service is limited, so many residents heat with propane or oil—making furnace efficiency and alternative heating options especially relevant for local homeowners.",
    services: [
      "24/7 emergency furnace repair service",
      "Air conditioning installation and repair",
      "Propane and oil furnace specialists",
      "Heat pump systems for efficient heating and cooling",
      "Smart thermostat installation and setup",
    ],
    faqs: [
      {
        question: "Is Morewood in your service area?",
        answer:
          "Yes, we regularly serve Morewood and surrounding areas. Our proximity means faster response times than contractors from Ottawa.",
      },
      {
        question: "What heating options work best for Morewood homes?",
        answer:
          "Many Morewood homes use propane or oil heat. We service these systems and also install cold-climate heat pumps as an efficient alternative.",
      },
      {
        question: "Do you offer emergency service to Morewood?",
        answer:
          "Yes, we provide emergency heating and cooling service to Morewood. We prioritize urgent calls, especially during extreme weather.",
      },
      {
        question: "Can you convert my Morewood home from oil to another heating system?",
        answer:
          "Yes, we help homeowners evaluate conversion options. Heat pumps are increasingly popular as they can significantly reduce fuel costs while providing both heating and air conditioning.",
      },
      {
        question: "Do you service propane furnaces in Morewood?",
        answer:
          "Absolutely. Propane furnaces are common in Morewood and throughout rural North Dundas. We're experienced with propane system installation, repair, and maintenance.",
      },
    ],
  },

  marionville: {
    slug: "marionville",
    name: "Marionville",
    region: "North Dundas",
    nearestPrimary: "winchester",
    metaTitle: "HVAC Services in Marionville, Ontario | Alpine Air",
    metaDescription:
      "Marionville heating & cooling from your North Dundas neighbors. All fuel types serviced, heat pump specialists. Reliable HVAC for country homes. Free estimates.",
    h1: "HVAC Services in Marionville, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Marionville and the North Dundas area. This rural community near Winchester needs reliable heating and cooling service from a local company that understands country properties. We offer furnace repair, air conditioning installation, heat pump systems, and maintenance services. Our technicians are experienced with all heating fuel types and help Marionville homeowners stay comfortable year-round.",
    localDescription:
      "Marionville is a small rural community in North Dundas Township, located between Winchester and Embrun. The area is predominantly agricultural with farmhouses, hobby farms, and rural residential properties. Residents appreciate having access to HVAC contractors who understand rural properties and can work with the mix of propane, oil, and electric heating systems common in the area.",
    services: [
      "Furnace repair for gas, propane, oil, and electric systems",
      "Central air conditioning installation",
      "Cold-climate heat pump systems",
      "Duct cleaning for dusty rural environments",
      "Annual maintenance programs with priority service",
    ],
    faqs: [
      {
        question: "Do you service Marionville?",
        answer:
          "Yes, Marionville is within our regular service area. We provide complete HVAC services to homes in and around the community.",
      },
      {
        question: "How fast can you respond to Marionville?",
        answer:
          "As a local company, we typically reach Marionville faster than contractors from larger centers. Emergency calls receive priority response.",
      },
      {
        question: "What HVAC services do you offer?",
        answer:
          "We offer furnace and AC installation, repair, and maintenance. We also install heat pumps, clean ducts, and provide indoor air quality solutions.",
      },
      {
        question: "Do you service older farmhouses in Marionville?",
        answer:
          "Yes, we have extensive experience with older rural homes. We can recommend heating and cooling solutions that work with your home's unique characteristics.",
      },
      {
        question: "Are heat pumps a good option for Marionville?",
        answer:
          "Heat pumps work well in Marionville, especially for homeowners looking to reduce propane or oil costs. Modern cold-climate units perform efficiently even in our coldest winter temperatures.",
      },
    ],
  },

  finch: {
    slug: "finch",
    name: "Finch",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "HVAC Services in Finch, Ontario | Alpine Air",
    metaDescription:
      "Finch area HVAC services: furnaces, air conditioning & heat pumps. Same-day emergency repairs available. Serving the community near Chesterville and Crysler.",
    h1: "HVAC Services in Finch, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Finch with professional heating and cooling services. This North Dundas community near Chesterville and Crysler deserves reliable HVAC service from technicians who know the area. We provide furnace repair, air conditioning installation, heat pump systems, and regular maintenance to Finch homeowners. Whether you're dealing with an emergency repair or planning a system upgrade, we deliver quality service and honest advice.",
    localDescription:
      "Finch is a village in North Dundas near the Stormont county line, known for its agricultural heritage and small-town atmosphere. The community includes village homes along with surrounding farms and rural properties. As a crossroads community, Finch residents benefit from our local service area coverage and typically receive faster response times than waiting for contractors from Cornwall or Ottawa.",
    services: [
      "Emergency furnace repair with same-day service",
      "Central and ductless air conditioning",
      "Heat pump installation and service",
      "Oil and propane system specialists",
      "Preventive maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide service to Finch?",
        answer:
          "Yes, Finch is within our service area. We regularly serve homes in Finch and the surrounding North Dundas area.",
      },
      {
        question: "What heating systems do you work on in Finch?",
        answer:
          "We service all heating types including gas, propane, oil, and electric systems. We also install and service heat pumps.",
      },
      {
        question: "Can you add air conditioning to my Finch home?",
        answer:
          "Yes, we install central air conditioning and ductless mini-splits. We can assess your home and recommend the best option.",
      },
      {
        question: "How do your response times compare to Cornwall or Ottawa contractors?",
        answer:
          "Being based locally, we can typically reach Finch faster than contractors from larger cities. This is especially important for heating emergencies in winter.",
      },
      {
        question: "Do you offer financing for new equipment in Finch?",
        answer:
          "Yes, we offer financing options to help make new furnace, AC, or heat pump installations more affordable. Ask us about current programs.",
      },
    ],
  },

  crysler: {
    slug: "crysler",
    name: "Crysler",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "HVAC Services in Crysler, Ontario | Alpine Air",
    metaDescription:
      "Crysler furnace and AC service you can trust. Maintenance plans, repairs & new installations. Agricultural community heating specialists. Call for a quote today.",
    h1: "HVAC Services in Crysler, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Crysler and the North Dundas area. This agricultural community near Finch and Chesterville needs dependable heating and cooling service from a local company. We handle furnace repair, air conditioning installation, heat pump systems, and maintenance for Crysler homeowners. Our technicians are experienced with rural properties and all heating fuel types common in the area.",
    localDescription:
      "Crysler is a small farming community in North Dundas Township, situated along Highway 43 between Casselman and Chesterville. The area is characterized by active dairy farms, cash crop operations, and rural homes. Many properties in Crysler have outbuildings, shops, and barns that may require heating considerations beyond just the main residence. Our experience with rural Eastern Ontario properties makes us well-suited to serve this agricultural community.",
    services: [
      "Furnace installation and repair for all fuel types",
      "Air conditioning systems for homes and farm buildings",
      "Heat pump solutions for efficient heating and cooling",
      "Boiler service and hot water heating systems",
      "Maintenance plans with scheduled seasonal service",
    ],
    faqs: [
      {
        question: "Is Crysler in your service area?",
        answer:
          "Yes, we regularly serve Crysler and surrounding communities in North Dundas. Our local presence means faster response times.",
      },
      {
        question: "What services do you offer in Crysler?",
        answer:
          "We offer complete HVAC services including installation, repair, and maintenance for furnaces, air conditioners, heat pumps, and boilers.",
      },
      {
        question: "Do you offer maintenance plans for Crysler residents?",
        answer:
          "Yes, our maintenance plans include scheduled seasonal tune-ups with priority service and repair discounts.",
      },
      {
        question: "Can you service heating in farm buildings and shops?",
        answer:
          "Yes, we service heating systems in various building types, not just residences. We can help with shops, barns, and other farm buildings that need heating.",
      },
      {
        question: "What's the advantage of using a local company for Crysler HVAC?",
        answer:
          "Local service means faster response times, especially for emergencies. We also understand the unique needs of rural properties and the heating fuel types common in the area.",
      },
    ],
  },

  berwick: {
    slug: "berwick",
    name: "Berwick",
    region: "North Stormont",
    nearestPrimary: "chesterville",
    metaTitle: "HVAC Services in Berwick, Ontario | Alpine Air",
    metaDescription:
      "Berwick heating and cooling from professionals who respond fast. Oil, propane & electric system service. Heat pump conversions available. North Dundas coverage.",
    h1: "HVAC Services in Berwick, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Berwick with professional heating and cooling services. This North Dundas community near Finch and Chesterville deserves reliable HVAC service from technicians who respond quickly. We provide furnace repair, air conditioning installation, heat pump systems, and maintenance to Berwick homeowners. As a local company serving Eastern Ontario, we understand the climate challenges and heating needs of the area.",
    localDescription:
      "Berwick is a small rural hamlet in North Dundas Township, located north of Finch and Chesterville. The community is surrounded by farmland and features a mix of century-old farmhouses and newer rural properties. Like many communities in this part of Eastern Ontario, Berwick residents often rely on propane or oil heating, making efficiency and fuel options important considerations for local homeowners.",
    services: [
      "Furnace repair and replacement for all fuel types",
      "Central air conditioning installation",
      "Heat pump systems as fuel-saving alternatives",
      "Oil to heat pump conversion specialists",
      "24/7 emergency heating service",
    ],
    faqs: [
      {
        question: "Do you service Berwick?",
        answer:
          "Yes, Berwick is within our service area. We provide heating and cooling services to homes throughout the community.",
      },
      {
        question: "How quickly can you reach Berwick for emergencies?",
        answer:
          "As a local company, we can typically respond to Berwick faster than Ottawa-based contractors. Heating emergencies receive priority.",
      },
      {
        question: "What heating options do you recommend?",
        answer:
          "The best option depends on your home and preferences. We service all fuel types and also install efficient heat pumps as an alternative to oil or propane.",
      },
      {
        question: "Can you help me switch from oil heating to something more efficient?",
        answer:
          "Yes, we specialize in oil-to-heat-pump conversions. A cold-climate heat pump can significantly reduce heating costs while also providing air conditioning in summer.",
      },
      {
        question: "Do you service century-old homes in Berwick?",
        answer:
          "Absolutely. We have experience working with older homes and can recommend solutions that work with your home's characteristics and layout.",
      },
    ],
  },

  "riverside-heights": {
    slug: "riverside-heights",
    name: "Riverside Heights",
    region: "South Dundas",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Riverside Heights, Ontario | Alpine Air",
    metaDescription:
      "Riverside Heights HVAC for waterfront homes. Humidity control, furnace service & cooling systems. Near Morrisburg, serving St. Lawrence area properties.",
    h1: "HVAC Services in Riverside Heights, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Riverside Heights and the South Dundas area. This community near Morrisburg along the St. Lawrence benefits from our local expertise and quick response times. We service all types of heating and cooling equipment and understand the unique considerations of waterfront-area homes, including humidity management. Our technicians provide professional service for furnace repair, AC installation, heat pumps, and regular maintenance.",
    localDescription:
      "Riverside Heights is a residential community in South Dundas along the St. Lawrence River, developed after the Seaway project. The neighborhood features homes built primarily in the 1950s-60s, many with scenic river views. Proximity to the St. Lawrence creates unique humidity challenges, making proper HVAC sizing and dehumidification important considerations for maintaining comfort and protecting homes from moisture damage.",
    services: [
      "Furnace repair and installation for gas and propane systems",
      "Air conditioning with proper sizing for humidity control",
      "Whole-home dehumidification solutions",
      "Heat pump systems for efficient year-round comfort",
      "Seasonal maintenance to prevent moisture-related issues",
    ],
    faqs: [
      {
        question: "Do you service Riverside Heights?",
        answer:
          "Yes, Riverside Heights is within our service area. We provide complete HVAC services to homes in the community.",
      },
      {
        question: "What about humidity issues near the river?",
        answer:
          "We understand the humidity challenges of St. Lawrence-area homes. We offer dehumidification solutions and proper AC sizing to manage moisture.",
      },
      {
        question: "What heating options work well for Riverside Heights?",
        answer:
          "Many homes use propane or oil heat. We service these systems and also install heat pumps that provide efficient heating and cooling.",
      },
      {
        question: "Can you help with moisture problems in my Riverside Heights home?",
        answer:
          "Yes, we offer whole-home dehumidification systems that work with your HVAC to control moisture levels. Proper humidity control protects your home and improves comfort.",
      },
      {
        question: "Are Riverside Heights homes from the 1950s-60s suitable for modern HVAC?",
        answer:
          "Absolutely. We regularly upgrade heating and cooling in mid-century homes. We can assess your current system and recommend efficient modern solutions that work with your home.",
      },
    ],
  },

  "dixon-corners": {
    slug: "dixon-corners",
    name: "Dixon Corners",
    region: "South Dundas",
    nearestPrimary: "brinston",
    metaTitle: "HVAC Services in Dixon Corners, Ontario | Alpine Air",
    metaDescription:
      "Dixon Corners rural heating experts. Furnace repair, AC for country homes, all fuel types. Serving farms and properties between Brinston and Iroquois.",
    h1: "HVAC Services in Dixon Corners, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Dixon Corners with reliable heating and cooling services. This rural South Dundas community near Brinston and Iroquois needs professional HVAC service from a local company that understands country properties. We provide furnace repair, air conditioning installation, heat pump systems, and maintenance. Our technicians are experienced with the heating challenges of rural Eastern Ontario.",
    localDescription:
      "Dixon Corners is a rural crossroads community in South Dundas Township, located in the agricultural heartland between Brinston and Iroquois. The area is characterized by working farms, rural estates, and country homes on larger acreages. Properties in Dixon Corners often have unique heating needs, including multiple buildings, workshops, and the challenge of heating older farmhouses that were built before modern insulation standards.",
    services: [
      "Furnace repair for propane, oil, and other fuel types",
      "Air conditioning for farmhouses and country homes",
      "Heat pump systems for efficient rural heating",
      "Service for workshops, barns, and outbuildings",
      "Emergency heating service for rural properties",
    ],
    faqs: [
      {
        question: "Is Dixon Corners in your service area?",
        answer:
          "Yes, we serve Dixon Corners and surrounding South Dundas communities. Our local presence means faster response times.",
      },
      {
        question: "Do you work on rural properties?",
        answer:
          "Yes, we regularly service farms and rural homes. We understand the unique HVAC needs of country properties.",
      },
      {
        question: "What heating systems do you service?",
        answer:
          "We service all heating types including propane, oil, electric, and natural gas. We also install heat pumps.",
      },
      {
        question: "Can you heat my workshop or barn in Dixon Corners?",
        answer:
          "Yes, we install and service heating for various building types beyond just residences. We can recommend appropriate solutions for workshops, barns, and other outbuildings.",
      },
      {
        question: "What are the best heating options for older farmhouses?",
        answer:
          "It depends on your home and fuel availability. We can assess your property and recommend options—many rural homeowners are finding heat pumps to be a cost-effective alternative to oil or propane.",
      },
    ],
  },

  cardinal: {
    slug: "cardinal",
    name: "Cardinal",
    region: "South Dundas",
    nearestPrimary: "iroquois",
    metaTitle: "HVAC Services in Cardinal, Ontario | Alpine Air",
    metaDescription:
      "Cardinal heating & cooling near the St. Lawrence. Furnace repairs, AC installs, dehumidification. Quick service for river-area homes. South Dundas HVAC pros.",
    h1: "HVAC Services in Cardinal, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Cardinal and the South Dundas area. This St. Lawrence River community near Iroquois needs reliable heating and cooling service. We offer furnace repair, air conditioning installation, heat pump systems, and maintenance to Cardinal homeowners. Our technicians understand the climate considerations of river-area homes and provide professional, dependable service.",
    localDescription:
      "Cardinal is a village in South Dundas along the St. Lawrence River, known for its historic charm and proximity to the International Bridge to the United States. The community features a mix of older village homes, waterfront properties, and newer residential areas. Being situated along the river, Cardinal homes experience higher humidity levels in summer and benefit from proper HVAC sizing and humidity control solutions.",
    services: [
      "Furnace repair and installation",
      "Air conditioning with humidity control features",
      "Dehumidification systems for river-area homes",
      "Heat pump installation and service",
      "Indoor air quality solutions",
    ],
    faqs: [
      {
        question: "Do you service Cardinal?",
        answer:
          "Yes, Cardinal is within our service area. We provide heating and cooling services to homes throughout the community.",
      },
      {
        question: "What services do you offer?",
        answer:
          "We offer complete HVAC services including furnace and AC installation, repair, and maintenance. We also install heat pumps and provide indoor air quality solutions.",
      },
      {
        question: "Can you help with humidity issues?",
        answer:
          "Yes, we offer dehumidification solutions and proper equipment sizing to manage humidity in St. Lawrence-area homes.",
      },
      {
        question: "How do you handle the humidity challenges of Cardinal's river location?",
        answer:
          "We properly size air conditioning systems and can install whole-home dehumidifiers that work with your HVAC to maintain comfortable humidity levels throughout your home.",
      },
      {
        question: "Do you service older homes in Cardinal's historic areas?",
        answer:
          "Yes, we have experience with older homes and can recommend HVAC solutions that work with their unique characteristics while maintaining their historic character.",
      },
    ],
  },

  mariatown: {
    slug: "mariatown",
    name: "Mariatown",
    region: "South Dundas",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Mariatown, Ontario | Alpine Air",
    metaDescription:
      "Mariatown HVAC from a company that knows South Dundas. Furnace tune-ups, AC repairs & efficient heat pump options. Local service, honest pricing. Contact us today.",
    h1: "HVAC Services in Mariatown, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Mariatown with professional heating and cooling services. This South Dundas community near Morrisburg deserves reliable HVAC service from a local company. We provide furnace repair, air conditioning installation, heat pump systems, and maintenance to Mariatown homeowners. As a local contractor, we respond quickly and provide honest, quality service.",
    localDescription:
      "Mariatown is a small community in South Dundas Township, located near Morrisburg. The area includes rural residential properties and some agricultural land, with a mix of older and newer homes. Residents of Mariatown appreciate having access to local HVAC contractors who can provide prompt service without the long wait times often associated with contractors from larger urban centers.",
    services: [
      "Furnace repair and annual tune-ups",
      "Air conditioning installation and repair",
      "Heat pump systems for efficient heating and cooling",
      "Propane and oil heating service",
      "Maintenance plans with priority scheduling",
    ],
    faqs: [
      {
        question: "Is Mariatown in your service area?",
        answer:
          "Yes, we serve Mariatown and surrounding South Dundas communities with complete HVAC services.",
      },
      {
        question: "How fast can you respond?",
        answer:
          "As a local company, we typically respond faster than contractors from Ottawa. Emergency heating calls receive priority.",
      },
      {
        question: "What heating options do you recommend?",
        answer:
          "The best option depends on your situation. We service all fuel types and can help you evaluate efficient alternatives like heat pumps.",
      },
      {
        question: "Do you offer maintenance plans for Mariatown homeowners?",
        answer:
          "Yes, our maintenance plans include seasonal tune-ups for your heating and cooling equipment, plus priority service and repair discounts.",
      },
      {
        question: "Can you help lower my heating costs in Mariatown?",
        answer:
          "Yes, we can assess your current system and recommend efficiency improvements. Options include high-efficiency furnace upgrades, heat pumps, smart thermostats, and proper maintenance.",
      },
    ],
  },

  // North Stormont Communities
  avonmore: {
    slug: "avonmore",
    name: "Avonmore",
    region: "North Stormont",
    nearestPrimary: "finch",
    metaTitle: "HVAC Services in Avonmore, Ontario | Alpine Air",
    metaDescription:
      "Avonmore HVAC services from local professionals. Furnace repair, AC installation & heat pumps for North Stormont homes. Fast response, fair pricing.",
    h1: "HVAC Services in Avonmore, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Avonmore with professional heating and cooling services. Located in North Stormont Township, this community deserves reliable HVAC service from technicians who know the area. We provide furnace repair, air conditioning installation, heat pump systems, and regular maintenance.",
    localDescription:
      "Avonmore is a village in North Stormont Township within the United Counties of Stormont, Dundas and Glengarry. Known for its agricultural heritage and the annual Avonmore Fair, this community features a mix of village homes and surrounding rural properties.",
    services: [
      "Emergency furnace repair with same-day service",
      "Central and ductless air conditioning",
      "Heat pump installation and service",
      "Oil and propane system specialists",
      "Preventive maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide service to Avonmore?",
        answer:
          "Yes, Avonmore is within our SD&G service area. We regularly serve homes throughout North Stormont.",
      },
      {
        question: "How quickly can you respond to emergencies in Avonmore?",
        answer:
          "As a local company serving SD&G, we can typically respond faster than contractors from larger cities.",
      },
    ],
  },

  "moose-creek": {
    slug: "moose-creek",
    name: "Moose Creek",
    region: "North Stormont",
    nearestPrimary: "finch",
    metaTitle: "HVAC Services in Moose Creek, Ontario | Alpine Air",
    metaDescription:
      "Moose Creek heating and cooling experts. Furnace repair, AC installation & heat pumps. Serving North Stormont with fast, reliable HVAC service.",
    h1: "HVAC Services in Moose Creek, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Moose Creek and the surrounding North Stormont area. We handle furnace repair, air conditioning installation, heat pump systems, and maintenance for Moose Creek homeowners.",
    localDescription:
      "Moose Creek is a village in North Stormont Township, part of the United Counties of Stormont, Dundas and Glengarry. The community features a mix of residential properties and surrounding agricultural land.",
    services: [
      "Furnace installation and repair",
      "Air conditioning systems",
      "Heat pump solutions",
      "Boiler service",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Is Moose Creek in your service area?",
        answer:
          "Yes, we serve Moose Creek and all of North Stormont Township as part of our SD&G coverage.",
      },
      {
        question: "What heating systems do you work on?",
        answer:
          "We service all heating types including gas, propane, oil, and electric systems, plus heat pumps.",
      },
    ],
  },

  monkland: {
    slug: "monkland",
    name: "Monkland",
    region: "North Stormont",
    nearestPrimary: "finch",
    metaTitle: "HVAC Services in Monkland, Ontario | Alpine Air",
    metaDescription:
      "Monkland HVAC services from local experts. Heating, cooling & heat pump installation for North Stormont homes.",
    h1: "HVAC Services in Monkland, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Monkland with professional HVAC services. Our technicians provide furnace repair, AC installation, and heat pump systems to this North Stormont community.",
    localDescription:
      "Monkland is a small community in North Stormont Township, located along Highway 138. The area features rural properties and agricultural land within the United Counties of SD&G.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Emergency heating service",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Monkland?",
        answer:
          "Yes, Monkland is within our North Stormont service area.",
      },
    ],
  },

  // South Stormont Communities
  "long-sault": {
    slug: "long-sault",
    name: "Long Sault",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Long Sault, Ontario | Alpine Air",
    metaDescription:
      "Long Sault HVAC services: furnace repair, AC installation & heat pumps. Professional heating and cooling for South Stormont. Fast response, fair pricing.",
    h1: "HVAC Services in Long Sault, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Long Sault with comprehensive heating and cooling services. As a growing community in South Stormont Township, Long Sault homeowners deserve reliable HVAC service from local professionals who understand the area.",
    localDescription:
      "Long Sault is a community in South Stormont Township, created during the St. Lawrence Seaway development. This growing community along the St. Lawrence River features modern housing developments and is part of the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace installation and repair",
      "Central air conditioning",
      "Heat pump installation",
      "Ductless mini-splits",
      "Maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide HVAC service to Long Sault?",
        answer:
          "Yes, Long Sault is within our South Stormont service area. We regularly serve this community.",
      },
      {
        question: "What HVAC options work best for Long Sault homes?",
        answer:
          "Many Long Sault homes benefit from heat pumps for efficient heating and cooling. We can assess your home and recommend the best solution.",
      },
    ],
  },

  ingleside: {
    slug: "ingleside",
    name: "Ingleside",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Ingleside, Ontario | Alpine Air",
    metaDescription:
      "Ingleside heating and cooling services. Furnace repair, AC installation & heat pumps for South Stormont. Local HVAC professionals.",
    h1: "HVAC Services in Ingleside, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Ingleside and the South Stormont area. We handle furnace repair, air conditioning installation, heat pump systems, and maintenance for Ingleside homeowners.",
    localDescription:
      "Ingleside is a village in South Stormont Township along the St. Lawrence River, part of the United Counties of SD&G. The community features a mix of residential areas and is known for its proximity to the Ingleside Beach.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Emergency heating service",
      "Preventive maintenance",
    ],
    faqs: [
      {
        question: "Is Ingleside in your service area?",
        answer:
          "Yes, we serve Ingleside and all of South Stormont Township.",
      },
      {
        question: "How fast can you respond to Ingleside service calls?",
        answer:
          "As a local SD&G company, we typically respond faster than contractors from Ottawa or Montreal.",
      },
    ],
  },

  "st-andrews-west": {
    slug: "st-andrews-west",
    name: "St. Andrews West",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in St. Andrews West, Ontario | Alpine Air",
    metaDescription:
      "St. Andrews West HVAC services. Professional heating, cooling & heat pump installation for South Stormont homes.",
    h1: "HVAC Services in St. Andrews West, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves St. Andrews West with professional heating and cooling services. This historic South Stormont community deserves reliable HVAC service from technicians who know the area.",
    localDescription:
      "St. Andrews West is a historic village in South Stormont Township, known for its Scottish heritage and beautiful stone church. The community features older character homes and newer developments within the United Counties of SD&G.",
    services: [
      "Furnace installation and repair",
      "Air conditioning systems",
      "Heat pump solutions",
      "Heritage home HVAC specialists",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service St. Andrews West?",
        answer:
          "Yes, St. Andrews West is within our South Stormont service area.",
      },
      {
        question: "Can you work on older homes in St. Andrews West?",
        answer:
          "Yes, we have experience with heritage and older homes, understanding their unique HVAC requirements.",
      },
    ],
  },

  newington: {
    slug: "newington",
    name: "Newington",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Newington, Ontario | Alpine Air",
    metaDescription:
      "Newington heating and cooling services. Furnace repair, AC installation for South Stormont homes.",
    h1: "HVAC Services in Newington, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Newington and the surrounding South Stormont area.",
    localDescription:
      "Newington is a village in South Stormont Township, part of the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Newington?",
        answer:
          "Yes, Newington is within our South Stormont service area.",
      },
    ],
  },

  lunenburg: {
    slug: "lunenburg",
    name: "Lunenburg",
    region: "South Stormont",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Lunenburg, Ontario | Alpine Air",
    metaDescription:
      "Lunenburg HVAC services. Heating, cooling & heat pump installation for South Stormont homes.",
    h1: "HVAC Services in Lunenburg, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Lunenburg with professional heating and cooling services.",
    localDescription:
      "Lunenburg is a small community in South Stormont Township within the United Counties of SD&G.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Is Lunenburg in your service area?",
        answer:
          "Yes, we serve Lunenburg and surrounding South Stormont communities.",
      },
    ],
  },

  // North Glengarry Communities
  alexandria: {
    slug: "alexandria",
    name: "Alexandria",
    region: "North Glengarry",
    nearestPrimary: "winchester",
    metaTitle: "HVAC Services in Alexandria, Ontario | Alpine Air",
    metaDescription:
      "Alexandria HVAC services: furnace repair, AC installation & heat pumps. Professional heating and cooling for North Glengarry. Fast response, quality service.",
    h1: "HVAC Services in Alexandria, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Alexandria with comprehensive heating and cooling services. As the largest community in North Glengarry Township, Alexandria homeowners deserve reliable HVAC service from professionals who understand the unique needs of Eastern Ontario homes.",
    localDescription:
      "Alexandria is the largest community in North Glengarry Township, serving as a commercial hub for the surrounding agricultural region. Known for its French-Canadian heritage and the annual Alexandria Highland Games, the town features a mix of historic downtown buildings, residential neighborhoods, and surrounding rural properties within the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace installation and repair",
      "Central air conditioning",
      "Heat pump installation",
      "Ductless mini-splits",
      "Commercial HVAC service",
      "Maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide HVAC service to Alexandria?",
        answer:
          "Yes, Alexandria is a key community in our SD&G service area. We serve residential and commercial customers throughout North Glengarry.",
      },
      {
        question: "Can you service bilingual customers in Alexandria?",
        answer:
          "Yes, we're happy to serve Alexandria's French and English speaking residents.",
      },
      {
        question: "What heating options are popular in Alexandria?",
        answer:
          "Many Alexandria homes use natural gas, propane, or oil heating. Heat pumps are becoming increasingly popular for their efficiency.",
      },
    ],
  },

  maxville: {
    slug: "maxville",
    name: "Maxville",
    region: "North Glengarry",
    nearestPrimary: "alexandria",
    metaTitle: "HVAC Services in Maxville, Ontario | Alpine Air",
    metaDescription:
      "Maxville heating and cooling services. Furnace repair, AC installation & heat pumps for North Glengarry. Local HVAC professionals.",
    h1: "HVAC Services in Maxville, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Maxville and the North Glengarry area. Known for the Glengarry Highland Games, this community deserves quality heating and cooling service.",
    localDescription:
      "Maxville is a village in North Glengarry Township, famous for hosting the annual Glengarry Highland Games. The community features village homes and surrounding rural properties within the United Counties of SD&G.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Emergency heating service",
      "Preventive maintenance",
    ],
    faqs: [
      {
        question: "Is Maxville in your service area?",
        answer:
          "Yes, we serve Maxville and all of North Glengarry Township.",
      },
      {
        question: "Do you service homes around the Fairgrounds?",
        answer:
          "Yes, we serve all areas of Maxville and surrounding rural properties.",
      },
    ],
  },

  dalkeith: {
    slug: "dalkeith",
    name: "Dalkeith",
    region: "North Glengarry",
    nearestPrimary: "alexandria",
    metaTitle: "HVAC Services in Dalkeith, Ontario | Alpine Air",
    metaDescription:
      "Dalkeith HVAC services. Professional heating, cooling & heat pump installation for North Glengarry homes.",
    h1: "HVAC Services in Dalkeith, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Dalkeith with professional heating and cooling services. This North Glengarry community deserves reliable HVAC service from local technicians.",
    localDescription:
      "Dalkeith is a small community in North Glengarry Township, known for its Scottish heritage and rural character within the United Counties of SD&G.",
    services: [
      "Furnace installation and repair",
      "Air conditioning systems",
      "Heat pump solutions",
      "Rural property specialists",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Dalkeith?",
        answer:
          "Yes, Dalkeith is within our North Glengarry service area.",
      },
    ],
  },

  "glen-robertson": {
    slug: "glen-robertson",
    name: "Glen Robertson",
    region: "North Glengarry",
    nearestPrimary: "alexandria",
    metaTitle: "HVAC Services in Glen Robertson, Ontario | Alpine Air",
    metaDescription:
      "Glen Robertson heating and cooling services. Furnace repair, AC installation for North Glengarry homes.",
    h1: "HVAC Services in Glen Robertson, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Glen Robertson and the surrounding North Glengarry area.",
    localDescription:
      "Glen Robertson is a village in North Glengarry Township, part of the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Glen Robertson?",
        answer:
          "Yes, Glen Robertson is within our North Glengarry service area.",
      },
    ],
  },

  dunvegan: {
    slug: "dunvegan",
    name: "Dunvegan",
    region: "North Glengarry",
    nearestPrimary: "alexandria",
    metaTitle: "HVAC Services in Dunvegan, Ontario | Alpine Air",
    metaDescription:
      "Dunvegan HVAC services. Heating, cooling & heat pump installation for North Glengarry homes.",
    h1: "HVAC Services in Dunvegan, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Dunvegan with professional heating and cooling services.",
    localDescription:
      "Dunvegan is a small community in North Glengarry Township within the United Counties of SD&G, known for its Scottish heritage and the Glengarry Pioneer Museum.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Is Dunvegan in your service area?",
        answer:
          "Yes, we serve Dunvegan and surrounding North Glengarry communities.",
      },
    ],
  },

  // South Glengarry Communities
  lancaster: {
    slug: "lancaster",
    name: "Lancaster",
    region: "South Glengarry",
    nearestPrimary: "morrisburg",
    metaTitle: "HVAC Services in Lancaster, Ontario | Alpine Air",
    metaDescription:
      "Lancaster HVAC services: furnace repair, AC installation & heat pumps. Professional heating and cooling for South Glengarry. Quality service, fair pricing.",
    h1: "HVAC Services in Lancaster, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Lancaster with comprehensive heating and cooling services. This South Glengarry community along the St. Lawrence River deserves reliable HVAC service from professionals who understand local needs.",
    localDescription:
      "Lancaster is a village in South Glengarry Township along the St. Lawrence River. Known for its beautiful waterfront, antique shops, and historic character, Lancaster features a mix of village homes and waterfront properties within the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace installation and repair",
      "Central air conditioning",
      "Heat pump installation",
      "Ductless mini-splits",
      "Waterfront property specialists",
      "Maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide HVAC service to Lancaster?",
        answer:
          "Yes, Lancaster is a key community in our SD&G service area. We serve homes throughout South Glengarry.",
      },
      {
        question: "Do you service waterfront properties in Lancaster?",
        answer:
          "Yes, we have experience with waterfront and seasonal properties, understanding their unique HVAC requirements.",
      },
    ],
  },

  williamstown: {
    slug: "williamstown",
    name: "Williamstown",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "HVAC Services in Williamstown, Ontario | Alpine Air",
    metaDescription:
      "Williamstown heating and cooling services. Furnace repair, AC installation & heat pumps for South Glengarry. Local HVAC professionals.",
    h1: "HVAC Services in Williamstown, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Williamstown and the South Glengarry area. This historic community deserves quality heating and cooling service from local professionals.",
    localDescription:
      "Williamstown is one of the oldest communities in Ontario, founded by United Empire Loyalists. Known for the Williamstown Fair (Canada's oldest annual fair) and the Nor'Westers and Loyalist Museum, this South Glengarry village features historic homes and heritage buildings within the United Counties of SD&G.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Heritage home HVAC specialists",
      "Preventive maintenance",
    ],
    faqs: [
      {
        question: "Is Williamstown in your service area?",
        answer:
          "Yes, we serve Williamstown and all of South Glengarry Township.",
      },
      {
        question: "Can you work on older heritage homes in Williamstown?",
        answer:
          "Yes, we have experience with heritage and older homes, understanding their unique HVAC requirements.",
      },
    ],
  },

  martintown: {
    slug: "martintown",
    name: "Martintown",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "HVAC Services in Martintown, Ontario | Alpine Air",
    metaDescription:
      "Martintown HVAC services. Professional heating, cooling & heat pump installation for South Glengarry homes.",
    h1: "HVAC Services in Martintown, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Martintown with professional heating and cooling services. This South Glengarry community deserves reliable HVAC service from local technicians.",
    localDescription:
      "Martintown is a village in South Glengarry Township, known for its historic grist mill and the Raisin River. The community features a mix of village homes and surrounding rural properties within the United Counties of SD&G.",
    services: [
      "Furnace installation and repair",
      "Air conditioning systems",
      "Heat pump solutions",
      "Rural property specialists",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Martintown?",
        answer:
          "Yes, Martintown is within our South Glengarry service area.",
      },
    ],
  },

  "glen-walter": {
    slug: "glen-walter",
    name: "Glen Walter",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "HVAC Services in Glen Walter, Ontario | Alpine Air",
    metaDescription:
      "Glen Walter heating and cooling services. Furnace repair, AC installation for South Glengarry homes.",
    h1: "HVAC Services in Glen Walter, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides HVAC services to Glen Walter and the surrounding South Glengarry area.",
    localDescription:
      "Glen Walter is a community in South Glengarry Township along the St. Lawrence River, part of the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Glen Walter?",
        answer:
          "Yes, Glen Walter is within our South Glengarry service area.",
      },
    ],
  },

  summerstown: {
    slug: "summerstown",
    name: "Summerstown",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "HVAC Services in Summerstown, Ontario | Alpine Air",
    metaDescription:
      "Summerstown HVAC services. Heating, cooling & heat pump installation for South Glengarry homes.",
    h1: "HVAC Services in Summerstown, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Summerstown with professional heating and cooling services.",
    localDescription:
      "Summerstown is a community in South Glengarry Township along the St. Lawrence River, known for its marina and recreational areas within the United Counties of SD&G.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Waterfront property specialists",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Is Summerstown in your service area?",
        answer:
          "Yes, we serve Summerstown and surrounding South Glengarry communities.",
      },
    ],
  },

  bainsville: {
    slug: "bainsville",
    name: "Bainsville",
    region: "South Glengarry",
    nearestPrimary: "lancaster",
    metaTitle: "HVAC Services in Bainsville, Ontario | Alpine Air",
    metaDescription:
      "Bainsville HVAC services. Heating, cooling & heat pump installation for South Glengarry homes.",
    h1: "HVAC Services in Bainsville, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Bainsville with professional heating and cooling services.",
    localDescription:
      "Bainsville is a community in South Glengarry Township near the Quebec border, part of the United Counties of Stormont, Dundas and Glengarry.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Bainsville?",
        answer:
          "Yes, Bainsville is within our South Glengarry service area.",
      },
    ],
  },

  // Russell Township (Prescott-Russell)
  embrun: {
    slug: "embrun",
    name: "Embrun",
    region: "Russell",
    nearestPrimary: "winchester",
    metaTitle: "HVAC Services in Embrun, Ontario | Alpine Air",
    metaDescription:
      "Embrun HVAC services: furnace repair, AC installation & heat pumps. Professional heating and cooling for Russell Township. Fast response, quality service.",
    h1: "HVAC Services in Embrun, Ontario",
    intro:
      "Alpine Air Heating and Cooling proudly serves Embrun with comprehensive heating and cooling services. As one of the fastest-growing communities in Eastern Ontario, Embrun homeowners deserve reliable HVAC service from professionals who understand new construction and modern homes. Whether you need furnace repair, air conditioning installation, or a complete HVAC system for your new build, our certified technicians deliver quality service to Embrun and Russell Township.",
    localDescription:
      "Embrun is the largest community in Russell Township, part of the United Counties of Prescott and Russell. Known for its rapid growth and proximity to Ottawa, Embrun features a mix of new subdivisions, established neighborhoods, and surrounding rural properties. Many homes use natural gas heating, while newer builds often include heat pump systems for efficient heating and cooling.",
    services: [
      "Furnace installation and repair for new and existing homes",
      "Central air conditioning for growing subdivisions",
      "Heat pump installation for energy efficiency",
      "Ductless mini-splits for additions and renovations",
      "New construction HVAC systems",
      "Maintenance programs",
    ],
    faqs: [
      {
        question: "Do you provide HVAC service to Embrun?",
        answer:
          "Yes, Embrun is within our expanded service area. We regularly serve Russell Township, including Embrun, Russell, and Limoges.",
      },
      {
        question: "Can you install HVAC systems in new Embrun homes?",
        answer:
          "Yes, we work with builders and homeowners on new construction HVAC installations. We can design and install complete heating and cooling systems for new builds.",
      },
      {
        question: "What heating options are popular in Embrun?",
        answer:
          "Many Embrun homes use natural gas furnaces. Heat pumps are increasingly popular for their efficiency and ability to provide both heating and cooling.",
      },
    ],
  },

  russell: {
    slug: "russell",
    name: "Russell",
    region: "Russell",
    nearestPrimary: "winchester",
    metaTitle: "HVAC Services in Russell, Ontario | Alpine Air",
    metaDescription:
      "Russell heating and cooling services. Furnace repair, AC installation & heat pumps for Russell Township homes. Local HVAC professionals.",
    h1: "HVAC Services in Russell, Ontario",
    intro:
      "Alpine Air Heating and Cooling provides reliable HVAC services to Russell and the surrounding Russell Township area. This growing community deserves professional heating and cooling service from technicians who understand both village homes and rural properties.",
    localDescription:
      "Russell is the namesake community of Russell Township in Prescott-Russell, located between Ottawa and the SD&G region. The village features a charming downtown, established residential areas, and newer developments. Properties range from village homes to surrounding rural estates and farms.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "Rural property specialists",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Is Russell in your service area?",
        answer:
          "Yes, Russell is within our service area. We serve Russell Township as part of our expanded coverage beyond SD&G.",
      },
      {
        question: "Do you service rural properties around Russell?",
        answer:
          "Yes, we service both village homes and rural properties throughout Russell Township.",
      },
    ],
  },

  limoges: {
    slug: "limoges",
    name: "Limoges",
    region: "Russell",
    nearestPrimary: "winchester",
    metaTitle: "HVAC Services in Limoges, Ontario | Alpine Air",
    metaDescription:
      "Limoges HVAC services. Heating, cooling & heat pump installation for Russell Township homes.",
    h1: "HVAC Services in Limoges, Ontario",
    intro:
      "Alpine Air Heating and Cooling serves Limoges with professional heating and cooling services. This growing Russell Township community needs reliable HVAC service from local professionals.",
    localDescription:
      "Limoges is a growing community in Russell Township, popular with Ottawa commuters. The area features newer residential developments alongside established properties, making it one of Eastern Ontario's expanding suburbs.",
    services: [
      "Furnace repair and installation",
      "Air conditioning service",
      "Heat pump systems",
      "New home HVAC installation",
      "Maintenance plans",
    ],
    faqs: [
      {
        question: "Do you service Limoges?",
        answer:
          "Yes, Limoges is within our Russell Township service area.",
      },
      {
        question: "Can you service new construction in Limoges?",
        answer:
          "Yes, we install HVAC systems in new homes and work with builders throughout Russell Township.",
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
