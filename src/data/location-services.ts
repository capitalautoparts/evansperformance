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
  "furnace-repair",
  "furnace-installation",
  "ac-installation",
  "ac-repair",
  "heat-pumps",
  "maintenance-plans",
];

// Priority locations for location-specific service pages
export const priorityLocations = [
  "winchester",
  "morrisburg",
  "chesterville",
  "iroquois",
];

export const locationServices: Record<string, LocationServiceData> = {
  // ========================================
  // FURNACE REPAIR - 4 LOCATIONS
  // ========================================
  "furnace-repair-winchester": {
    serviceSlug: "furnace-repair",
    locationSlug: "winchester",
    metaTitle: "Furnace Repair in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Furnace not working in Winchester? Get same-day heating repair from local technicians. All brands serviced, parts in stock. Call (613) 363-9011 for fast response.",
    h1: "Furnace Repair Services in Winchester, Ontario",
    localIntro:
      "When your furnace breaks down in Winchester, you need fast, reliable repair service from technicians who know the area. Alpine Air Heating and Cooling provides expert furnace repair throughout Winchester and North Dundas, with same-day service available for most calls. Our proximity to Winchester means we can respond quickly when you're facing a heating emergency—especially critical during our cold Eastern Ontario winters. Whether your furnace won't start, is blowing cold air, making unusual noises, or cycling on and off, our certified technicians diagnose and fix the problem efficiently. We service all major furnace brands and carry common replacement parts, allowing us to complete most repairs in a single visit.",
    faqs: [
      {
        question: "How fast can you respond to a furnace emergency in Winchester?",
        answer:
          "As a local company, we can typically reach Winchester within an hour or two for emergencies. We prioritize no-heat calls during cold weather and offer 24/7 emergency service.",
      },
      {
        question: "Do you repair all furnace brands in Winchester?",
        answer:
          "Yes, we service all major furnace brands including Lennox, Carrier, Trane, Goodman, Rheem, and others. Our technicians are trained to diagnose and repair any make or model.",
      },
      {
        question: "What does furnace repair typically cost in Winchester?",
        answer:
          "Repair costs depend on the issue. We charge a diagnostic fee that applies to the repair if you proceed. We provide upfront pricing before starting any work so you can make an informed decision.",
      },
      {
        question: "Should I repair or replace my Winchester home's furnace?",
        answer:
          "If your furnace is under 15 years old and the repair is relatively minor, repair usually makes sense. For older furnaces or expensive repairs (like a cracked heat exchanger), replacement may be more economical. We'll give you honest advice based on your specific situation.",
      },
    ],
  },

  "furnace-repair-morrisburg": {
    serviceSlug: "furnace-repair",
    locationSlug: "morrisburg",
    metaTitle: "Furnace Repair in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Need furnace repair in Morrisburg? Emergency heating service available 24/7. Serving South Dundas with honest pricing and reliable repairs. Book online or call now.",
    h1: "Furnace Repair Services in Morrisburg, Ontario",
    localIntro:
      "Morrisburg homeowners trust Alpine Air Heating and Cooling for reliable furnace repair when heating problems strike. Located along the St. Lawrence River, Morrisburg experiences the full force of Eastern Ontario winters, making a working furnace essential. Our local service team responds quickly to Morrisburg calls, with same-day service available for most repairs. We understand that many Morrisburg homes, including heritage properties near the waterfront and newer builds, have different heating system configurations. Whether you have a gas furnace, propane system, or oil heat, our experienced technicians diagnose issues accurately and complete repairs efficiently. We stock common parts for faster service and provide honest assessments when repair versus replacement makes the most sense.",
    faqs: [
      {
        question: "Do you provide emergency furnace repair in Morrisburg?",
        answer:
          "Yes, we offer 24/7 emergency furnace repair service to Morrisburg. When you're without heat, especially during winter, we prioritize your call and dispatch a technician as quickly as possible.",
      },
      {
        question: "What furnace problems do you commonly see in Morrisburg?",
        answer:
          "Common issues include ignition problems, thermostat malfunctions, blower motor failures, and clogged filters. Older Morrisburg homes sometimes have venting issues or outdated controls that need attention.",
      },
      {
        question: "Can you repair propane and oil furnaces in Morrisburg?",
        answer:
          "Yes, we service all fuel types including natural gas, propane, and oil heating systems. Many rural South Dundas properties use delivered fuels, and our technicians are experienced with these systems.",
      },
      {
        question: "How do I know if my furnace needs repair or just maintenance?",
        answer:
          "Signs that indicate repair is needed include: furnace not starting, blowing cold air, unusual noises, frequent cycling, or visible damage. Regular maintenance helps prevent these issues, but if you're experiencing problems, call us for a diagnostic.",
      },
    ],
  },

  "furnace-repair-chesterville": {
    serviceSlug: "furnace-repair",
    locationSlug: "chesterville",
    metaTitle: "Furnace Repair in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Chesterville furnace giving you trouble? Our North Dundas repair team fixes all brands with same-day appointments. Upfront quotes, no hidden fees. (613) 363-9011.",
    h1: "Furnace Repair Services in Chesterville, Ontario",
    localIntro:
      "Alpine Air Heating and Cooling provides dependable furnace repair to Chesterville and the surrounding North Dundas area. This close-knit community deserves heating service from technicians who respond quickly and do quality work. When your furnace stops working properly, our local team can typically reach Chesterville the same day for diagnosis and repair. We've worked on furnaces throughout Chesterville, from older village homes to rural properties on the outskirts. Our technicians understand the heating challenges of different home types and carry the parts needed to fix most common problems on the spot. If your furnace needs repair, we provide honest assessment of the issue and straightforward pricing before beginning any work.",
    faqs: [
      {
        question: "How quickly can you get to Chesterville for a furnace repair?",
        answer:
          "Chesterville is in our core service area, so we can typically respond same-day for most calls. For emergencies like a complete heating failure, we prioritize your call and aim to arrive as quickly as possible.",
      },
      {
        question: "What's included in your furnace diagnostic in Chesterville?",
        answer:
          "Our diagnostic includes a thorough inspection of your furnace, testing of electrical components, checking gas/propane connections and ignition, inspecting the heat exchanger, and identifying the cause of your heating problem. You'll receive a clear explanation and repair quote.",
      },
      {
        question: "Do you service older furnaces in Chesterville homes?",
        answer:
          "Yes, we work on furnaces of all ages. For older units, we'll let you know if parts are available and whether repair makes economic sense. Sometimes older furnaces can be kept running reliably; other times replacement is the better investment.",
      },
      {
        question: "What brands of furnaces do you repair in Chesterville?",
        answer:
          "We repair all major brands including Lennox, Carrier, Trane, Goodman, Bryant, Rheem, Napoleon, and others. If you have an uncommon brand, call us—we can likely help.",
      },
    ],
  },

  "furnace-repair-iroquois": {
    serviceSlug: "furnace-repair",
    locationSlug: "iroquois",
    metaTitle: "Furnace Repair in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Iroquois heating emergency? We're nearby and available 24/7. Certified technicians repair gas, propane & oil furnaces. South Dundas's trusted HVAC team since day one.",
    h1: "Furnace Repair Services in Iroquois, Ontario",
    localIntro:
      "Iroquois homeowners count on Alpine Air Heating and Cooling for professional furnace repair service. This South Dundas community along the St. Lawrence Seaway needs reliable heating to handle cold winters, and we're here to help when your furnace has problems. Our technicians respond promptly to Iroquois service calls, understanding that a broken furnace in winter is an emergency. Whether you live in the village centre or in the rural areas surrounding Iroquois, we provide the same quality diagnostic and repair service. We work on all furnace types and fuel sources common in the area, and we stock parts to complete most repairs during our initial visit. No surprises—we explain what's wrong and provide a clear quote before starting repairs.",
    faqs: [
      {
        question: "Do you offer same-day furnace repair in Iroquois?",
        answer:
          "Yes, for most calls we can provide same-day service to Iroquois. Emergency no-heat situations receive priority dispatch. Call us as early in the day as possible for the fastest response.",
      },
      {
        question: "What causes furnaces to fail in Iroquois-area homes?",
        answer:
          "Common causes include dirty filters restricting airflow, igniter or pilot light problems, thermostat issues, blower motor failures, and aging components. Regular maintenance helps prevent many of these problems.",
      },
      {
        question: "Can you repair my propane furnace in Iroquois?",
        answer:
          "Absolutely. Many Iroquois-area homes use propane heat, and our technicians are experienced with propane furnace repair. We service all fuel types including propane, natural gas, and oil.",
      },
      {
        question: "How much does a furnace repair cost in Iroquois?",
        answer:
          "Costs vary based on the problem. We charge a diagnostic fee (which applies to the repair if you proceed) and provide upfront pricing. Minor repairs might be a few hundred dollars; major components like blower motors cost more. We always quote before proceeding.",
      },
    ],
  },

  // ========================================
  // FURNACE INSTALLATION - 4 LOCATIONS
  // ========================================
  "furnace-installation-winchester": {
    serviceSlug: "furnace-installation",
    locationSlug: "winchester",
    metaTitle: "Furnace Installation in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Upgrading your Winchester home's furnace? Compare high-efficiency options with free in-home quotes. Lennox, Carrier, Goodman & more. Financing available.",
    h1: "Furnace Installation Services in Winchester, Ontario",
    localIntro:
      "When it's time for a new furnace, Winchester homeowners turn to Alpine Air Heating and Cooling for professional installation. As the heart of North Dundas, Winchester experiences the full range of Ontario seasons, and a properly sized, efficiently installed furnace is essential for winter comfort. Our team helps you select the right furnace for your Winchester home, considering factors like square footage, insulation levels, existing ductwork, and your budget. We install all major brands and focus on high-efficiency models that reduce heating costs over time. From century homes in the village to newer builds on the outskirts, we've installed furnaces throughout Winchester and understand what works best for different property types.",
    faqs: [
      {
        question: "How much does a new furnace cost in Winchester?",
        answer:
          "Furnace prices vary based on efficiency rating, brand, and your home's requirements. Mid-range systems typically run $3,500-$5,500 installed, while high-efficiency models may be $5,000-$7,500+. We provide free quotes with multiple options so you can choose what fits your budget.",
      },
      {
        question: "What size furnace does my Winchester home need?",
        answer:
          "Proper sizing requires a heat load calculation based on your home's square footage, insulation, windows, and other factors. An oversized furnace wastes energy; an undersized one can't keep up. We calculate the right size for your specific home.",
      },
      {
        question: "How long does furnace installation take in Winchester?",
        answer:
          "Most furnace installations complete in one day, typically 4-8 hours depending on the complexity. We'll remove your old furnace, install the new one, connect all systems, test everything, and show you how to operate your new equipment.",
      },
      {
        question: "Do you offer financing for furnace installation in Winchester?",
        answer:
          "Yes, we offer financing options to help Winchester homeowners afford a new furnace. Contact us to discuss payment plans that work for your budget.",
      },
    ],
  },

  "furnace-installation-morrisburg": {
    serviceSlug: "furnace-installation",
    locationSlug: "morrisburg",
    metaTitle: "Furnace Installation in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Time for a new furnace in Morrisburg? Get expert sizing, professional installation & warranty protection. Gas, propane or oil—we install them all. Free estimates.",
    h1: "Furnace Installation Services in Morrisburg, Ontario",
    localIntro:
      "Alpine Air Heating and Cooling provides expert furnace installation throughout Morrisburg and South Dundas. Whether you're replacing an aging system or installing heating in a new construction, our certified technicians deliver quality installations that keep your home warm for years to come. Morrisburg's location along the St. Lawrence means cold winters and the importance of reliable heating. We help you choose the right furnace—gas, propane, or other fuel types—based on your home's needs and what's available in your area. Our installations meet all local codes and manufacturer specifications, ensuring safe operation and protecting your warranty. We've installed furnaces in Morrisburg homes of all types, from historic properties to modern builds.",
    faqs: [
      {
        question: "What furnace brands do you install in Morrisburg?",
        answer:
          "We install quality brands including Lennox, Carrier, Trane, Goodman, and others. We can recommend brands based on your budget and efficiency goals, and we stand behind the equipment we install.",
      },
      {
        question: "Can you install a propane furnace in Morrisburg?",
        answer:
          "Yes, many Morrisburg and South Dundas homes use propane. We install propane furnaces and can help you convert from oil to propane if desired. We'll ensure proper sizing and safe installation.",
      },
      {
        question: "Do I need a new furnace if mine is 20 years old?",
        answer:
          "Furnaces typically last 15-20 years. At 20 years, even if it's still running, efficiency has declined significantly and breakdown risk increases. A new high-efficiency furnace can cut heating costs substantially while providing reliable comfort.",
      },
      {
        question: "What efficiency furnace should I choose for my Morrisburg home?",
        answer:
          "High-efficiency (95%+ AFUE) furnaces cost more upfront but use less fuel. Given our cold winters and fuel costs, high-efficiency often pays for itself over time. We'll calculate potential savings to help you decide.",
      },
    ],
  },

  "furnace-installation-chesterville": {
    serviceSlug: "furnace-installation",
    locationSlug: "chesterville",
    metaTitle: "Furnace Installation in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "New furnace for your Chesterville home? We help you choose the right size and efficiency. Same-day quotes, next-week installation. North Dundas's heating specialists.",
    h1: "Furnace Installation Services in Chesterville, Ontario",
    localIntro:
      "Chesterville homeowners choose Alpine Air Heating and Cooling for professional furnace installation that provides reliable warmth through cold Ontario winters. Whether your old furnace has finally given out or you want to upgrade to a more efficient model, our team handles every aspect of the installation process. We assess your Chesterville home's heating needs, recommend appropriate equipment, provide clear pricing, and complete the installation to exacting standards. Our familiarity with Chesterville homes—from village properties to rural houses—helps us anticipate challenges and select equipment that performs well in your specific situation. We install all major furnace brands and specialize in high-efficiency models that reduce heating costs.",
    faqs: [
      {
        question: "How do I know if I need a new furnace in Chesterville?",
        answer:
          "Signs include: furnace over 15-20 years old, frequent repairs, rising heating bills, uneven heating, or the system struggling to maintain temperature. If your furnace is older and needing expensive repairs, replacement often makes more financial sense.",
      },
      {
        question: "What's involved in a furnace installation in Chesterville?",
        answer:
          "We remove your old furnace, install the new unit, connect gas lines and electrical, set up venting properly, configure the thermostat, test the system thoroughly, and show you how everything works. Most installations complete in one day.",
      },
      {
        question: "Will a new furnace reduce my heating bills in Chesterville?",
        answer:
          "If your current furnace is old or low-efficiency, yes. Modern high-efficiency furnaces (95%+ AFUE) convert nearly all fuel to heat, while older units may waste 20-40% of fuel. The savings depend on current efficiency and fuel costs.",
      },
      {
        question: "Do you offer free estimates for furnace installation in Chesterville?",
        answer:
          "Yes, we provide free in-home estimates. We'll assess your current system, measure your home's heating requirements, and provide detailed quotes with multiple equipment options.",
      },
    ],
  },

  "furnace-installation-iroquois": {
    serviceSlug: "furnace-installation",
    locationSlug: "iroquois",
    metaTitle: "Furnace Installation in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Iroquois furnace replacement made easy. 95%+ AFUE options that slash heating bills. Old furnace removed, new one installed in a day. Get your free quote today.",
    h1: "Furnace Installation Services in Iroquois, Ontario",
    localIntro:
      "When Iroquois homeowners need a new furnace, Alpine Air Heating and Cooling provides professional installation backed by local expertise. This South Dundas community along the St. Lawrence deserves quality heating equipment properly installed by technicians who understand the area's climate demands. We guide you through furnace selection, helping you understand options for efficiency, features, and pricing. Our team installs all major brands and pays careful attention to proper sizing, ductwork connections, venting, and safety. From older homes in the village to newer properties, we've handled furnace installations throughout Iroquois. We're committed to installations done right—your new furnace will operate efficiently and reliably for years to come.",
    faqs: [
      {
        question: "What's the best furnace for Iroquois weather?",
        answer:
          "For our cold winters, we recommend high-efficiency gas or propane furnaces rated 95%+ AFUE. Two-stage or modulating furnaces provide even heat and better efficiency. We'll recommend specific models based on your home and budget.",
      },
      {
        question: "Can you replace an oil furnace with gas or propane in Iroquois?",
        answer:
          "Yes, we handle fuel conversions. If natural gas is available in your area, or if you prefer propane, we can install the appropriate furnace. Conversions involve additional work but often result in lower fuel costs and cleaner operation.",
      },
      {
        question: "How soon can you install a new furnace in Iroquois?",
        answer:
          "For emergency replacements, we try to schedule within a day or two. For planned replacements, we typically schedule within a week. The installation itself usually completes in one day.",
      },
      {
        question: "What warranties come with furnace installation in Iroquois?",
        answer:
          "New furnaces include manufacturer warranties (typically 10 years on parts, some with limited lifetime heat exchanger coverage). We also provide a workmanship warranty on our installation. Proper installation is required to maintain manufacturer coverage.",
      },
    ],
  },

  // ========================================
  // AC INSTALLATION - 4 LOCATIONS
  // ========================================
  "ac-installation-winchester": {
    serviceSlug: "ac-installation",
    locationSlug: "winchester",
    metaTitle: "AC Installation in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Beat Winchester summers with central AC or ductless mini-splits. Professional installation, proper sizing, and brands you trust. Schedule your free estimate now.",
    h1: "Air Conditioning Installation in Winchester, Ontario",
    localIntro:
      "Beat the summer heat with professional air conditioning installation from Alpine Air Heating and Cooling. Winchester and North Dundas experience hot, humid summers that make reliable cooling essential for home comfort. Whether you're adding AC to a home that's never had it or replacing an aging system, our team ensures you get the right equipment properly installed. We assess your Winchester home's cooling needs, recommend appropriately sized systems, and install quality equipment from trusted brands. Our technicians understand the challenges of installing AC in different home types found throughout Winchester—from older village homes to modern builds—and we configure systems for maximum efficiency and comfort.",
    faqs: [
      {
        question: "How much does AC installation cost in Winchester?",
        answer:
          "Central AC installation typically ranges from $3,500-$6,500 depending on equipment efficiency, brand, and installation complexity. Homes without existing ductwork cost more. We provide free estimates with multiple options.",
      },
      {
        question: "Can you install central air in my older Winchester home?",
        answer:
          "Yes, though older homes may require ductwork modifications or additions. We assess your existing ductwork and recommend solutions. For homes where ductwork is impractical, ductless mini-splits are an excellent alternative.",
      },
      {
        question: "What size AC do I need for my Winchester home?",
        answer:
          "Proper sizing requires calculating your home's cooling load based on square footage, insulation, windows, sun exposure, and other factors. We perform this calculation to recommend the right size—not too big, not too small.",
      },
      {
        question: "How long does AC installation take in Winchester?",
        answer:
          "Most central AC installations complete in one day (4-8 hours). More complex installations involving ductwork modifications may take longer. We'll give you an accurate timeline during your estimate.",
      },
    ],
  },

  "ac-installation-morrisburg": {
    serviceSlug: "ac-installation",
    locationSlug: "morrisburg",
    metaTitle: "AC Installation in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Adding AC to your Morrisburg home? We install central air and ductless systems for any budget. Combat St. Lawrence humidity with expert installation. Free quotes.",
    h1: "Air Conditioning Installation in Morrisburg, Ontario",
    localIntro:
      "Morrisburg homeowners trust Alpine Air Heating and Cooling for professional air conditioning installation. Summer along the St. Lawrence brings heat and humidity, and quality cooling makes your home comfortable during the warmest months. We install central air conditioning systems matched to your home's needs, ensuring efficient operation and effective cooling throughout your living space. Our team works with all home types found in Morrisburg—from historic properties to modern construction—and we solve the challenges of adding cooling to homes that weren't originally designed for it. We install trusted brands known for reliability and efficiency, and our installations meet all codes and manufacturer requirements.",
    faqs: [
      {
        question: "What AC brands do you install in Morrisburg?",
        answer:
          "We install quality brands including Lennox, Carrier, Trane, and Goodman. We can recommend specific models based on your efficiency preferences, budget, and features desired. All equipment we install is backed by manufacturer warranties.",
      },
      {
        question: "Is central AC worth it in Morrisburg?",
        answer:
          "Central AC provides consistent, whole-home cooling that window units can't match. It's more efficient, quieter, and doesn't block windows. For Morrisburg's warm summers and humidity, central AC significantly improves home comfort.",
      },
      {
        question: "Can you add AC to a Morrisburg home with radiator heat?",
        answer:
          "Yes, though homes without ductwork require either adding ducts or choosing a ductless mini-split system. Mini-splits are often ideal for older Morrisburg homes—efficient, effective, and don't require major modifications.",
      },
      {
        question: "How efficient are modern air conditioners?",
        answer:
          "Modern AC units are rated by SEER (Seasonal Energy Efficiency Ratio). Current minimums are 14-15 SEER, with high-efficiency units reaching 20+ SEER. Higher SEER means lower operating costs but higher purchase price. We help you find the right balance.",
      },
    ],
  },

  "ac-installation-chesterville": {
    serviceSlug: "ac-installation",
    locationSlug: "chesterville",
    metaTitle: "AC Installation in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Chesterville air conditioning installation by certified pros. Ductless mini-splits or central AC—we match the system to your home. Call for same-day estimates.",
    h1: "Air Conditioning Installation in Chesterville, Ontario",
    localIntro:
      "Stay cool through Chesterville summers with professional air conditioning installation from Alpine Air Heating and Cooling. North Dundas experiences hot, humid weather that makes air conditioning increasingly essential for home comfort. Our team helps Chesterville homeowners select and install the right cooling system for their needs. We consider your home's layout, existing HVAC equipment, and budget to recommend systems that deliver effective, efficient cooling. Whether you have ductwork in place or need a solution for a home without ducts, we have options that work. Our installations are done right—properly sized equipment, correct airflow, and all work meeting manufacturer specifications and local codes.",
    faqs: [
      {
        question: "Do I need ductwork for AC installation in Chesterville?",
        answer:
          "Traditional central AC requires ductwork. If your Chesterville home has a forced-air furnace, you likely have ducts we can use. If not, we can add ductwork or install a ductless mini-split system that provides efficient cooling without ducts.",
      },
      {
        question: "What's the best AC system for a Chesterville home?",
        answer:
          "The best system depends on your home's size, layout, and existing equipment. For homes with ductwork, central AC is usually best. For homes without ducts or for additions, ductless mini-splits work well. We assess your situation and recommend the right solution.",
      },
      {
        question: "How long will a new AC last in Chesterville?",
        answer:
          "Quality air conditioners typically last 15-20 years with proper maintenance. Our installations use quality equipment and proper techniques to maximize system lifespan. Annual maintenance helps ensure long, reliable operation.",
      },
      {
        question: "When is the best time to install AC in Chesterville?",
        answer:
          "Spring is ideal—before the summer rush and when weather permits easy installation. However, we install AC year-round. Scheduling in off-season may offer more flexibility in timing.",
      },
    ],
  },

  "ac-installation-iroquois": {
    serviceSlug: "ac-installation",
    locationSlug: "iroquois",
    metaTitle: "AC Installation in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Stay cool this summer in Iroquois. Central AC & mini-split installation with humidity control for Seaway-area homes. Trusted South Dundas cooling contractor.",
    h1: "Air Conditioning Installation in Iroquois, Ontario",
    localIntro:
      "Iroquois homeowners choose Alpine Air Heating and Cooling for air conditioning installation that delivers reliable summer comfort. Along the St. Lawrence, summers bring heat and humidity that make good cooling essential. We install quality air conditioning systems sized correctly for your Iroquois home, ensuring efficient operation without overworking or short-cycling. Our team has installed AC in many Iroquois properties and understands the challenges of different home types and configurations. Whether you're upgrading an old system, adding AC for the first time, or need cooling for an addition, we provide professional installation with clear pricing and quality workmanship.",
    faqs: [
      {
        question: "How much does it cost to add AC to my Iroquois home?",
        answer:
          "Costs depend on equipment selected and installation requirements. Basic installations with existing ductwork run $3,500-$5,000. Homes needing ductwork or choosing high-efficiency equipment may be $5,000-$8,000+. We provide free estimates.",
      },
      {
        question: "Can you install a ductless AC system in Iroquois?",
        answer:
          "Yes, ductless mini-splits are excellent for Iroquois homes without ductwork, room additions, or supplemental cooling. They're efficient, effective, and relatively easy to install without major modifications.",
      },
      {
        question: "Will a new AC help with humidity in my Iroquois home?",
        answer:
          "Yes, properly sized air conditioners remove humidity as they cool. This is important for comfort along the St. Lawrence where summer humidity can be high. Correct sizing is key—oversized units don't run long enough to dehumidify effectively.",
      },
      {
        question: "What should I expect during AC installation in Iroquois?",
        answer:
          "We install the outdoor condenser unit, connect refrigerant lines to your indoor air handler or furnace, set up the thermostat, and test the complete system. Most installations complete in one day with minimal disruption.",
      },
    ],
  },

  // ========================================
  // AC REPAIR - 4 LOCATIONS
  // ========================================
  "ac-repair-winchester": {
    serviceSlug: "ac-repair",
    locationSlug: "winchester",
    metaTitle: "AC Repair in Winchester, Ontario | Alpine Air",
    metaDescription:
      "AC not cooling in Winchester? Don't sweat it—our technicians fix all makes and models fast. Refrigerant, compressors, fans & more. Call for same-day repair.",
    h1: "Air Conditioning Repair in Winchester, Ontario",
    localIntro:
      "When your air conditioner stops cooling effectively, Alpine Air Heating and Cooling provides fast, reliable AC repair throughout Winchester and North Dundas. Summer heat waves make a working air conditioner essential, and we respond quickly to restore your comfort. Our technicians diagnose AC problems accurately—whether it's low refrigerant, a failed compressor, electrical issues, or airflow problems—and complete repairs efficiently. We service all major AC brands and carry common parts for faster fixes. Winchester homeowners appreciate our honest assessments and upfront pricing. If your AC isn't cooling properly, making strange noises, or won't turn on at all, call us for prompt, professional service.",
    faqs: [
      {
        question: "How fast can you repair my AC in Winchester?",
        answer:
          "We offer same-day AC repair service for most Winchester calls. During heat waves, we prioritize no-cooling emergencies. Call us as early as possible for the fastest response.",
      },
      {
        question: "Why is my AC running but not cooling in Winchester?",
        answer:
          "Common causes include low refrigerant (often from a leak), dirty coils, blocked airflow, thermostat problems, or compressor issues. Our technicians diagnose the specific cause and provide a repair quote.",
      },
      {
        question: "Do you repair all AC brands in Winchester?",
        answer:
          "Yes, we service all major brands including Lennox, Carrier, Trane, Goodman, Rheem, and others. Whatever brand you have, we can diagnose and repair it.",
      },
      {
        question: "How much does AC repair cost in Winchester?",
        answer:
          "Repair costs depend on the problem. We charge a diagnostic fee that applies to the repair if you proceed. Minor repairs may be a few hundred dollars; major components cost more. We provide upfront pricing before any work begins.",
      },
    ],
  },

  "ac-repair-morrisburg": {
    serviceSlug: "ac-repair",
    locationSlug: "morrisburg",
    metaTitle: "AC Repair in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Morrisburg AC broken? Get it fixed today. We diagnose leaks, electrical faults, frozen coils & more. Honest quotes before work begins. South Dundas service area.",
    h1: "Air Conditioning Repair in Morrisburg, Ontario",
    localIntro:
      "Morrisburg homeowners depend on Alpine Air Heating and Cooling for reliable air conditioning repair when cooling problems arise. Summer heat along the St. Lawrence makes AC essential, and we provide fast service to get your system working again. Our experienced technicians troubleshoot AC issues of all types—from units that won't start to systems that run constantly without cooling effectively. We service central air conditioners, ductless mini-splits, and all major brands found in Morrisburg homes. Honest diagnosis and clear pricing mean you'll understand what's wrong and what it costs to fix before we begin any repair work.",
    faqs: [
      {
        question: "What AC problems do you repair in Morrisburg?",
        answer:
          "We repair all AC issues including refrigerant leaks, compressor failures, fan motor problems, electrical malfunctions, thermostat issues, frozen coils, and drainage problems. Whatever's wrong with your AC, we can diagnose and fix it.",
      },
      {
        question: "My AC is leaking water in my Morrisburg home—what's wrong?",
        answer:
          "Water leaking from your AC usually indicates a clogged condensate drain, frozen evaporator coil, or drain pan problem. These are common issues we repair frequently. Call us to prevent water damage and restore proper operation.",
      },
      {
        question: "Should I repair or replace my old AC in Morrisburg?",
        answer:
          "If your AC is under 10-12 years old and the repair is reasonable, repair often makes sense. For older units or expensive repairs (like compressor replacement), a new efficient system may be the better investment. We give honest advice.",
      },
      {
        question: "Do you offer emergency AC repair in Morrisburg?",
        answer:
          "Yes, we provide emergency AC service for urgent situations. During heat waves, losing cooling can be a health concern, especially for vulnerable family members. We prioritize these calls.",
      },
    ],
  },

  "ac-repair-chesterville": {
    serviceSlug: "ac-repair",
    locationSlug: "chesterville",
    metaTitle: "AC Repair in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Chesterville air conditioner on the fritz? We're your local repair experts. Central AC, ductless & heat pumps serviced. Fast diagnosis, fair prices. Book today.",
    h1: "Air Conditioning Repair in Chesterville, Ontario",
    localIntro:
      "Alpine Air Heating and Cooling provides dependable AC repair to Chesterville and surrounding North Dundas communities. When your air conditioner isn't working properly, our technicians respond quickly to diagnose the problem and restore your cooling. We understand how uncomfortable a broken AC makes your home during hot summer weather, and we work efficiently to get your system running again. Our team services all AC types and brands, from central air systems to ductless units. We carry common repair parts for faster service and provide upfront pricing so you know exactly what repairs will cost before we start work.",
    faqs: [
      {
        question: "How quickly can you get to Chesterville for AC repair?",
        answer:
          "Chesterville is in our core service area, so we typically offer same-day service. For emergency situations during heat waves, we prioritize your call to restore cooling as quickly as possible.",
      },
      {
        question: "Why is my AC making noise in my Chesterville home?",
        answer:
          "Unusual AC noises indicate problems: grinding may mean motor bearings, squealing could be a belt issue, clicking might be electrical, and banging often indicates loose components. These should be addressed before causing further damage.",
      },
      {
        question: "Do you repair ductless AC systems in Chesterville?",
        answer:
          "Yes, we service ductless mini-split systems as well as traditional central AC. Our technicians are trained in all types of cooling equipment commonly found in Chesterville homes.",
      },
      {
        question: "What does AC repair cost in Chesterville?",
        answer:
          "Repair costs vary by issue. We charge a diagnostic fee (applied to repair if you proceed) and provide clear pricing before beginning work. Simple fixes cost less than component replacements like motors or compressors.",
      },
    ],
  },

  "ac-repair-iroquois": {
    serviceSlug: "ac-repair",
    locationSlug: "iroquois",
    metaTitle: "AC Repair in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Iroquois AC acting up? Get cool again with same-day repair service. We fix all brands—Lennox, Carrier, Trane & more. Seaway Valley's responsive cooling techs.",
    h1: "Air Conditioning Repair in Iroquois, Ontario",
    localIntro:
      "Iroquois homeowners count on Alpine Air Heating and Cooling for professional AC repair when cooling problems occur. Our team responds promptly to Iroquois service calls, understanding that summer heat and humidity make a working air conditioner essential for comfort. We troubleshoot and repair all types of AC issues—systems that won't turn on, units that run constantly, poor cooling performance, unusual noises, and more. Our technicians service all major brands and carry parts for common repairs. You'll receive an honest diagnosis of the problem and clear pricing before we proceed with any work.",
    faqs: [
      {
        question: "Do you offer same-day AC repair in Iroquois?",
        answer:
          "Yes, we typically provide same-day service to Iroquois. During heat waves, AC emergencies receive priority. Call as early in the day as possible for the fastest response.",
      },
      {
        question: "My AC won't turn on in my Iroquois home—what should I check?",
        answer:
          "Check that the thermostat is set correctly, the circuit breaker hasn't tripped, and the outdoor unit isn't blocked. If these are fine and the AC still won't start, call us for professional diagnosis.",
      },
      {
        question: "What brands of AC do you repair in Iroquois?",
        answer:
          "We repair all major brands including Lennox, Carrier, Trane, Goodman, Rheem, Bryant, and others. Our technicians are trained to work on any residential AC system.",
      },
      {
        question: "How do I know if my AC needs repair or replacement?",
        answer:
          "Consider repair if the unit is under 10-12 years old and the repair is relatively minor. For older units, frequent repairs, or expensive component failures (like compressors), replacement may be more economical. We'll give you honest guidance.",
      },
    ],
  },

  // ========================================
  // HEAT PUMPS - 4 LOCATIONS
  // ========================================
  "heat-pumps-winchester": {
    serviceSlug: "heat-pumps",
    locationSlug: "winchester",
    metaTitle: "Heat Pump Installation in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Slash your Winchester heating bills with a cold-climate heat pump. Works to -25°C, heats and cools your home. Free assessment—see if a heat pump is right for you.",
    h1: "Heat Pump Services in Winchester, Ontario",
    localIntro:
      "Heat pumps offer Winchester homeowners an efficient alternative for heating and cooling, and Alpine Air Heating and Cooling provides expert installation and service. Modern cold-climate heat pumps work effectively even in our harsh Ontario winters, providing efficient heating down to very low temperatures. During summer, the same equipment provides air conditioning. This dual functionality, combined with excellent efficiency, makes heat pumps increasingly popular in Winchester and throughout North Dundas. We help homeowners understand whether a heat pump makes sense for their situation, select appropriate equipment, and install systems for optimal performance. Whether you want a heat pump as your primary heating system or to supplement an existing furnace, we design solutions that work.",
    faqs: [
      {
        question: "Do heat pumps work in Winchester winters?",
        answer:
          "Yes, modern cold-climate heat pumps operate efficiently down to -25°C or below. They provide primary heating through most winter weather. Some homeowners pair them with a backup furnace for the coldest days, though many cold-climate models handle even extreme cold well.",
      },
      {
        question: "How much can a heat pump save on heating costs in Winchester?",
        answer:
          "Heat pumps typically cost 30-50% less to operate than propane or oil heat, and can be cheaper than natural gas depending on electricity rates. Savings depend on your current fuel costs and the heat pump's efficiency. We can estimate potential savings for your situation.",
      },
      {
        question: "What type of heat pump is best for Winchester homes?",
        answer:
          "For Winchester's climate, we recommend cold-climate rated air-source heat pumps. Ductless mini-splits work well for homes without ductwork; ducted heat pumps integrate with existing furnace systems. We assess your home and recommend the best option.",
      },
      {
        question: "How much does heat pump installation cost in Winchester?",
        answer:
          "Costs vary based on system type and size. Ductless mini-splits typically run $4,000-$8,000 for single-zone systems. Whole-home ducted systems cost more. We provide free estimates with detailed pricing.",
      },
    ],
  },

  "heat-pumps-morrisburg": {
    serviceSlug: "heat-pumps",
    locationSlug: "morrisburg",
    metaTitle: "Heat Pump Installation in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Morrisburg homeowners: cut heating costs 30-50% vs oil or propane. Cold-climate heat pumps provide heat AND AC. Expert installation, financing options available.",
    h1: "Heat Pump Services in Morrisburg, Ontario",
    localIntro:
      "Morrisburg homeowners looking for efficient heating and cooling turn to Alpine Air Heating and Cooling for heat pump solutions. Heat pumps provide both heating and air conditioning from a single system, with efficiency that typically beats traditional heating methods. Along the St. Lawrence, where many homes use propane or oil, switching to a heat pump can significantly reduce heating costs. We install cold-climate heat pumps designed for Ontario winters—modern units that work efficiently even when temperatures drop well below freezing. Whether you want a complete heat pump system or want to add a heat pump to work with your existing furnace, we design and install solutions matched to Morrisburg homes and budgets.",
    faqs: [
      {
        question: "Can a heat pump replace my oil furnace in Morrisburg?",
        answer:
          "Yes, many Morrisburg homeowners are replacing oil heat with heat pumps for lower operating costs and cleaner operation. A cold-climate heat pump can handle most winter heating. Some choose to keep a backup system for extreme cold, but many rely on heat pumps alone.",
      },
      {
        question: "What are the benefits of a heat pump in Morrisburg?",
        answer:
          "Heat pumps provide efficient heating and cooling from one system, typically cost less to operate than oil or propane, require no fuel deliveries, produce no combustion emissions, and provide air conditioning in summer.",
      },
      {
        question: "Do you service existing heat pumps in Morrisburg?",
        answer:
          "Yes, we service and repair all heat pump brands. Regular maintenance keeps your heat pump running efficiently. If your heat pump isn't performing well, we can diagnose and fix the problem.",
      },
      {
        question: "Is a ductless heat pump good for my Morrisburg home?",
        answer:
          "Ductless mini-splits are excellent for homes without ductwork, which includes many older Morrisburg properties. They're efficient, effective, and install without major modifications. They can heat and cool individual rooms or entire homes.",
      },
    ],
  },

  "heat-pumps-chesterville": {
    serviceSlug: "heat-pumps",
    locationSlug: "chesterville",
    metaTitle: "Heat Pump Installation in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Considering a heat pump for your Chesterville home? Get year-round comfort from one system. Ductless or ducted options—we'll find the right fit. Free consultation.",
    h1: "Heat Pump Services in Chesterville, Ontario",
    localIntro:
      "Alpine Air Heating and Cooling helps Chesterville homeowners discover the benefits of heat pump technology. Heat pumps provide efficient heating and cooling from a single system, making them increasingly popular in North Dundas. Modern cold-climate heat pumps work well even in our cold winters, offering an alternative to traditional furnaces—especially for homes currently heating with propane or oil. We assess your Chesterville home's needs, explain your options, and install systems designed for our climate. Whether you want a ductless mini-split for targeted comfort, a whole-home ducted system, or a heat pump that works alongside your existing furnace, we provide solutions that deliver year-round comfort efficiently.",
    faqs: [
      {
        question: "How efficient are heat pumps in Chesterville's climate?",
        answer:
          "Cold-climate heat pumps operate efficiently down to very cold temperatures. They typically deliver 2-3 times more heat energy than the electricity they consume, making them much more efficient than electric resistance heating and often cheaper than fossil fuels.",
      },
      {
        question: "Should I replace my furnace with a heat pump in Chesterville?",
        answer:
          "It depends on your current system and goals. Heat pumps work well as primary heating in our climate. Many homeowners keep a furnace as backup for extremely cold days. We can discuss options that make sense for your situation and budget.",
      },
      {
        question: "What's a cold-climate heat pump?",
        answer:
          "Cold-climate heat pumps are specifically designed to operate efficiently at low temperatures. Standard heat pumps lose capacity in cold weather; cold-climate models use advanced technology to maintain heating output even when temperatures drop to -25°C or below.",
      },
      {
        question: "Do you install mini-split heat pumps in Chesterville?",
        answer:
          "Yes, mini-splits are one of our most popular options in Chesterville. They're efficient, effective, and don't require ductwork—ideal for older homes, additions, or homeowners who want zone-by-zone control.",
      },
    ],
  },

  "heat-pumps-iroquois": {
    serviceSlug: "heat-pumps",
    locationSlug: "iroquois",
    metaTitle: "Heat Pump Installation in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Replace your Iroquois oil or propane furnace with an efficient heat pump. Works in our coldest winters, provides AC in summer. Learn your savings potential today.",
    h1: "Heat Pump Services in Iroquois, Ontario",
    localIntro:
      "Iroquois homeowners interested in efficient heating and cooling choose Alpine Air Heating and Cooling for heat pump solutions. Heat pumps have advanced significantly and now provide effective heating even in our cold South Dundas winters. For homes currently using propane or oil, heat pumps often offer lower operating costs while also providing air conditioning. We install cold-climate heat pump systems designed for Ontario's weather, from ductless mini-splits to whole-home ducted systems. Our team helps you understand whether a heat pump fits your Iroquois home and budget, then provides professional installation and ongoing service support.",
    faqs: [
      {
        question: "Will a heat pump save money compared to propane in Iroquois?",
        answer:
          "Usually yes. Heat pumps typically cost significantly less to operate than propane. The exact savings depend on propane prices, electricity rates, and the heat pump's efficiency. We can estimate potential savings for your situation.",
      },
      {
        question: "Can a heat pump provide all my heating in Iroquois?",
        answer:
          "Modern cold-climate heat pumps can provide all heating for most homes. They work efficiently down to very low temperatures. Some homeowners choose to keep a backup heating source for extreme cold or power outages, but many rely solely on heat pumps.",
      },
      {
        question: "Do heat pumps work for cooling in Iroquois summers?",
        answer:
          "Yes, heat pumps provide air conditioning in summer by reversing their operation. The same system that heats your home in winter cools it in summer. This dual function is a key advantage—you get both heating and cooling from one system.",
      },
      {
        question: "How long does heat pump installation take in Iroquois?",
        answer:
          "Most heat pump installations complete in one day. Ductless systems are often faster; ducted systems or those requiring significant modifications may take longer. We provide a timeline during your estimate.",
      },
    ],
  },

  // ========================================
  // MAINTENANCE PLANS - 4 LOCATIONS
  // ========================================
  "maintenance-plans-winchester": {
    serviceSlug: "maintenance-plans",
    locationSlug: "winchester",
    metaTitle: "HVAC Maintenance Plans in Winchester, Ontario | Alpine Air",
    metaDescription:
      "Protect your Winchester furnace and AC with annual tune-ups. Fewer breakdowns, lower bills, priority service when you need it. Plans from $15/month.",
    h1: "HVAC Maintenance Plans for Winchester Homes",
    localIntro:
      "Keep your heating and cooling systems running reliably with an HVAC maintenance plan from Alpine Air Heating and Cooling. Winchester homeowners who maintain their equipment enjoy fewer breakdowns, lower energy bills, and longer system life. Our maintenance plans include scheduled seasonal tune-ups for your furnace and air conditioner, plus priority service and repair discounts when you need us. Regular maintenance catches small problems before they become expensive repairs—especially important given our demanding climate with cold winters and hot summers. Join the Winchester homeowners who protect their comfort investment with preventive maintenance from a local company that knows your community.",
    faqs: [
      {
        question: "What's included in your Winchester maintenance plans?",
        answer:
          "Our plans include annual furnace and AC tune-ups, priority scheduling when you need service, discounts on repairs, and no overtime charges for after-hours calls. We inspect, clean, and adjust your equipment to ensure optimal performance.",
      },
      {
        question: "How much do HVAC maintenance plans cost in Winchester?",
        answer:
          "Plans typically run $150-$300 annually depending on coverage level and equipment. Considering the cost of a single emergency repair, maintenance plans usually pay for themselves while preventing inconvenient breakdowns.",
      },
      {
        question: "Do I really need HVAC maintenance in Winchester?",
        answer:
          "Regular maintenance significantly reduces breakdown risk, lowers energy bills, and extends equipment life. Most manufacturers require annual maintenance to maintain warranty coverage. It's an investment that typically saves money long-term.",
      },
      {
        question: "When should furnace and AC maintenance be done in Winchester?",
        answer:
          "Furnace maintenance is best done in fall before heating season. AC maintenance is best in spring before cooling season. Our plans include both, scheduled at optimal times.",
      },
    ],
  },

  "maintenance-plans-morrisburg": {
    serviceSlug: "maintenance-plans",
    locationSlug: "morrisburg",
    metaTitle: "HVAC Maintenance Plans in Morrisburg, Ontario | Alpine Air",
    metaDescription:
      "Morrisburg HVAC maintenance: spring AC check-up + fall furnace tune-up. Get priority scheduling, repair discounts & peace of mind. Join happy plan members today.",
    h1: "HVAC Maintenance Plans for Morrisburg Homes",
    localIntro:
      "Protect your heating and cooling investment with an HVAC maintenance plan from Alpine Air Heating and Cooling. Morrisburg homeowners know that reliable HVAC is essential—whether it's keeping warm during St. Lawrence winters or staying cool in humid summers. Our maintenance plans provide scheduled professional tune-ups for your furnace and air conditioner, keeping equipment running efficiently and catching problems early. Plan members also receive priority service (important during extreme weather) and discounts on any repairs needed. Regular maintenance extends equipment life, improves efficiency, and gives you peace of mind that your systems are ready when you need them.",
    faqs: [
      {
        question: "Why should I get an HVAC maintenance plan in Morrisburg?",
        answer:
          "Maintenance plans prevent unexpected breakdowns, lower energy costs, extend equipment life, and provide priority service when you need help. For Morrisburg's climate with demanding winters and summers, keeping equipment in top shape matters.",
      },
      {
        question: "What does HVAC maintenance include in Morrisburg?",
        answer:
          "Furnace maintenance includes inspection, cleaning, safety checks, and adjustments. AC maintenance includes coil cleaning, refrigerant check, electrical inspection, and performance testing. Both services ensure your equipment operates safely and efficiently.",
      },
      {
        question: "Do maintenance plans include repairs in Morrisburg?",
        answer:
          "Plans include the tune-ups themselves. Repairs, if needed, are discounted for plan members. The goal of maintenance is to prevent repairs, but if issues are found, you'll receive priority service at reduced rates.",
      },
      {
        question: "Can I get a maintenance plan for an older system in Morrisburg?",
        answer:
          "Yes, maintenance is especially valuable for older equipment. We'll assess your system's condition. If it's in reasonable shape, maintenance helps it last longer. If it's nearing end of life, we'll let you know honestly.",
      },
    ],
  },

  "maintenance-plans-chesterville": {
    serviceSlug: "maintenance-plans",
    locationSlug: "chesterville",
    metaTitle: "HVAC Maintenance Plans in Chesterville, Ontario | Alpine Air",
    metaDescription:
      "Don't wait for your Chesterville furnace to break down. Our maintenance plans catch problems early, keep warranties valid & save money long-term. See plan options.",
    h1: "HVAC Maintenance Plans for Chesterville Homes",
    localIntro:
      "Alpine Air Heating and Cooling offers HVAC maintenance plans designed for Chesterville homeowners who want reliable, efficient heating and cooling. Regular maintenance is the best way to prevent unexpected breakdowns, especially during extreme weather when you need your systems most. Our plans include professional tune-ups for both heating and cooling equipment, scheduled at the optimal times of year. Chesterville plan members also receive priority scheduling—when your furnace stops working in January, you go to the front of the line. Add repair discounts and you'll likely save more than the plan costs while enjoying peace of mind about your home comfort.",
    faqs: [
      {
        question: "What are the benefits of a maintenance plan in Chesterville?",
        answer:
          "Benefits include: fewer unexpected breakdowns, lower energy bills from efficient operation, extended equipment life, priority service scheduling, repair discounts, and the confidence that your systems are professionally maintained.",
      },
      {
        question: "How often is maintenance performed in Chesterville?",
        answer:
          "Standard plans include two visits annually—one for heating (fall) and one for cooling (spring). This ensures your systems are ready for the demanding seasons ahead.",
      },
      {
        question: "Do I need a maintenance plan if my system is new?",
        answer:
          "Yes, especially for new systems. Most manufacturers require annual maintenance to keep the warranty valid. Starting maintenance early helps your new equipment last as long as possible.",
      },
      {
        question: "What happens if something breaks between maintenance visits in Chesterville?",
        answer:
          "As a plan member, you receive priority scheduling for any service calls and discounts on repairs. Maintenance reduces breakdowns but doesn't eliminate them entirely—and when issues occur, you get faster, more affordable service.",
      },
    ],
  },

  "maintenance-plans-iroquois": {
    serviceSlug: "maintenance-plans",
    locationSlug: "iroquois",
    metaTitle: "HVAC Maintenance Plans in Iroquois, Ontario | Alpine Air",
    metaDescription:
      "Iroquois homeowners: prevent mid-winter furnace failures with scheduled maintenance. Two visits per year, priority repairs & 15% off parts. Affordable protection.",
    h1: "HVAC Maintenance Plans for Iroquois Homes",
    localIntro:
      "Keep your Iroquois home comfortable year-round with an HVAC maintenance plan from Alpine Air Heating and Cooling. Regular professional maintenance is the key to reliable, efficient heating and cooling—helping you avoid the stress and cost of unexpected breakdowns. Our maintenance plans provide scheduled seasonal tune-ups for your furnace and air conditioner, performed by experienced technicians who know what to look for. Iroquois plan members also receive priority service when problems occur and discounts on any repairs needed. Given our cold winters and warm, humid summers, maintaining your HVAC equipment just makes sense.",
    faqs: [
      {
        question: "Is HVAC maintenance worth it in Iroquois?",
        answer:
          "Yes. Regular maintenance typically reduces energy costs, prevents costly breakdowns, and extends equipment life. The cost of a maintenance plan is often less than a single emergency repair, making it a sound investment.",
      },
      {
        question: "What do you check during furnace maintenance in Iroquois?",
        answer:
          "We inspect and clean the burners, check the heat exchanger for cracks, test safety controls, inspect the venting system, check the blower motor, replace or clean filters, and verify proper operation. We're looking for safety issues and anything affecting performance.",
      },
      {
        question: "What do you check during AC maintenance in Iroquois?",
        answer:
          "AC maintenance includes cleaning condenser and evaporator coils, checking refrigerant levels, inspecting electrical connections, testing the thermostat, checking the condensate drain, and verifying proper cooling output.",
      },
      {
        question: "Do maintenance plans include emergency service in Iroquois?",
        answer:
          "Plan members receive priority scheduling for all service calls, including emergencies. While there may still be a service charge, you get faster response and discounted repair rates.",
      },
    ],
  },
};

// Helper functions
export function getLocationServiceData(
  serviceSlug: string,
  locationSlug: string
): LocationServiceData | undefined {
  const key = `${serviceSlug}-${locationSlug}`;
  return locationServices[key];
}

export function getLocationServicesByService(
  serviceSlug: string
): LocationServiceData[] {
  return Object.values(locationServices).filter(
    (ls) => ls.serviceSlug === serviceSlug
  );
}

export function getLocationServicesByLocation(
  locationSlug: string
): LocationServiceData[] {
  return Object.values(locationServices).filter(
    (ls) => ls.locationSlug === locationSlug
  );
}

export function getAllLocationServiceCombinations(): {
  serviceSlug: string;
  locationSlug: string;
}[] {
  return Object.values(locationServices).map((ls) => ({
    serviceSlug: ls.serviceSlug,
    locationSlug: ls.locationSlug,
  }));
}

export function isValidLocationServiceCombination(
  serviceSlug: string,
  locationSlug: string
): boolean {
  return `${serviceSlug}-${locationSlug}` in locationServices;
}
