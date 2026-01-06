export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  category: "heating" | "cooling" | "other";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  benefits: {
    title: string;
    description: string;
  }[];
  process: {
    step: number;
    title: string;
    description: string;
  }[];
  commonIssues: {
    issue: string;
    description: string;
  }[];
  faqs: ServiceFAQ[];
  relatedServices: string[];
}

export const services: Record<string, ServiceData> = {
  "furnace-installation": {
    slug: "furnace-installation",
    title: "Furnace Installation",
    category: "heating",
    metaTitle: "Furnace Installation in North & South Dundas | Alpine Air",
    metaDescription:
      "Professional furnace installation services in Winchester, Morrisburg, and surrounding areas. Energy-efficient heating systems with expert installation. Free quotes available.",
    h1: "Professional Furnace Installation Services",
    intro:
      "When it's time to replace your old furnace or install a new heating system, Alpine Air Heating and Cooling delivers expert furnace installation throughout North Dundas and South Dundas. Our certified technicians help you select the right furnace for your home's size, insulation levels, and heating requirements. We install all major brands including Lennox, Carrier, Trane, and Goodman, ensuring your new system operates at peak efficiency from day one.",
    benefits: [
      {
        title: "Right-Sized Equipment Selection",
        description:
          "We perform detailed heat load calculations to determine the exact furnace size your home needs. An oversized furnace wastes energy and cycles too frequently, while an undersized unit struggles to maintain comfort. Our precise sizing ensures optimal efficiency and longevity.",
      },
      {
        title: "Energy-Efficient Options",
        description:
          "Today's high-efficiency furnaces can achieve up to 98% AFUE ratings, meaning nearly all the fuel converts to heat. We'll help you understand the long-term savings of investing in a higher-efficiency model versus standard units, factoring in Ontario's energy costs.",
      },
      {
        title: "Professional Installation Standards",
        description:
          "Proper installation is crucial for furnace performance and safety. Our technicians follow manufacturer specifications and building codes, ensuring correct venting, gas line connections, and electrical work. We test everything before leaving your home.",
      },
      {
        title: "Warranty Protection",
        description:
          "A professional installation protects your manufacturer warranty. We register your new furnace and provide documentation for your records. Our own workmanship warranty gives you additional peace of mind.",
      },
    ],
    process: [
      {
        step: 1,
        title: "In-Home Assessment",
        description:
          "We visit your home to evaluate your current heating system, ductwork condition, insulation levels, and discuss your comfort goals and budget.",
      },
      {
        step: 2,
        title: "System Recommendation",
        description:
          "Based on our assessment, we provide detailed recommendations with multiple options at different price points, including efficiency ratings and estimated operating costs.",
      },
      {
        step: 3,
        title: "Scheduled Installation",
        description:
          "We schedule installation at your convenience. Most furnace installations complete in one day, minimizing disruption to your household.",
      },
      {
        step: 4,
        title: "Professional Installation",
        description:
          "Our team removes your old furnace, installs the new unit, connects all systems, and ensures proper venting and safety compliance.",
      },
      {
        step: 5,
        title: "Testing and Training",
        description:
          "We thoroughly test the system, demonstrate thermostat operation, explain maintenance requirements, and answer all your questions.",
      },
    ],
    commonIssues: [
      {
        issue: "Old Furnace Over 15-20 Years",
        description:
          "Furnaces typically last 15-20 years. If yours is approaching this age and needing frequent repairs, replacement is often more economical than continued fixes.",
      },
      {
        issue: "Rising Energy Bills",
        description:
          "Older furnaces lose efficiency over time. If your heating costs keep climbing despite similar usage, a new high-efficiency furnace can significantly reduce bills.",
      },
      {
        issue: "Uneven Heating Throughout Home",
        description:
          "Hot and cold spots may indicate your current furnace can't properly heat your space. A properly sized new system ensures consistent comfort.",
      },
      {
        issue: "Frequent Repairs Needed",
        description:
          "If you're calling for repairs multiple times per season, those costs add up quickly. A new furnace eliminates repair bills and provides reliable heat.",
      },
    ],
    faqs: [
      {
        question: "How long does furnace installation take?",
        answer:
          "Most furnace installations complete in 4-8 hours, allowing us to finish in a single day. Complex installations involving ductwork modifications may require additional time. We'll provide a specific timeline during your consultation.",
      },
      {
        question: "What size furnace do I need for my home?",
        answer:
          "Furnace size depends on your home's square footage, insulation quality, window efficiency, ceiling height, and local climate. We perform Manual J calculations to determine the exact BTU output your home requires for efficient heating.",
      },
      {
        question: "Should I choose a single-stage or two-stage furnace?",
        answer:
          "Two-stage furnaces run at lower capacity most of the time, only using full power during extreme cold. This provides more even heating, quieter operation, and better efficiency. Single-stage units cost less upfront but may have higher operating costs.",
      },
      {
        question: "What brands do you install?",
        answer:
          "We install all major furnace brands including Lennox, Carrier, Trane, Goodman, Rheem, and Bryant. We'll recommend brands based on your budget, efficiency goals, and warranty preferences.",
      },
      {
        question: "Do you offer financing for new furnace installation?",
        answer:
          "Yes, we offer flexible financing options to help make your new furnace affordable. Contact us to discuss payment plans that fit your budget.",
      },
    ],
    relatedServices: [
      "furnace-repair",
      "furnace-maintenance",
      "heat-pumps",
      "thermostat-installation",
    ],
  },

  "furnace-repair": {
    slug: "furnace-repair",
    title: "Furnace Repair",
    category: "heating",
    metaTitle: "Furnace Repair in Winchester & Morrisburg | Alpine Air",
    metaDescription:
      "Fast, reliable furnace repair services in North Dundas and South Dundas. 24/7 emergency heating repair available. Experienced technicians, upfront pricing.",
    h1: "Expert Furnace Repair Services",
    intro:
      "When your furnace stops working in the middle of an Ontario winter, you need fast, reliable repair service. Alpine Air Heating and Cooling provides expert furnace repair throughout Winchester, Morrisburg, Chesterville, Iroquois, and surrounding communities. Our certified technicians diagnose and fix all furnace brands and models, restoring your home's warmth quickly. We stock common replacement parts for faster repairs and offer emergency service when you need it most.",
    benefits: [
      {
        title: "Fast Response Times",
        description:
          "We understand that a broken furnace is an emergency, especially during cold weather. Our team prioritizes urgent repairs and works efficiently to restore your heat. Most repairs complete in a single visit.",
      },
      {
        title: "Experienced Diagnostics",
        description:
          "Our technicians have years of experience troubleshooting all furnace types, from older models to the latest high-efficiency units. We accurately identify problems the first time, avoiding unnecessary part replacements.",
      },
      {
        title: "Upfront, Honest Pricing",
        description:
          "Before any repair work begins, we provide a clear estimate of costs. You'll know exactly what the repair involves and what it will cost. No surprises, no hidden fees.",
      },
      {
        title: "Quality Parts and Workmanship",
        description:
          "We use quality OEM or equivalent parts for all repairs. Our work is backed by our repair warranty, giving you confidence in the fix.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Schedule Service Call",
        description:
          "Contact us by phone or online. We'll gather information about your furnace issue and schedule a convenient appointment time.",
      },
      {
        step: 2,
        title: "Diagnostic Inspection",
        description:
          "Our technician thoroughly inspects your furnace, checking all components to identify the root cause of the problem.",
      },
      {
        step: 3,
        title: "Provide Repair Estimate",
        description:
          "We explain what we found, what repair is needed, and provide an upfront cost estimate before proceeding.",
      },
      {
        step: 4,
        title: "Complete the Repair",
        description:
          "With your approval, we complete the repair using quality parts. Most common repairs finish the same day.",
      },
      {
        step: 5,
        title: "Test and Verify",
        description:
          "We test the furnace through a full heating cycle, verify proper operation, and ensure your home is warming properly.",
      },
    ],
    commonIssues: [
      {
        issue: "Furnace Not Producing Heat",
        description:
          "Could indicate ignition problems, a faulty thermostat, gas supply issues, or a tripped safety switch. Our diagnostics pinpoint the exact cause.",
      },
      {
        issue: "Furnace Short Cycling",
        description:
          "When your furnace turns on and off frequently, it may have an overheating issue, dirty filter, or thermostat problem affecting efficiency and comfort.",
      },
      {
        issue: "Strange Noises from Furnace",
        description:
          "Banging, squealing, or rattling sounds often indicate loose components, belt problems, or bearing wear that should be addressed promptly.",
      },
      {
        issue: "Furnace Blowing Cold Air",
        description:
          "This may result from thermostat issues, pilot light problems, or flame sensor malfunctions preventing proper heating operation.",
      },
      {
        issue: "Yellow Pilot Light",
        description:
          "A yellow or flickering pilot light instead of steady blue may indicate combustion issues that require professional attention for safety.",
      },
    ],
    faqs: [
      {
        question: "Do you offer emergency furnace repair?",
        answer:
          "Yes, we provide emergency furnace repair services. When your heat goes out during cold weather, call us and we'll prioritize getting your system running again as quickly as possible.",
      },
      {
        question: "How much does furnace repair typically cost?",
        answer:
          "Repair costs vary depending on the issue and parts needed. Simple fixes like replacing a thermocouple may cost $150-250, while more complex repairs involving blower motors or control boards range higher. We always provide upfront pricing before work begins.",
      },
      {
        question: "Should I repair or replace my old furnace?",
        answer:
          "Generally, if your furnace is over 15 years old and the repair costs more than 50% of a new unit, replacement is often the better investment. We'll give you honest advice about the most cost-effective option for your situation.",
      },
      {
        question: "Why does my furnace keep turning off?",
        answer:
          "Frequent cycling can result from a dirty air filter restricting airflow, a malfunctioning thermostat, an overheating heat exchanger, or flame sensor issues. Our diagnostic service identifies the specific cause.",
      },
      {
        question: "What furnace brands do you repair?",
        answer:
          "We repair all major furnace brands including Lennox, Carrier, Trane, Goodman, Rheem, Bryant, York, and others. Our technicians are experienced with both older and newer models.",
      },
    ],
    relatedServices: [
      "furnace-installation",
      "furnace-maintenance",
      "heat-pumps",
      "thermostat-installation",
    ],
  },

  "furnace-maintenance": {
    slug: "furnace-maintenance",
    title: "Furnace Maintenance",
    category: "heating",
    metaTitle: "Furnace Maintenance & Tune-Up | North Dundas | Alpine Air",
    metaDescription:
      "Annual furnace maintenance and tune-up services in Winchester, Morrisburg, and surrounding areas. Prevent breakdowns, improve efficiency, extend furnace life.",
    h1: "Annual Furnace Maintenance Services",
    intro:
      "Regular furnace maintenance is the key to reliable heating, lower energy bills, and avoiding unexpected breakdowns. Alpine Air Heating and Cooling provides comprehensive furnace tune-up services throughout North Dundas and South Dundas. Our annual maintenance visits include thorough inspection, cleaning, and adjustment of all furnace components. This proactive approach catches small problems before they become expensive repairs and keeps your furnace running at peak efficiency all winter long.",
    benefits: [
      {
        title: "Prevent Winter Breakdowns",
        description:
          "The last thing you want is a furnace failure during the coldest days of winter. Our maintenance service identifies worn parts and potential issues, allowing for repairs during convenient times rather than emergencies.",
      },
      {
        title: "Lower Energy Bills",
        description:
          "A well-maintained furnace operates more efficiently. Clean burners, proper airflow, and calibrated controls mean your system uses less fuel to heat your home, reducing monthly energy costs.",
      },
      {
        title: "Extend Furnace Lifespan",
        description:
          "Furnaces that receive regular maintenance typically last several years longer than neglected units. The investment in annual service pays off in extended equipment life.",
      },
      {
        title: "Maintain Warranty Coverage",
        description:
          "Most furnace manufacturers require annual professional maintenance to keep warranty coverage valid. Our service records document the maintenance your warranty requires.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Thermostat Calibration",
        description:
          "We verify your thermostat accurately reads and maintains temperature, making adjustments if needed for proper heating control.",
      },
      {
        step: 2,
        title: "Electrical Connection Inspection",
        description:
          "We check all electrical connections, measure voltage and current, and tighten any loose connections that could cause problems.",
      },
      {
        step: 3,
        title: "Burner and Heat Exchanger Cleaning",
        description:
          "We clean burner components and inspect the heat exchanger for cracks or corrosion that could affect safety or efficiency.",
      },
      {
        step: 4,
        title: "Safety Control Testing",
        description:
          "We test all safety controls including the limit switch, pressure switches, and flame sensor to ensure safe operation.",
      },
      {
        step: 5,
        title: "Filter and Airflow Check",
        description:
          "We check your filter, inspect ductwork connections, and verify proper airflow throughout the system.",
      },
    ],
    commonIssues: [
      {
        issue: "Dirty Burners Reducing Efficiency",
        description:
          "Accumulated dust and debris on burners causes incomplete combustion, wasting fuel and potentially creating safety issues.",
      },
      {
        issue: "Clogged Air Filters",
        description:
          "Dirty filters restrict airflow, forcing your furnace to work harder and potentially causing overheating and premature wear.",
      },
      {
        issue: "Worn Blower Belt",
        description:
          "Frayed or loose blower belts reduce airflow and can break unexpectedly, leaving you without heat until repaired.",
      },
      {
        issue: "Dirty Flame Sensor",
        description:
          "A dirty flame sensor can't properly detect the burner flame, causing your furnace to shut down as a safety precaution.",
      },
    ],
    faqs: [
      {
        question: "How often should I have my furnace serviced?",
        answer:
          "We recommend annual furnace maintenance, ideally in fall before the heating season begins. This timing ensures your system is ready for winter and allows time to address any issues found during inspection.",
      },
      {
        question: "What's included in a furnace tune-up?",
        answer:
          "Our comprehensive tune-up includes thermostat calibration, electrical connection inspection, burner and heat exchanger cleaning, safety control testing, blower motor lubrication, filter check, and overall system performance evaluation.",
      },
      {
        question: "How much does furnace maintenance cost?",
        answer:
          "Our annual furnace maintenance service is competitively priced. Contact us for current rates and ask about our maintenance plan options that include priority scheduling and repair discounts.",
      },
      {
        question: "Can maintenance really prevent furnace problems?",
        answer:
          "Yes, regular maintenance catches many issues early. Worn parts, loose connections, and dirty components are identified and addressed before they cause breakdowns. Studies show maintained furnaces have significantly fewer emergency repairs.",
      },
      {
        question: "Do you offer maintenance plans?",
        answer:
          "Yes, we offer annual maintenance plans that include scheduled tune-ups, priority service, and discounts on repairs. These plans provide convenience and savings for homeowners who want worry-free heating.",
      },
    ],
    relatedServices: [
      "furnace-repair",
      "furnace-installation",
      "maintenance-plans",
      "thermostat-installation",
    ],
  },

  "heat-pumps": {
    slug: "heat-pumps",
    title: "Heat Pumps",
    category: "heating",
    metaTitle: "Heat Pump Installation & Repair | Winchester | Alpine Air",
    metaDescription:
      "Heat pump installation, repair, and maintenance in North Dundas and South Dundas. Energy-efficient heating and cooling solutions. Expert service, free quotes.",
    h1: "Heat Pump Installation and Service",
    intro:
      "Heat pumps offer an energy-efficient alternative to traditional heating and cooling systems, providing year-round comfort from a single unit. Alpine Air Heating and Cooling specializes in heat pump installation, repair, and maintenance throughout Winchester, Morrisburg, and surrounding communities. Modern cold-climate heat pumps work effectively even in Ontario's harsh winters, offering significant energy savings compared to conventional systems. Our team helps you select the right heat pump technology for your home and climate needs.",
    benefits: [
      {
        title: "Year-Round Comfort from One System",
        description:
          "Heat pumps provide both heating and cooling, eliminating the need for separate furnace and air conditioner units. One system handles your comfort needs in every season.",
      },
      {
        title: "Energy Efficiency Savings",
        description:
          "Heat pumps move heat rather than generating it, achieving efficiency ratings of 300% or higher. This translates to significantly lower operating costs compared to electric resistance heating or older systems.",
      },
      {
        title: "Cold Climate Performance",
        description:
          "Today's cold climate heat pumps are designed to perform in temperatures well below freezing. We install units specifically engineered for Canadian winters, ensuring reliable heating even during cold snaps.",
      },
      {
        title: "Reduced Carbon Footprint",
        description:
          "Heat pumps produce no direct emissions and, when paired with renewable electricity, offer a path to significantly reduced household carbon footprint.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Home Assessment",
        description:
          "We evaluate your home's heating and cooling needs, existing systems, insulation levels, and electrical capacity to determine the best heat pump solution.",
      },
      {
        step: 2,
        title: "System Design",
        description:
          "We design a heat pump system sized correctly for your home, selecting equipment that performs well in our local climate conditions.",
      },
      {
        step: 3,
        title: "Professional Installation",
        description:
          "Our technicians install the outdoor and indoor units, refrigerant lines, and controls according to manufacturer specifications and building codes.",
      },
      {
        step: 4,
        title: "System Commissioning",
        description:
          "We test the system in both heating and cooling modes, verify proper refrigerant charge, and ensure optimal performance.",
      },
      {
        step: 5,
        title: "Owner Education",
        description:
          "We demonstrate system operation, explain maintenance requirements, and answer your questions about getting the most from your heat pump.",
      },
    ],
    commonIssues: [
      {
        issue: "Heat Pump Not Heating",
        description:
          "Could indicate refrigerant issues, a faulty reversing valve, defrost problems, or thermostat settings. Professional diagnosis identifies the specific cause.",
      },
      {
        issue: "Icing on Outdoor Unit",
        description:
          "Some frost is normal in heating mode, but excessive ice buildup suggests defrost cycle problems, low refrigerant, or airflow restrictions.",
      },
      {
        issue: "Heat Pump Running Constantly",
        description:
          "May indicate the unit is undersized, has low refrigerant charge, or is struggling with extreme temperatures. Could also signal a thermostat issue.",
      },
      {
        issue: "Unusual Noises",
        description:
          "Grinding, squealing, or rattling sounds from your heat pump suggest mechanical issues that should be addressed before causing further damage.",
      },
    ],
    faqs: [
      {
        question: "Do heat pumps work in cold Canadian winters?",
        answer:
          "Yes, modern cold climate heat pumps are designed to operate efficiently in temperatures as low as -25°C or colder. We install units specifically rated for our Ontario climate, and many homeowners use them as their primary heating source with backup heat for extreme cold.",
      },
      {
        question: "How much can I save with a heat pump?",
        answer:
          "Savings depend on your current heating system and local energy costs. Homeowners switching from electric baseboard or oil heating often see 30-50% reductions in heating costs. We can estimate your potential savings based on your specific situation.",
      },
      {
        question: "What's the difference between air source and ground source heat pumps?",
        answer:
          "Air source heat pumps extract heat from outdoor air and are more affordable to install. Ground source (geothermal) heat pumps use the stable underground temperature for even greater efficiency but require significant excavation. We can help you decide which type suits your property and budget.",
      },
      {
        question: "Do heat pumps require much maintenance?",
        answer:
          "Heat pumps need annual professional maintenance similar to a central air conditioner. This includes cleaning coils, checking refrigerant levels, inspecting electrical connections, and verifying defrost operation. Regular maintenance ensures efficient operation and long equipment life.",
      },
      {
        question: "Can a heat pump replace my furnace and air conditioner?",
        answer:
          "In many cases, yes. A properly sized cold climate heat pump can serve as your primary heating and cooling system. Some homeowners keep their existing furnace as backup for the coldest days, while others rely entirely on their heat pump.",
      },
    ],
    relatedServices: [
      "furnace-installation",
      "ac-installation",
      "ductless-mini-splits",
      "thermostat-installation",
    ],
  },

  "boiler-services": {
    slug: "boiler-services",
    title: "Boiler Services",
    category: "heating",
    metaTitle: "Boiler Repair & Installation | North Dundas | Alpine Air",
    metaDescription:
      "Professional boiler installation, repair, and maintenance in Winchester, Morrisburg, and surrounding areas. Hydronic heating experts serving North and South Dundas.",
    h1: "Boiler Installation, Repair, and Maintenance",
    intro:
      "Boiler heating systems provide comfortable, even warmth through hot water radiators or radiant floor heating. Alpine Air Heating and Cooling offers comprehensive boiler services throughout North Dundas and South Dundas, including installation, repair, and maintenance for all boiler types. Whether you have a traditional cast iron boiler or a modern high-efficiency condensing unit, our experienced technicians keep your hydronic heating system running reliably. We serve Winchester, Morrisburg, Chesterville, Iroquois, and all surrounding communities.",
    benefits: [
      {
        title: "Even, Comfortable Heat",
        description:
          "Boiler systems provide consistent, gentle heat without the drafts and temperature swings common with forced air systems. Radiant warmth feels comfortable at lower thermostat settings.",
      },
      {
        title: "Quiet Operation",
        description:
          "Without a blower motor pushing air through ducts, boiler heating systems operate nearly silently. Hot water circulates quietly through pipes to radiators or floor tubing.",
      },
      {
        title: "Better Indoor Air Quality",
        description:
          "Boiler systems don't circulate air, so they don't distribute dust, allergens, or other particles throughout your home like forced air systems can.",
      },
      {
        title: "Long Equipment Life",
        description:
          "Well-maintained boilers often last 20-30 years or more. The simple, durable design of quality boilers provides decades of reliable heating.",
      },
    ],
    process: [
      {
        step: 1,
        title: "System Evaluation",
        description:
          "We assess your boiler, distribution system, and heating needs to understand your specific situation and recommend appropriate service.",
      },
      {
        step: 2,
        title: "Service Recommendation",
        description:
          "Whether you need repair, maintenance, or replacement, we explain our findings and provide clear options with upfront pricing.",
      },
      {
        step: 3,
        title: "Professional Service",
        description:
          "Our technicians perform repairs, maintenance, or installation to manufacturer standards, ensuring safe and efficient operation.",
      },
      {
        step: 4,
        title: "Testing and Verification",
        description:
          "We test the system thoroughly, checking water temperature, pressure, safety controls, and heat distribution.",
      },
      {
        step: 5,
        title: "Maintenance Guidance",
        description:
          "We explain proper boiler care and recommend a maintenance schedule to maximize efficiency and equipment life.",
      },
    ],
    commonIssues: [
      {
        issue: "No Heat from Boiler",
        description:
          "Could indicate pilot light issues, thermostat problems, circulator pump failure, or low water level. Professional diagnosis identifies the specific cause.",
      },
      {
        issue: "Boiler Leaking Water",
        description:
          "Leaks may come from pressure relief valves, corroded pipes, or faulty seals. Prompt repair prevents water damage and system problems.",
      },
      {
        issue: "Radiators Not Heating Evenly",
        description:
          "Air trapped in radiators or circulation problems can cause some radiators to stay cold while others work properly. Bleeding and system balancing often resolves this.",
      },
      {
        issue: "Strange Boiler Noises",
        description:
          "Kettling, banging, or gurgling sounds often indicate mineral buildup, air in the system, or circulation issues that need professional attention.",
      },
    ],
    faqs: [
      {
        question: "How often should my boiler be serviced?",
        answer:
          "We recommend annual boiler maintenance before each heating season. Regular service includes cleaning, safety checks, and efficiency optimization that prevents problems and extends equipment life.",
      },
      {
        question: "Should I repair or replace my old boiler?",
        answer:
          "If your boiler is over 20-25 years old, frequently needs repairs, or has declining efficiency, replacement may be more economical. Modern high-efficiency boilers can reduce fuel costs by 20-30%. We'll help you evaluate the best option.",
      },
      {
        question: "What's the difference between a standard and condensing boiler?",
        answer:
          "Condensing boilers capture heat from exhaust gases that standard boilers waste, achieving efficiency ratings of 90-98% compared to 80-85% for standard units. The energy savings often justify the higher upfront cost, especially with rising fuel prices.",
      },
      {
        question: "Why is my boiler pressure low?",
        answer:
          "Low pressure usually indicates a water leak somewhere in the system or that air has entered the system. While you can add water through the fill valve, recurring low pressure should be professionally diagnosed to find and fix the underlying cause.",
      },
      {
        question: "Do you service all boiler brands?",
        answer:
          "Yes, we service all major boiler brands including Weil-McLain, Burnham, Buderus, Viessmann, Triangle Tube, and others. Our technicians are experienced with both older and modern boiler systems.",
      },
    ],
    relatedServices: [
      "furnace-installation",
      "furnace-repair",
      "maintenance-plans",
      "thermostat-installation",
    ],
  },

  "ac-installation": {
    slug: "ac-installation",
    title: "Air Conditioning Installation",
    category: "cooling",
    metaTitle: "AC Installation in Winchester & Morrisburg | Alpine Air",
    metaDescription:
      "Professional air conditioning installation in North Dundas and South Dundas. Energy-efficient central AC systems. Expert sizing, quality installation, free quotes.",
    h1: "Professional Air Conditioning Installation",
    intro:
      "Ontario summers bring heat and humidity that make air conditioning essential for home comfort. Alpine Air Heating and Cooling provides expert air conditioning installation throughout Winchester, Morrisburg, Chesterville, Iroquois, and surrounding communities. Our certified technicians help you select the right cooling system for your home, ensuring proper sizing for efficient operation. We install all major AC brands and stand behind our work with comprehensive warranties. Whether you're adding AC to a home without it or replacing an aging system, we deliver quality installation that keeps you cool for years to come.",
    benefits: [
      {
        title: "Proper System Sizing",
        description:
          "We perform detailed cooling load calculations to determine the exact AC capacity your home needs. Proper sizing ensures efficient operation, appropriate humidity control, and lasting comfort without wasted energy.",
      },
      {
        title: "Energy-Efficient Options",
        description:
          "Modern air conditioners with high SEER2 ratings use significantly less electricity than older units. We help you understand the long-term savings of investing in higher efficiency equipment.",
      },
      {
        title: "Quality Installation Practices",
        description:
          "Proper installation is essential for AC performance and longevity. We ensure correct refrigerant charge, proper airflow, secure electrical connections, and optimized ductwork for maximum efficiency.",
      },
      {
        title: "Warranty Protection",
        description:
          "Professional installation protects your manufacturer warranty and ensures coverage if issues arise. We also provide our own workmanship warranty for additional peace of mind.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Cooling Load Assessment",
        description:
          "We evaluate your home's size, insulation, window exposure, and other factors to calculate precise cooling requirements.",
      },
      {
        step: 2,
        title: "System Selection",
        description:
          "Based on our assessment, we recommend appropriate AC systems with options at different efficiency levels and price points.",
      },
      {
        step: 3,
        title: "Installation Scheduling",
        description:
          "We schedule installation at your convenience, typically completing most installations in a single day.",
      },
      {
        step: 4,
        title: "Professional Installation",
        description:
          "Our team installs the outdoor condenser, indoor evaporator coil, refrigerant lines, and thermostat according to manufacturer specifications.",
      },
      {
        step: 5,
        title: "Testing and Commissioning",
        description:
          "We verify refrigerant charge, test cooling performance, check airflow, and ensure the system operates at peak efficiency.",
      },
    ],
    commonIssues: [
      {
        issue: "Old AC Over 10-15 Years",
        description:
          "Air conditioners typically last 10-15 years. Older units use outdated refrigerants and operate less efficiently than modern systems.",
      },
      {
        issue: "Frequent AC Repairs",
        description:
          "If your air conditioner needs repairs every summer, replacement may be more economical than continuing to fix an aging system.",
      },
      {
        issue: "High Cooling Bills",
        description:
          "Older, inefficient AC units cost more to operate. Modern high-SEER systems can significantly reduce your summer electricity bills.",
      },
      {
        issue: "Inadequate Cooling",
        description:
          "If your current AC can't keep up with summer heat, it may be undersized or failing. A properly sized new system provides reliable comfort.",
      },
    ],
    faqs: [
      {
        question: "How much does AC installation cost?",
        answer:
          "Installation costs depend on system size, efficiency rating, and installation complexity. We provide free in-home quotes with detailed pricing for your specific situation, including equipment options at different price points.",
      },
      {
        question: "What size air conditioner do I need?",
        answer:
          "AC size is measured in tons of cooling capacity. The right size depends on your home's square footage, insulation, windows, and other factors. We perform calculations to determine exact requirements—typically 1 ton per 500-600 square feet in well-insulated homes.",
      },
      {
        question: "What SEER rating should I choose?",
        answer:
          "SEER2 ratings measure efficiency—higher numbers mean lower operating costs. Minimum efficiency units start around 14-15 SEER2, while premium units reach 20+ SEER2. The best choice depends on your budget, usage patterns, and how long you plan to stay in your home.",
      },
      {
        question: "Can you install AC if I don't have existing ductwork?",
        answer:
          "Yes, we offer several options for homes without ducts, including ductless mini-split systems that provide efficient cooling without extensive renovation. We can also discuss adding ductwork if central AC is preferred.",
      },
      {
        question: "What brands do you install?",
        answer:
          "We install quality AC systems from major manufacturers including Lennox, Carrier, Trane, Goodman, Rheem, and others. We'll recommend brands based on your efficiency goals, budget, and warranty preferences.",
      },
    ],
    relatedServices: [
      "ac-repair",
      "ac-maintenance",
      "ductless-mini-splits",
      "thermostat-installation",
    ],
  },

  "ac-repair": {
    slug: "ac-repair",
    title: "Air Conditioning Repair",
    category: "cooling",
    metaTitle: "AC Repair in North Dundas & South Dundas | Alpine Air",
    metaDescription:
      "Fast, reliable AC repair in Winchester, Morrisburg, and surrounding areas. Expert diagnosis, quality repairs, all brands serviced. Beat the heat with Alpine Air.",
    h1: "Expert Air Conditioning Repair Services",
    intro:
      "When your air conditioner breaks down during a hot Ontario summer, you need fast, reliable repair service. Alpine Air Heating and Cooling provides expert AC repair throughout North Dundas and South Dundas, serving Winchester, Morrisburg, Chesterville, Iroquois, and surrounding communities. Our certified technicians diagnose and repair all AC brands and models, from common fixes to complex problems. We stock common replacement parts for faster repairs and work efficiently to restore your cool comfort quickly.",
    benefits: [
      {
        title: "Prompt Service Response",
        description:
          "We understand that a failed AC in summer heat is uncomfortable and potentially dangerous. Our team prioritizes cooling repairs and works efficiently to restore your comfort as quickly as possible.",
      },
      {
        title: "Accurate Diagnostics",
        description:
          "Our experienced technicians properly diagnose AC problems, identifying the root cause rather than just treating symptoms. This approach means effective repairs that last.",
      },
      {
        title: "Transparent Pricing",
        description:
          "We provide clear, upfront estimates before beginning any repair work. You'll know exactly what the problem is and what it costs to fix before we proceed.",
      },
      {
        title: "Quality Repairs",
        description:
          "We use quality parts and follow proper repair procedures. Our repairs are backed by warranty, giving you confidence in our work.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Schedule Service",
        description:
          "Contact us to describe your AC problem. We'll schedule a service call at a time convenient for you.",
      },
      {
        step: 2,
        title: "System Diagnosis",
        description:
          "Our technician thoroughly inspects your AC system, checking refrigerant levels, electrical components, airflow, and all key systems.",
      },
      {
        step: 3,
        title: "Repair Estimate",
        description:
          "We explain what we found and provide an upfront cost estimate for the repair before proceeding with any work.",
      },
      {
        step: 4,
        title: "Complete Repair",
        description:
          "With your approval, we complete the repair using quality parts and proper techniques.",
      },
      {
        step: 5,
        title: "Verify Performance",
        description:
          "We test the system to ensure proper cooling, check refrigerant charge, and verify your AC is working correctly.",
      },
    ],
    commonIssues: [
      {
        issue: "AC Not Cooling",
        description:
          "Could indicate low refrigerant, compressor problems, dirty coils, or airflow restrictions. Professional diagnosis identifies the specific cause.",
      },
      {
        issue: "AC Running but Not Cold",
        description:
          "Often caused by refrigerant leaks, frozen evaporator coils, or a failing compressor. These issues require professional repair.",
      },
      {
        issue: "AC Making Strange Noises",
        description:
          "Grinding, squealing, or banging sounds indicate mechanical problems that should be addressed before causing further damage.",
      },
      {
        issue: "AC Cycling On and Off Frequently",
        description:
          "Short cycling may result from an oversized unit, refrigerant issues, thermostat problems, or restricted airflow.",
      },
      {
        issue: "Water Leaking from AC",
        description:
          "Leaks often indicate a clogged condensate drain, frozen coil, or other issues that prevent proper moisture drainage.",
      },
    ],
    faqs: [
      {
        question: "How quickly can you repair my AC?",
        answer:
          "We prioritize AC repairs during hot weather and typically schedule service within 24-48 hours, often same-day for urgent situations. Most repairs complete in a single visit once diagnosed.",
      },
      {
        question: "How much does AC repair cost?",
        answer:
          "Repair costs vary depending on the problem. Simple fixes like capacitor replacement may cost $150-300, while compressor or refrigerant repairs cost more. We always provide upfront pricing before starting work.",
      },
      {
        question: "Should I repair or replace my old AC?",
        answer:
          "If your AC is over 10-12 years old and needs a major repair costing more than half a new system, replacement often makes more sense. We'll give honest advice about the most cost-effective option for your situation.",
      },
      {
        question: "Why is my AC freezing up?",
        answer:
          "Frozen AC coils typically result from restricted airflow (dirty filter or blocked vents), low refrigerant charge, or blower motor problems. Turn off the AC to let it thaw and call for service to address the underlying cause.",
      },
      {
        question: "What AC brands do you repair?",
        answer:
          "We repair all major AC brands including Lennox, Carrier, Trane, Goodman, Rheem, Bryant, York, and others. Our technicians are experienced with both older and newer air conditioning systems.",
      },
    ],
    relatedServices: [
      "ac-installation",
      "ac-maintenance",
      "ductless-mini-splits",
      "thermostat-installation",
    ],
  },

  "ac-maintenance": {
    slug: "ac-maintenance",
    title: "Air Conditioning Maintenance",
    category: "cooling",
    metaTitle: "AC Maintenance & Tune-Up | Winchester Area | Alpine Air",
    metaDescription:
      "Annual AC maintenance and tune-up services in North Dundas and South Dundas. Prevent breakdowns, improve efficiency, and extend AC lifespan. Schedule today.",
    h1: "Annual Air Conditioning Maintenance",
    intro:
      "Regular air conditioning maintenance ensures reliable cooling, lower energy bills, and prevents unexpected breakdowns during the hottest days of summer. Alpine Air Heating and Cooling provides comprehensive AC tune-up services throughout Winchester, Morrisburg, and surrounding communities. Our annual maintenance visits include thorough inspection, cleaning, and optimization of your cooling system. This proactive care catches small problems before they become expensive repairs and keeps your AC running efficiently all season long.",
    benefits: [
      {
        title: "Prevent Summer Breakdowns",
        description:
          "The worst time for an AC failure is during a heat wave. Our maintenance service identifies worn parts, refrigerant issues, and other problems before they cause system failure.",
      },
      {
        title: "Lower Cooling Costs",
        description:
          "Clean coils, proper refrigerant charge, and optimized airflow help your AC operate more efficiently. A well-maintained system uses less electricity to cool your home.",
      },
      {
        title: "Extend Equipment Life",
        description:
          "Air conditioners that receive regular maintenance typically last several years longer than neglected units. Annual service protects your investment.",
      },
      {
        title: "Maintain Warranty Coverage",
        description:
          "Most AC manufacturers require annual professional maintenance for warranty coverage. Our documented service keeps your warranty valid.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Thermostat Verification",
        description:
          "We check thermostat operation and calibration, ensuring accurate temperature control for efficient cooling.",
      },
      {
        step: 2,
        title: "Electrical Inspection",
        description:
          "We examine all electrical connections, measure voltage and amperage, and tighten any loose connections.",
      },
      {
        step: 3,
        title: "Coil Cleaning",
        description:
          "We clean the evaporator and condenser coils, removing dirt and debris that reduce cooling efficiency.",
      },
      {
        step: 4,
        title: "Refrigerant Check",
        description:
          "We verify refrigerant charge and check for leaks that could affect cooling performance and efficiency.",
      },
      {
        step: 5,
        title: "Overall System Test",
        description:
          "We run the system through a complete cooling cycle, checking temperatures, airflow, and overall performance.",
      },
    ],
    commonIssues: [
      {
        issue: "Dirty Condenser Coils",
        description:
          "Outdoor coils accumulate dirt, grass, and debris that insulate against heat transfer, reducing cooling capacity and efficiency.",
      },
      {
        issue: "Clogged Air Filters",
        description:
          "Dirty filters restrict airflow, causing the system to work harder and potentially leading to frozen coils or compressor damage.",
      },
      {
        issue: "Low Refrigerant Charge",
        description:
          "Refrigerant doesn't get used up—low levels indicate a leak. Low charge reduces cooling capacity and can damage the compressor.",
      },
      {
        issue: "Clogged Condensate Drain",
        description:
          "Blocked drain lines cause water backup and potential water damage. Regular maintenance keeps drains clear.",
      },
    ],
    faqs: [
      {
        question: "When should I have my AC serviced?",
        answer:
          "We recommend AC maintenance in spring, before the cooling season begins. This timing ensures your system is ready for summer heat and allows time to address any issues discovered during service.",
      },
      {
        question: "What's included in AC maintenance?",
        answer:
          "Our comprehensive service includes thermostat check, electrical inspection, coil cleaning, refrigerant verification, condensate drain clearing, filter check, and overall system performance evaluation.",
      },
      {
        question: "How much does AC maintenance cost?",
        answer:
          "Our annual AC maintenance service is competitively priced. Contact us for current rates and ask about maintenance plan options that include scheduling priority and repair discounts.",
      },
      {
        question: "Can I do AC maintenance myself?",
        answer:
          "Homeowners can replace filters and clear debris from around the outdoor unit. However, professional maintenance includes refrigerant checks, electrical testing, and coil cleaning that require specialized tools and expertise.",
      },
      {
        question: "Do you offer combined heating and cooling maintenance?",
        answer:
          "Yes, our maintenance plans can cover both your AC and furnace with seasonal service visits. This comprehensive approach ensures year-round comfort system reliability.",
      },
    ],
    relatedServices: [
      "ac-repair",
      "ac-installation",
      "maintenance-plans",
      "duct-cleaning",
    ],
  },

  "ductless-mini-splits": {
    slug: "ductless-mini-splits",
    title: "Ductless Mini-Splits",
    category: "cooling",
    metaTitle: "Ductless Mini-Split Installation | North Dundas | Alpine Air",
    metaDescription:
      "Ductless mini-split AC and heat pump installation in Winchester, Morrisburg, and area. Efficient zoned comfort without ducts. Expert installation, free quotes.",
    h1: "Ductless Mini-Split Installation and Service",
    intro:
      "Ductless mini-split systems provide efficient, flexible heating and cooling without the need for ductwork. Alpine Air Heating and Cooling specializes in ductless system installation throughout North Dundas and South Dundas. These systems are ideal for home additions, converted spaces, older homes without ducts, or anyone wanting zone-based comfort control. Modern mini-splits offer exceptional efficiency, quiet operation, and the ability to heat and cool individual rooms to different temperatures. Our team helps you design and install the perfect ductless solution for your needs.",
    benefits: [
      {
        title: "No Ductwork Required",
        description:
          "Mini-splits need only a small hole in the wall for refrigerant lines, making them perfect for homes without existing ducts, additions, or spaces where adding ducts isn't practical.",
      },
      {
        title: "Zoned Comfort Control",
        description:
          "Each indoor unit operates independently, allowing different temperatures in different rooms. Heat or cool only the spaces you're using, when you're using them.",
      },
      {
        title: "High Energy Efficiency",
        description:
          "Mini-splits avoid the energy losses associated with ductwork and achieve high efficiency ratings. Many models qualify for energy rebates and incentives.",
      },
      {
        title: "Quiet Operation",
        description:
          "Indoor units operate at whisper-quiet levels, and the compressor noise stays outside. Many units are quieter than a normal conversation.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Space Assessment",
        description:
          "We evaluate the areas you want to heat and cool, considering room sizes, sun exposure, insulation, and your comfort goals.",
      },
      {
        step: 2,
        title: "System Design",
        description:
          "We design a mini-split system with the right capacity and number of indoor units for your specific application.",
      },
      {
        step: 3,
        title: "Indoor Unit Placement",
        description:
          "We work with you to determine optimal locations for indoor units, balancing performance, aesthetics, and practical installation considerations.",
      },
      {
        step: 4,
        title: "Professional Installation",
        description:
          "Our technicians install indoor and outdoor units, run refrigerant lines, and complete all electrical connections.",
      },
      {
        step: 5,
        title: "System Testing",
        description:
          "We test all units in heating and cooling modes, program controls, and demonstrate system operation.",
      },
    ],
    commonIssues: [
      {
        issue: "Room Addition Needs Heating/Cooling",
        description:
          "When you add a room but your existing HVAC can't extend to it, a mini-split provides independent climate control without modifying your main system.",
      },
      {
        issue: "Hot or Cold Rooms",
        description:
          "Some rooms are always uncomfortable despite your main system working. A mini-split provides targeted conditioning for problem areas.",
      },
      {
        issue: "Home Without Ductwork",
        description:
          "Many older homes have hot water or electric heat without ducts. Mini-splits add efficient cooling and supplemental heating without major renovation.",
      },
      {
        issue: "Garage or Workshop Climate Control",
        description:
          "Detached or semi-detached spaces often can't connect to home HVAC. Mini-splits provide independent heating and cooling for these spaces.",
      },
    ],
    faqs: [
      {
        question: "How much does a ductless mini-split cost?",
        answer:
          "Single-zone mini-split installation typically ranges from $3,000-5,000 depending on capacity and efficiency. Multi-zone systems cost more. We provide free in-home quotes tailored to your specific needs and space requirements.",
      },
      {
        question: "Can mini-splits heat as well as cool?",
        answer:
          "Yes, most mini-splits are heat pumps that provide both heating and cooling. Cold climate models work efficiently even in Ontario winters, making them a year-round comfort solution.",
      },
      {
        question: "How many rooms can one outdoor unit serve?",
        answer:
          "Multi-zone outdoor units can typically support 2-5 indoor units, depending on the model and capacity. Each indoor unit is sized for its specific room and operates independently.",
      },
      {
        question: "Are ductless systems expensive to operate?",
        answer:
          "Mini-splits are actually very efficient to operate. High SEER ratings and the ability to heat or cool only occupied spaces typically result in lower energy costs than central systems, especially in homes with varied usage patterns.",
      },
      {
        question: "How long does mini-split installation take?",
        answer:
          "Single-zone installation usually completes in 4-6 hours. Multi-zone systems may take a full day or more depending on complexity. We'll provide a timeline specific to your installation.",
      },
    ],
    relatedServices: [
      "ac-installation",
      "heat-pumps",
      "indoor-air-quality",
      "thermostat-installation",
    ],
  },

  "indoor-air-quality": {
    slug: "indoor-air-quality",
    title: "Indoor Air Quality",
    category: "other",
    metaTitle: "Indoor Air Quality Solutions | Winchester | Alpine Air",
    metaDescription:
      "Improve your home's air quality with air purifiers, humidifiers, and ventilation solutions. Serving North Dundas and South Dundas. Breathe easier at home.",
    h1: "Indoor Air Quality Solutions",
    intro:
      "The air inside your home can be 2-5 times more polluted than outdoor air, affecting your family's health and comfort. Alpine Air Heating and Cooling provides comprehensive indoor air quality solutions throughout Winchester, Morrisburg, and surrounding communities. From air purification systems that remove allergens and pathogens to humidifiers that maintain comfortable moisture levels, we help you create a healthier home environment. Our IAQ experts assess your specific needs and recommend solutions that integrate seamlessly with your existing HVAC system.",
    benefits: [
      {
        title: "Healthier Living Environment",
        description:
          "Proper filtration and purification remove dust, pollen, pet dander, mold spores, and other allergens that trigger respiratory issues and allergies.",
      },
      {
        title: "Balanced Humidity",
        description:
          "Ontario winters bring extremely dry indoor air that causes discomfort, dry skin, and respiratory irritation. Whole-home humidifiers maintain optimal humidity levels for health and comfort.",
      },
      {
        title: "Odor and VOC Removal",
        description:
          "Advanced air purification systems eliminate cooking odors, chemical vapors, and other volatile organic compounds that affect air quality.",
      },
      {
        title: "Protected Home",
        description:
          "Proper humidity and air quality protect wood floors, furniture, and musical instruments from damage caused by dry air or excess moisture.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Air Quality Assessment",
        description:
          "We evaluate your home's current air quality, identify specific concerns, and discuss symptoms or issues you've noticed.",
      },
      {
        step: 2,
        title: "Solution Recommendation",
        description:
          "Based on assessment, we recommend appropriate products such as air purifiers, humidifiers, dehumidifiers, or ventilation systems.",
      },
      {
        step: 3,
        title: "System Integration",
        description:
          "We design solutions that work with your existing HVAC system for seamless, whole-home coverage.",
      },
      {
        step: 4,
        title: "Professional Installation",
        description:
          "Our technicians install equipment properly, ensuring optimal performance and integration with your heating and cooling system.",
      },
      {
        step: 5,
        title: "Education and Setup",
        description:
          "We explain how to use and maintain your new IAQ equipment for lasting benefits.",
      },
    ],
    commonIssues: [
      {
        issue: "Allergy and Asthma Symptoms",
        description:
          "If family members suffer from allergies or asthma, airborne particles in your home may be triggering symptoms. Enhanced filtration can provide significant relief.",
      },
      {
        issue: "Dry Winter Air",
        description:
          "Dry air causes itchy skin, sore throats, static electricity, and can worsen respiratory conditions. Whole-home humidification solves these problems.",
      },
      {
        issue: "Musty Odors or Mold Concerns",
        description:
          "Excess moisture creates conditions for mold growth and musty smells. Proper ventilation and dehumidification address moisture problems.",
      },
      {
        issue: "Excessive Dust",
        description:
          "If dust accumulates quickly despite regular cleaning, improved filtration captures particles before they settle on surfaces.",
      },
    ],
    faqs: [
      {
        question: "What humidity level should my home maintain?",
        answer:
          "Ideal indoor humidity is 30-50%. In winter, 30-40% is typically comfortable and prevents window condensation. In summer, staying below 50% prevents mold growth. A humidistat automatically maintains appropriate levels.",
      },
      {
        question: "Do air purifiers really work?",
        answer:
          "Yes, quality air purifiers effectively remove airborne particles. HEPA filters capture 99.97% of particles 0.3 microns and larger. UV and ionization technologies can also neutralize pathogens. The key is choosing the right technology for your concerns.",
      },
      {
        question: "What's the best air purification for allergies?",
        answer:
          "For allergies, we recommend HEPA filtration systems that capture pollen, dust mites, pet dander, and mold spores. Whole-home systems integrated with your HVAC provide comprehensive coverage rather than room-by-room purifiers.",
      },
      {
        question: "How much does a whole-home humidifier cost?",
        answer:
          "Whole-home bypass humidifiers typically cost $400-700 installed. Steam humidifiers that work independently of your furnace cost more but provide precise humidity control. We'll recommend the best option for your home.",
      },
      {
        question: "Can improved air quality reduce energy bills?",
        answer:
          "Proper humidity makes air feel warmer in winter and cooler in summer, allowing comfortable thermostat settings that use less energy. Clean filters also help your HVAC system operate more efficiently.",
      },
    ],
    relatedServices: [
      "duct-cleaning",
      "furnace-maintenance",
      "ac-maintenance",
      "maintenance-plans",
    ],
  },

  "duct-cleaning": {
    slug: "duct-cleaning",
    title: "Duct Cleaning",
    category: "other",
    metaTitle: "Air Duct Cleaning | North Dundas | Alpine Air",
    metaDescription:
      "Professional air duct cleaning in Winchester, Morrisburg, and surrounding areas. Remove dust, allergens, and debris. Improve air quality and HVAC efficiency.",
    h1: "Professional Air Duct Cleaning Services",
    intro:
      "Over time, your home's ductwork accumulates dust, debris, pet hair, and other contaminants that circulate through your living spaces every time your HVAC system runs. Alpine Air Heating and Cooling provides thorough duct cleaning services throughout North Dundas and South Dundas. Our professional cleaning removes accumulated buildup from your entire duct system, improving indoor air quality and helping your heating and cooling equipment operate more efficiently. We serve Winchester, Morrisburg, Chesterville, Iroquois, and surrounding communities with comprehensive duct cleaning that makes a noticeable difference.",
    benefits: [
      {
        title: "Improved Indoor Air Quality",
        description:
          "Clean ducts mean cleaner air. Removing accumulated dust, allergens, and debris reduces the particles circulating through your home every time your HVAC system runs.",
      },
      {
        title: "Better HVAC Efficiency",
        description:
          "Buildup in ducts restricts airflow, making your system work harder. Clean ducts allow proper airflow for more efficient heating and cooling.",
      },
      {
        title: "Reduced Allergens",
        description:
          "Dust mites, pollen, pet dander, and mold spores accumulate in ductwork. Professional cleaning removes these allergens, providing relief for allergy sufferers.",
      },
      {
        title: "Eliminate Odors",
        description:
          "Musty smells or odors when your HVAC runs often originate from duct buildup. Thorough cleaning eliminates odor sources for fresher indoor air.",
      },
    ],
    process: [
      {
        step: 1,
        title: "System Inspection",
        description:
          "We inspect your ductwork to assess contamination levels and identify any issues requiring attention.",
      },
      {
        step: 2,
        title: "Equipment Setup",
        description:
          "We connect professional vacuum equipment to your duct system, creating negative pressure to capture all loosened debris.",
      },
      {
        step: 3,
        title: "Duct Agitation",
        description:
          "We use specialized tools to dislodge buildup from duct walls, including rotary brushes and compressed air tools.",
      },
      {
        step: 4,
        title: "Complete Vacuuming",
        description:
          "All loosened debris is captured by our high-powered vacuum system, leaving ducts clean and clear.",
      },
      {
        step: 5,
        title: "Final Inspection",
        description:
          "We inspect the cleaned ductwork to verify thorough cleaning and show you the results.",
      },
    ],
    commonIssues: [
      {
        issue: "Visible Dust from Vents",
        description:
          "If you see dust blowing from vents or heavy buildup around registers, your ducts likely need cleaning.",
      },
      {
        issue: "Recent Renovation or Construction",
        description:
          "Construction generates significant dust that settles in ductwork. Post-construction cleaning removes this debris.",
      },
      {
        issue: "Moving into a New Home",
        description:
          "You don't know what's in the ducts of a home you just purchased. Cleaning gives you a fresh start.",
      },
      {
        issue: "Pet Hair Accumulation",
        description:
          "Pet owners often find significant hair and dander buildup in ducts. Regular cleaning helps manage pet-related air quality issues.",
      },
    ],
    faqs: [
      {
        question: "How often should ducts be cleaned?",
        answer:
          "For most homes, duct cleaning every 3-5 years is sufficient. Homes with pets, smokers, or family members with allergies may benefit from more frequent cleaning. New construction or renovation also warrants cleaning.",
      },
      {
        question: "How much does duct cleaning cost?",
        answer:
          "Pricing depends on your home's size and duct complexity. We provide quotes based on the number of vents and duct accessibility. Be wary of extremely low prices, which often indicate incomplete cleaning.",
      },
      {
        question: "How long does duct cleaning take?",
        answer:
          "Most residential duct cleaning takes 2-4 hours depending on home size and duct system complexity. We work efficiently while ensuring thorough cleaning.",
      },
      {
        question: "Will duct cleaning make a mess in my home?",
        answer:
          "No, our process contains all debris within the vacuum system. We protect your home and clean up completely. You'll notice cleaner air, not a mess.",
      },
      {
        question: "Can duct cleaning help with allergies?",
        answer:
          "Yes, removing accumulated dust, pollen, pet dander, and mold spores from your ducts reduces allergens circulating in your home. Many allergy sufferers notice improvement after professional duct cleaning.",
      },
    ],
    relatedServices: [
      "indoor-air-quality",
      "furnace-maintenance",
      "ac-maintenance",
      "maintenance-plans",
    ],
  },

  "thermostat-installation": {
    slug: "thermostat-installation",
    title: "Thermostat Installation",
    category: "other",
    metaTitle: "Smart Thermostat Installation | Winchester | Alpine Air",
    metaDescription:
      "Smart thermostat installation in North Dundas and South Dundas. Nest, Ecobee, Honeywell. Save energy, gain control. Professional installation ensures compatibility.",
    h1: "Smart Thermostat Installation Services",
    intro:
      "Upgrading to a smart thermostat is one of the simplest ways to improve comfort and reduce energy costs. Alpine Air Heating and Cooling provides professional thermostat installation throughout Winchester, Morrisburg, and surrounding areas. Smart thermostats learn your schedule, adjust automatically when you're away, and let you control your home's temperature from your phone. Our technicians ensure proper installation and compatibility with your HVAC system, programming your new thermostat for optimal performance. We install Nest, Ecobee, Honeywell, and other leading smart thermostat brands.",
    benefits: [
      {
        title: "Energy Savings",
        description:
          "Smart thermostats can reduce heating and cooling costs by 10-15% or more by automatically adjusting when you're asleep or away. Many users save $100-200 annually.",
      },
      {
        title: "Remote Control",
        description:
          "Adjust your home's temperature from anywhere using your smartphone. Coming home early? Start heating or cooling before you arrive.",
      },
      {
        title: "Learning Capability",
        description:
          "Smart thermostats learn your preferences and schedule, automatically creating an efficient program without manual programming.",
      },
      {
        title: "Energy Usage Insights",
        description:
          "Track your heating and cooling usage over time. Smart thermostats show when and why your system runs, helping identify savings opportunities.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Compatibility Check",
        description:
          "We verify your HVAC system is compatible with your chosen smart thermostat, checking wiring and system requirements.",
      },
      {
        step: 2,
        title: "Old Thermostat Removal",
        description:
          "We carefully remove your existing thermostat, noting wire connections for proper installation.",
      },
      {
        step: 3,
        title: "New Thermostat Installation",
        description:
          "We mount and wire the new thermostat, ensuring secure connections and proper functionality.",
      },
      {
        step: 4,
        title: "WiFi and App Setup",
        description:
          "We connect your thermostat to WiFi and help you set up the companion app on your phone.",
      },
      {
        step: 5,
        title: "Programming and Training",
        description:
          "We program initial settings and demonstrate features so you can get the most from your new thermostat.",
      },
    ],
    commonIssues: [
      {
        issue: "Old Mercury Thermostat",
        description:
          "Older mercury thermostats lack programming capability and contain hazardous materials. Upgrading improves efficiency and eliminates mercury from your home.",
      },
      {
        issue: "Manual Thermostat",
        description:
          "If you're constantly adjusting a manual thermostat, a smart model maintains comfort automatically while saving energy.",
      },
      {
        issue: "Basic Programmable Not Used",
        description:
          "Many programmable thermostats go unused because they're complicated. Smart thermostats are intuitive and learn automatically.",
      },
      {
        issue: "Want Remote Access",
        description:
          "Smart thermostats let you adjust temperature from anywhere, perfect for variable schedules or vacation monitoring.",
      },
    ],
    faqs: [
      {
        question: "Which smart thermostat is best?",
        answer:
          "Nest, Ecobee, and Honeywell are all excellent choices. Nest is known for learning ability, Ecobee includes room sensors, and Honeywell offers familiar operation. We'll help you choose based on your priorities and HVAC system.",
      },
      {
        question: "Will a smart thermostat work with my HVAC system?",
        answer:
          "Most smart thermostats work with conventional heating and cooling systems. Some require a common wire (C-wire) that older systems may not have. We check compatibility and can add a C-wire if needed.",
      },
      {
        question: "How much can I save with a smart thermostat?",
        answer:
          "Energy Star estimates smart thermostats save 8% on heating and cooling costs on average, typically $50-150 annually. Actual savings depend on your current thermostat, usage patterns, and how you use smart features.",
      },
      {
        question: "Can I install a smart thermostat myself?",
        answer:
          "While some homeowners successfully DIY, professional installation ensures proper wiring, compatibility, and optimal setup. Incorrect installation can damage your HVAC system or create safety hazards.",
      },
      {
        question: "Do smart thermostats work during power outages?",
        answer:
          "Smart thermostats need power and WiFi to function. During outages, they typically maintain basic functionality but lose smart features. Your HVAC system won't run without power regardless of thermostat type.",
      },
    ],
    relatedServices: [
      "furnace-installation",
      "ac-installation",
      "heat-pumps",
      "maintenance-plans",
    ],
  },

  "maintenance-plans": {
    slug: "maintenance-plans",
    title: "Maintenance Plans",
    category: "other",
    metaTitle: "HVAC Maintenance Plans | North Dundas | Alpine Air",
    metaDescription:
      "Annual HVAC maintenance plans for worry-free heating and cooling. Priority service, repair discounts, scheduled tune-ups. Serving Winchester, Morrisburg, and area.",
    h1: "HVAC Maintenance Plans",
    intro:
      "An Alpine Air maintenance plan is the easiest way to keep your heating and cooling systems running reliably year after year. Our plans include scheduled seasonal tune-ups, priority service when you need repairs, and exclusive member discounts. Instead of remembering to schedule maintenance and worrying about unexpected breakdowns, you'll have peace of mind knowing your HVAC systems receive professional care on schedule. We serve homeowners throughout Winchester, Morrisburg, Chesterville, Iroquois, and all of North Dundas and South Dundas with maintenance plans designed for your needs.",
    benefits: [
      {
        title: "Scheduled Convenience",
        description:
          "We contact you when it's time for seasonal maintenance. No need to remember or call—we keep your systems maintained on the proper schedule.",
      },
      {
        title: "Priority Service",
        description:
          "Plan members receive priority scheduling for repairs. When your system needs attention, you move to the front of the line.",
      },
      {
        title: "Repair Discounts",
        description:
          "Save on repairs with member-exclusive discounts. If something needs fixing during a maintenance visit or throughout the year, you pay less.",
      },
      {
        title: "Extended Equipment Life",
        description:
          "Systems that receive regular maintenance last longer. Your plan investment protects the much larger investment in your HVAC equipment.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Plan Selection",
        description:
          "We discuss your equipment and needs, recommending a plan that covers your specific heating and cooling systems.",
      },
      {
        step: 2,
        title: "System Registration",
        description:
          "We document your equipment details and establish your maintenance schedule based on seasonal timing.",
      },
      {
        step: 3,
        title: "Scheduling Contact",
        description:
          "Before each seasonal maintenance window, we contact you to schedule a convenient appointment time.",
      },
      {
        step: 4,
        title: "Comprehensive Maintenance",
        description:
          "Our technicians perform thorough seasonal maintenance according to manufacturer specifications.",
      },
      {
        step: 5,
        title: "Service Report",
        description:
          "After each visit, you receive a detailed report of work performed and any recommendations for your system.",
      },
    ],
    commonIssues: [
      {
        issue: "Forgetting Annual Maintenance",
        description:
          "Life gets busy and maintenance gets postponed. A plan ensures your systems receive care on schedule without you having to remember.",
      },
      {
        issue: "Unexpected Repair Costs",
        description:
          "Regular maintenance catches small problems before they become expensive repairs. Plan members also save on any repairs needed.",
      },
      {
        issue: "Warranty Requirements",
        description:
          "Many manufacturers require documented annual maintenance for warranty coverage. Your plan includes the maintenance your warranty needs.",
      },
      {
        issue: "Multiple Systems to Track",
        description:
          "Homes with furnace, AC, and other equipment have multiple maintenance needs. One plan covers everything.",
      },
    ],
    faqs: [
      {
        question: "What do maintenance plans include?",
        answer:
          "Our plans include seasonal tune-ups for your covered equipment, priority scheduling for service calls, discounts on repairs, and extended coverage options. Specific inclusions depend on the plan level you choose.",
      },
      {
        question: "How much do maintenance plans cost?",
        answer:
          "Plan pricing depends on the equipment covered and plan features. Basic plans covering a furnace and AC start at competitive annual rates. Contact us for specific pricing for your situation.",
      },
      {
        question: "Can I cancel my maintenance plan?",
        answer:
          "Plans can be cancelled with appropriate notice. We want you to be satisfied with your plan, and we'll work with you if your needs change.",
      },
      {
        question: "Do plans cover repairs?",
        answer:
          "Standard plans include maintenance visits and discounts on repairs, not unlimited repair coverage. We offer extended plans with more comprehensive coverage for those wanting maximum protection.",
      },
      {
        question: "When should I schedule maintenance?",
        answer:
          "We recommend fall heating tune-ups and spring cooling tune-ups. Your plan includes scheduling assistance—we'll contact you at the right time and find a convenient appointment.",
      },
    ],
    relatedServices: [
      "furnace-maintenance",
      "ac-maintenance",
      "furnace-repair",
      "ac-repair",
    ],
  },
};

export const serviceCategories = {
  heating: {
    name: "Heating Services",
    description: "Keep your home warm with our professional heating services",
    services: [
      "furnace-installation",
      "furnace-repair",
      "furnace-maintenance",
      "heat-pumps",
      "boiler-services",
    ],
  },
  cooling: {
    name: "Cooling Services",
    description: "Stay cool with our expert air conditioning services",
    services: [
      "ac-installation",
      "ac-repair",
      "ac-maintenance",
      "ductless-mini-splits",
    ],
  },
  other: {
    name: "Other Services",
    description: "Additional HVAC services for complete home comfort",
    services: [
      "indoor-air-quality",
      "duct-cleaning",
      "thermostat-installation",
      "maintenance-plans",
    ],
  },
};

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return services[slug];
}

export function getAllServices(): ServiceData[] {
  return Object.values(services);
}

export function getServicesByCategory(
  category: "heating" | "cooling" | "other"
): ServiceData[] {
  return serviceCategories[category].services
    .map((slug) => services[slug])
    .filter(Boolean);
}
