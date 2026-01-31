export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  category: "diesel" | "repair" | "specialty";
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
  "diesel-repair-diagnostics": {
    slug: "diesel-repair-diagnostics",
    title: "Diesel Repair & Diagnostics",
    category: "diesel",
    metaTitle: "Diesel Repair & Diagnostics in Chesterville, ON | Ford Powerstroke Specialist",
    metaDescription:
      "Expert diesel repair and diagnostics in Chesterville, Ontario. Ford Powerstroke specialists serving SD&G. Injector testing, turbo diagnostics, DPF service, and complete diesel engine repair.",
    h1: "Diesel Repair & Diagnostics Services",
    intro:
      "Evan's Performance is the SD&G region's go-to diesel repair specialist. Built on a foundation of Ford Powerstroke expertise, our brand new Chesterville facility is equipped with advanced diesel diagnostic tools and the experience to back them up. Whether you're running a 6.0L, 6.4L, 6.7L, or 7.3L Powerstroke — or any other diesel platform — we diagnose and repair diesel engines with precision. From injector failures and turbo issues to EGR problems and DPF regeneration faults, we've seen it all and fixed it all.",
    benefits: [
      {
        title: "Powerstroke Heritage & Expertise",
        description:
          "Evan Giannakos built his reputation on Ford Powerstroke diesel work. That deep, specialized knowledge means faster diagnoses, better repairs, and fewer comebacks. We understand the quirks of every Powerstroke generation — from the bulletproof 7.3L to the complex 6.0L and 6.4L platforms.",
      },
      {
        title: "Advanced Diesel Diagnostic Equipment",
        description:
          "Our new facility houses professional-grade diesel diagnostic scanners, including Ford IDS capability, injector buzz testing, compression testing, and fuel pressure analysis. We don't guess — we test, verify, and then repair.",
      },
      {
        title: "All Diesel Makes Welcome",
        description:
          "While Powerstroke is our specialty, we service all diesel platforms including Cummins, Duramax, Ram EcoDiesel, Sprinter/Mercedes diesel, and Volkswagen TDI. If it runs on diesel, we can fix it.",
      },
      {
        title: "Honest Diagnosis, No Unnecessary Work",
        description:
          "Diesel repairs can be expensive. We take the time to properly diagnose the root cause before recommending any work. You'll get a clear explanation of what's wrong, what it takes to fix it, and what your options are — no pressure, no upselling.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Initial Assessment & Scan",
        description:
          "We start with a thorough visual inspection and connect our diesel-specific diagnostic scanner to read fault codes, live data, and system parameters. This gives us a roadmap of what's happening inside your engine.",
      },
      {
        step: 2,
        title: "In-Depth Testing",
        description:
          "Based on initial findings, we perform targeted tests — injector contribution testing, compression tests, fuel pressure analysis, turbo boost verification, or exhaust backpressure checks as needed.",
      },
      {
        step: 3,
        title: "Diagnosis & Quote",
        description:
          "We present our findings with a clear explanation of the problem, recommended repairs, and an upfront quote. We'll discuss all options including repair vs. replacement where applicable.",
      },
      {
        step: 4,
        title: "Expert Repair",
        description:
          "Our technicians perform the repair using quality parts. For Powerstroke-specific work, we use OEM and proven aftermarket components that we trust from years of experience.",
      },
      {
        step: 5,
        title: "Verification & Road Test",
        description:
          "Every diesel repair is verified with a post-repair scan, system check, and road test to ensure the problem is fully resolved and the engine is running at its best.",
      },
    ],
    commonIssues: [
      {
        issue: "Injector Failure (6.0L / 6.4L Powerstroke)",
        description:
          "Failed injectors are among the most common Powerstroke issues. Symptoms include rough idle, white smoke, hard starting, and fuel dilution in the oil. We test each injector individually to identify the culprits.",
      },
      {
        issue: "Turbocharger Problems",
        description:
          "Turbo failures manifest as loss of power, excessive black smoke, or unusual whining sounds. We diagnose turbo issues including VGT actuator problems common on 6.0L and 6.7L Powerstrokes.",
      },
      {
        issue: "EGR & Cooler Failures",
        description:
          "The EGR system on diesel trucks is a frequent source of problems. Stuck EGR valves, cracked coolers, and carbon buildup can cause overheating, loss of coolant, and poor performance.",
      },
      {
        issue: "DPF Regeneration Issues",
        description:
          "Diesel Particulate Filter problems are common on newer trucks, especially those used for short-trip driving. We diagnose and service DPF systems, forced regeneration, and sensor failures.",
      },
      {
        issue: "Glow Plug & Starting Problems",
        description:
          "Hard starting in cold weather is a frequent diesel complaint in Eastern Ontario. We test and replace glow plugs, glow plug control modules, and diagnose fuel system air leaks.",
      },
      {
        issue: "High Pressure Oil Pump (HPOP) Issues",
        description:
          "The 6.0L and 7.3L Powerstrokes use high-pressure oil to fire the injectors. HPOP failures cause hard starting, loss of power, and stalling. We diagnose and replace these systems regularly.",
      },
    ],
    faqs: [
      {
        question: "Do you only work on Ford Powerstroke diesels?",
        answer:
          "No — while Powerstroke is our specialty and heritage, we work on all diesel platforms including Cummins, Duramax, EcoDiesel, Sprinter, and VW TDI. Our diesel diagnostic equipment covers all major makes.",
      },
      {
        question: "How much does diesel repair typically cost?",
        answer:
          "Diesel repair costs vary widely depending on the issue. A diagnostic service starts at a reasonable flat rate. Simple repairs like glow plugs might be a few hundred dollars, while injector replacements or turbo work can be more significant. We always provide a detailed quote before starting any work.",
      },
      {
        question: "Can you work on my diesel truck's emission systems?",
        answer:
          "Yes, we service all factory emission components including DPF, SCR/DEF systems, EGR valves, and catalytic converters. We repair and maintain these systems to keep your truck running legally and properly.",
      },
      {
        question: "Do you handle warranty work on diesel trucks?",
        answer:
          "We are not a dealer warranty shop, but we do handle aftermarket warranty claims where applicable. Many customers come to us after their factory warranty expires because our rates are lower than dealer prices with equal or better quality of work.",
      },
      {
        question: "How long does a diesel diagnostic typically take?",
        answer:
          "A thorough diesel diagnostic usually takes 1-2 hours depending on the complexity. Some intermittent issues may require extended monitoring. We'll give you a timeframe when you book and keep you updated throughout the process.",
      },
    ],
    relatedServices: ["powerstroke-performance", "exhaust-systems", "engine-diagnostics-repair", "transmission-service"],
  },

  "powerstroke-performance": {
    slug: "powerstroke-performance",
    title: "Powerstroke Performance",
    category: "diesel",
    metaTitle: "Powerstroke Performance Upgrades in Ontario | Evan's Performance",
    metaDescription:
      "Ford Powerstroke performance tuning and upgrades in Chesterville, Ontario. Custom tuning, exhaust upgrades, intake systems, turbo upgrades, and more. SD&G's diesel performance specialists.",
    h1: "Ford Powerstroke Performance Upgrades",
    intro:
      "Take your Powerstroke to the next level. Evan's Performance has been building and tuning Ford diesel trucks for years, and our new purpose-built facility gives us the space and equipment to do it right. Whether you want more towing power, better fuel economy, improved throttle response, or a full-blown competition build, we have the knowledge and experience to make it happen. From bolt-on upgrades to custom builds, every modification is done with quality and reliability in mind.",
    benefits: [
      {
        title: "Real-World Powerstroke Experience",
        description:
          "We don't just install parts — we understand how Powerstroke engines respond to modifications. Evan's years of hands-on Powerstroke experience means your upgrades are tuned and configured for maximum benefit without compromising reliability.",
      },
      {
        title: "Quality Parts & Proven Combinations",
        description:
          "We source from trusted performance brands and have tested combinations that we know work. No guesswork, no cheap eBay parts — just proven upgrades that deliver real results and stand up to the demands of daily driving and heavy towing.",
      },
      {
        title: "Custom Tuning Capability",
        description:
          "Performance is only as good as the tune behind it. We offer custom tuning solutions tailored to your specific truck, mods, and usage. Whether you tow heavy, daily drive, or want maximum performance, we dial in the tune to match.",
      },
      {
        title: "Complete Build Capability",
        description:
          "From single bolt-on upgrades to complete engine builds, our new facility can handle projects of any scale. We have the lifts, tools, and workspace to tackle multi-week performance builds from start to finish.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Consultation & Goals",
        description:
          "We discuss your goals, budget, and how you use your truck. Towing capacity? Daily driver comfort? Competition power? Your goals shape the build plan.",
      },
      {
        step: 2,
        title: "Baseline Assessment",
        description:
          "Before any modifications, we assess your truck's current condition. There's no point adding performance parts to a truck that needs basic maintenance or has underlying issues.",
      },
      {
        step: 3,
        title: "Parts Selection & Ordering",
        description:
          "Based on your goals and budget, we recommend specific parts and combinations. We order from trusted suppliers and can often get competitive pricing on performance parts.",
      },
      {
        step: 4,
        title: "Professional Installation",
        description:
          "Every part is installed to our standards — properly torqued, sealed, routed, and secured. Sloppy installations cause problems, and that's not how we operate.",
      },
      {
        step: 5,
        title: "Tuning & Calibration",
        description:
          "With new parts installed, the tune is adjusted to take full advantage of the upgrades. We verify everything with data logging to confirm the mods are performing as expected.",
      },
    ],
    commonIssues: [
      {
        issue: "6.0L Powerstroke Reliability Upgrades",
        description:
          "The 6.0L is notorious for head gasket and EGR issues. We offer the popular 'bulletproof' upgrade packages including head studs, EGR solutions, and oil cooler upgrades that transform the 6.0L into a reliable platform.",
      },
      {
        issue: "Exhaust & Intake Upgrades",
        description:
          "Improved airflow is the foundation of diesel performance. Cold air intakes, turbo-back exhaust systems, and intercooler upgrades let your Powerstroke breathe better and make more power efficiently.",
      },
      {
        issue: "Turbo Upgrades",
        description:
          "For serious power gains, upgraded or compound turbo setups deliver significant horsepower and torque increases. We install and tune turbo upgrades for all Powerstroke generations.",
      },
      {
        issue: "Fuel System Upgrades",
        description:
          "Higher-flow injectors, improved fuel pumps, and regulated return fuel systems are essential for big power numbers. We spec and install fuel system upgrades that match your power goals.",
      },
      {
        issue: "Suspension & Drivetrain for Performance",
        description:
          "More power means more stress on the drivetrain. We recommend and install supporting mods like upgraded transmissions, torque converters, and suspension components to handle increased power safely.",
      },
      {
        issue: "Towing Performance Optimization",
        description:
          "Many customers want more towing confidence rather than outright horsepower. We offer towing-focused packages that improve pulling power, transmission behavior, and engine temperatures under load.",
      },
    ],
    faqs: [
      {
        question: "Will performance modifications void my warranty?",
        answer:
          "Modifications can affect your factory warranty. However, many of our customers are working with trucks that are past warranty. We can discuss the warranty implications of any modification before proceeding.",
      },
      {
        question: "Can you make my 6.0L Powerstroke reliable?",
        answer:
          "Absolutely. The 6.0L has known weak points, but with the right upgrades — head studs, EGR solution, oil cooler upgrade, and proper tuning — it becomes a very solid and powerful platform. We've bulletproofed many 6.0L trucks.",
      },
      {
        question: "How much horsepower can you add to my Powerstroke?",
        answer:
          "That depends on your platform and budget. Bolt-on upgrades with a tune can add 50-150+ HP to most Powerstrokes. Full builds with turbo and fuel system upgrades can push numbers much higher. We'll discuss realistic expectations based on your goals.",
      },
      {
        question: "Do you work on competition/sled pull trucks?",
        answer:
          "Yes, we have experience building trucks for competition use. If you're looking for a purpose-built sled pull or drag truck, we can discuss a build plan tailored to your competition class and goals.",
      },
      {
        question: "Can you improve my Powerstroke's fuel economy?",
        answer:
          "Yes. Properly tuned intake, exhaust, and calibration improvements often improve fuel economy, especially for highway driving and towing. Many customers see 1-3 MPG improvements with basic bolt-ons and a quality tune.",
      },
    ],
    relatedServices: ["diesel-repair-diagnostics", "exhaust-systems", "transmission-service", "suspension-steering"],
  },

  "general-auto-repair": {
    slug: "general-auto-repair",
    title: "General Auto Repair",
    category: "repair",
    metaTitle: "General Auto Repair in Chesterville, Ontario | Evan's Performance",
    metaDescription:
      "Full-service auto repair in Chesterville, ON. From routine maintenance to complex repairs on all makes and models. Brand new facility, experienced technicians. Serving SD&G.",
    h1: "General Auto Repair Services",
    intro:
      "While Evan's Performance built its name on diesel work, we've grown into a full-service auto repair shop capable of handling anything that rolls through our doors. Our brand new, purpose-built facility in Chesterville is equipped to service all makes and models — cars, trucks, SUVs, and vans. Whether you need a simple oil change, a check engine light diagnosed, or a major repair, our experienced technicians deliver honest, quality work at fair prices. We're building a shop where the community can trust that the work is done right the first time.",
    benefits: [
      {
        title: "Brand New, Purpose-Built Facility",
        description:
          "Our Chesterville shop was designed from the ground up for professional auto repair. Modern lifts, proper lighting, clean workspace, and professional-grade tools mean your vehicle gets the best possible care in a facility built for the job.",
      },
      {
        title: "All Makes and Models",
        description:
          "From domestic trucks to import sedans, we service them all. Our diagnostic equipment covers Ford, GM, Chrysler/Ram, Toyota, Honda, Hyundai, Kia, Volkswagen, and more. You don't need to drive to Ottawa for quality auto repair.",
      },
      {
        title: "Honest, Straightforward Service",
        description:
          "We tell you what your vehicle needs, what it doesn't need, and let you make the decision. No scare tactics, no unnecessary upselling. Just honest assessments and quality repairs from people who take pride in their work.",
      },
      {
        title: "Local, Convenient, & Accessible",
        description:
          "Located right in Chesterville with easy access for the entire SD&G region. No fighting Ottawa traffic or dealing with impersonal dealer service departments. We're your local shop where you're a name, not a number.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Drop-Off or Appointment",
        description:
          "Call ahead or bring your vehicle in during business hours. We'll take down your concerns, symptoms, and any relevant history to give our technicians a head start on diagnosis.",
      },
      {
        step: 2,
        title: "Inspection & Diagnosis",
        description:
          "We perform a thorough inspection related to your concern, plus a general safety check. If diagnostic work is needed, we'll identify the root cause before recommending any repairs.",
      },
      {
        step: 3,
        title: "Quote & Approval",
        description:
          "You'll receive a clear explanation of what we found and a detailed quote for the recommended repairs. We don't proceed without your approval, and we're always happy to answer questions.",
      },
      {
        step: 4,
        title: "Professional Repair",
        description:
          "Our technicians complete the work to our standards using quality parts. We keep you informed if anything unexpected comes up during the repair process.",
      },
      {
        step: 5,
        title: "Quality Check & Pick-Up",
        description:
          "Every repair gets a final quality check before we call you. We'll walk you through what was done and point out anything to keep an eye on for the future.",
      },
    ],
    commonIssues: [
      {
        issue: "Check Engine Light Diagnosis",
        description:
          "That dashboard warning light can mean many things, from a loose gas cap to a serious engine problem. We use professional-grade scanners to read codes and pinpoint the actual issue — not just clear the light and hope for the best.",
      },
      {
        issue: "Fluid Leaks",
        description:
          "Oil, coolant, transmission fluid, power steering, or brake fluid leaks should be addressed promptly. We identify the source, assess the severity, and repair it properly to prevent bigger problems down the road.",
      },
      {
        issue: "Unusual Noises or Vibrations",
        description:
          "Grinding, squealing, knocking, or vibrations are your vehicle telling you something needs attention. We diagnose the source and fix it before it becomes a more expensive repair.",
      },
      {
        issue: "Starting & Battery Problems",
        description:
          "Eastern Ontario winters are hard on batteries and starting systems. We test batteries, starters, and alternators, and replace them with quality components rated for our climate.",
      },
      {
        issue: "Seasonal Maintenance",
        description:
          "Regular maintenance prevents breakdowns. We offer spring and fall vehicle check-ups covering fluids, brakes, tires, belts, hoses, and all the items that need attention with seasonal changes.",
      },
      {
        issue: "Older Vehicle Maintenance",
        description:
          "Many SD&G residents drive older vehicles, and we're happy to keep them running. From rust repairs to aging component replacement, we help you get the most life out of your vehicle.",
      },
    ],
    faqs: [
      {
        question: "Do you work on all vehicle makes and models?",
        answer:
          "Yes, we service all domestic and import vehicles — cars, trucks, SUVs, and vans. Our diagnostic equipment covers all major manufacturers. If you drive it, we can fix it.",
      },
      {
        question: "Do I need an appointment?",
        answer:
          "Appointments are recommended for scheduled services and larger repairs, but we accommodate walk-ins when possible. For diagnostic work or specific jobs, calling ahead ensures we can give your vehicle the attention it needs.",
      },
      {
        question: "Are your prices competitive with dealerships?",
        answer:
          "Our shop rates are significantly lower than dealership rates, and our work quality meets or exceeds dealer standards. You'll save money without sacrificing quality — that's the advantage of a good independent shop.",
      },
      {
        question: "Can you service my vehicle while it's still under warranty?",
        answer:
          "Yes. Canadian law protects your right to have routine maintenance performed by any qualified shop without voiding your warranty. We use quality parts and document all work for your records.",
      },
      {
        question: "Do you provide loaner vehicles or rides?",
        answer:
          "We don't currently offer loaner vehicles, but we can help coordinate a ride within the Chesterville area for local customers when possible. For larger jobs, we'll give you an estimated timeline so you can plan accordingly.",
      },
    ],
    relatedServices: ["oil-change-maintenance", "brake-service-repair", "engine-diagnostics-repair", "electrical-wiring"],
  },

  "brake-service-repair": {
    slug: "brake-service-repair",
    title: "Brake Service & Repair",
    category: "repair",
    metaTitle: "Brake Service & Repair in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Professional brake repair in Chesterville, Ontario. Pads, rotors, calipers, lines & complete brake system service for all vehicles. Serving SD&G. Safety first.",
    h1: "Brake Service & Repair",
    intro:
      "Your brakes are the most critical safety system on your vehicle. At Evan's Performance, we take brake work seriously. Our Chesterville shop provides complete brake service for all makes and models — from pad and rotor replacements to complete brake system overhauls. Whether your brakes are squealing, grinding, pulsating, or just due for routine service, we diagnose the issue accurately and use quality components that deliver reliable stopping power. For diesel truck owners, we understand the added demands that heavy towing puts on brake systems and spec our parts accordingly.",
    benefits: [
      {
        title: "Complete Brake System Service",
        description:
          "We don't just slap on pads. We inspect the entire brake system — rotors, calipers, brake lines, hoses, hardware, and brake fluid condition. This comprehensive approach ensures safe, reliable braking and prevents premature wear on new parts.",
      },
      {
        title: "Quality Parts for SD&G Conditions",
        description:
          "Eastern Ontario roads, winter salt, and gravel take a toll on brake components. We use quality brake parts rated for harsh conditions — ceramic or semi-metallic pads, proper-spec rotors, and stainless hardware that resists corrosion.",
      },
      {
        title: "Heavy-Duty & Truck Brake Expertise",
        description:
          "With our diesel truck background, we understand heavy-duty braking needs. If you tow trailers, haul heavy loads, or drive a 3/4 or 1-ton truck, we spec brake components that handle the extra weight and heat.",
      },
      {
        title: "Transparent Brake Inspections",
        description:
          "We show you exactly what we find. Brake pad measurements, rotor thickness, and photos of worn components so you can see why repairs are needed. No guesswork, no unnecessary replacements.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Brake Inspection",
        description:
          "We remove the wheels and visually inspect all brake components — pads, rotors, calipers, hoses, lines, and hardware. We measure pad thickness and rotor condition with precision tools.",
      },
      {
        step: 2,
        title: "Findings & Recommendations",
        description:
          "We present our findings clearly, showing you what needs immediate attention and what's still serviceable. You'll understand exactly what's being replaced and why.",
      },
      {
        step: 3,
        title: "Quality Parts & Repair",
        description:
          "Using quality pads, rotors, and hardware, we complete the brake service properly — cleaning caliper slides, applying proper lubricants, and bedding in new pads.",
      },
      {
        step: 4,
        title: "Test & Verify",
        description:
          "Every brake job includes a test drive to verify proper operation, pedal feel, and absence of noise or vibration. We don't hand your vehicle back until we're confident the brakes are right.",
      },
    ],
    commonIssues: [
      {
        issue: "Squealing or Grinding Brakes",
        description:
          "Squealing often indicates worn pads reaching their wear indicators. Grinding means metal-on-metal contact — the pads are gone and rotors are being damaged. Don't ignore these sounds.",
      },
      {
        issue: "Brake Pedal Pulsation",
        description:
          "A pulsating brake pedal usually means warped rotors. This is common after hard braking or when brake components overheat. Rotor resurfacing or replacement restores smooth stopping.",
      },
      {
        issue: "Soft or Spongy Brake Pedal",
        description:
          "A soft pedal often indicates air in the brake lines or a brake fluid leak. This is a safety concern that should be addressed immediately — the system needs to be inspected and bled properly.",
      },
      {
        issue: "Vehicle Pulling When Braking",
        description:
          "If your vehicle pulls to one side under braking, a stuck caliper, collapsed brake hose, or uneven pad wear is likely the cause. This affects both stopping power and vehicle control.",
      },
      {
        issue: "Rust & Corrosion Damage",
        description:
          "Road salt and moisture cause brake components to seize, corrode, and fail prematurely. Caliper slides, brake hardware, and rotors are particularly vulnerable in Eastern Ontario's climate.",
      },
      {
        issue: "Brake Fluid Deterioration",
        description:
          "Brake fluid absorbs moisture over time, lowering its boiling point and reducing braking effectiveness. Regular brake fluid flushes maintain pedal feel and protect internal components from corrosion.",
      },
    ],
    faqs: [
      {
        question: "How do I know if my brakes need service?",
        answer:
          "Warning signs include squealing or grinding noises, pulsating brake pedal, longer stopping distances, the vehicle pulling to one side, or a brake warning light on the dashboard. If you notice any of these, have your brakes inspected promptly.",
      },
      {
        question: "How often should brakes be replaced?",
        answer:
          "Brake life varies widely based on driving habits, vehicle weight, and conditions. Typically, brake pads last 40,000 to 80,000 km. Trucks that tow or carry heavy loads may need brakes more frequently. We recommend an annual brake inspection.",
      },
      {
        question: "Do you service brakes on diesel trucks?",
        answer:
          "Absolutely — it's one of our strengths. Heavy diesel trucks require properly spec'd brake components to handle the extra weight, especially when towing. We use heavy-duty parts designed for these applications.",
      },
      {
        question: "Can I just replace the brake pads without the rotors?",
        answer:
          "Sometimes, yes — if the rotors are within specification and in good condition. However, if rotors are worn, warped, or corroded beyond limits, replacing pads alone will result in poor braking and premature pad wear. We'll show you the measurements and let you decide.",
      },
    ],
    relatedServices: ["general-auto-repair", "suspension-steering", "oil-change-maintenance", "pre-purchase-inspections"],
  },

  "suspension-steering": {
    slug: "suspension-steering",
    title: "Suspension & Steering",
    category: "repair",
    metaTitle: "Suspension & Steering Repair in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Suspension and steering repair for cars and trucks in Chesterville, Ontario. Shocks, struts, ball joints, tie rods, wheel bearings, alignments & lift kits. Serving SD&G.",
    h1: "Suspension & Steering Service & Repair",
    intro:
      "SD&G roads aren't always kind to your vehicle's suspension. Potholes, frost heaves, gravel roads, and the general wear of Eastern Ontario driving take their toll on shocks, struts, ball joints, tie rods, and steering components. Evan's Performance provides complete suspension and steering diagnosis and repair for all vehicles. For truck owners, we also offer lift kit installation, leveling kits, and heavy-duty suspension upgrades. Our new facility has the lifts and equipment to handle everything from compact cars to full-size diesel trucks.",
    benefits: [
      {
        title: "Complete Suspension Diagnosis",
        description:
          "We don't just replace the obvious worn part. We inspect the entire suspension and steering system to identify all components that need attention. This prevents premature failure of new parts and ensures proper vehicle handling.",
      },
      {
        title: "Cars, Trucks & Heavy-Duty Vehicles",
        description:
          "From passenger cars to 1-ton diesel trucks, we work on all suspension types. Our experience with heavy trucks means we understand the demands of towing and hauling on suspension components.",
      },
      {
        title: "Lift Kits & Suspension Upgrades",
        description:
          "Want to lift your truck? We install quality lift kits, leveling kits, and performance suspension upgrades. Our Powerstroke background means we've done plenty of truck suspension work and know what works in the real world.",
      },
      {
        title: "Rural Road Expertise",
        description:
          "We know what SD&G roads do to vehicles. Gravel, potholes, and seasonal frost damage are familiar territory. We recommend components that hold up to real-world rural driving conditions.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Ride & Handling Evaluation",
        description:
          "We start by understanding your concerns — clunking, wandering, rough ride, or uneven tire wear — then inspect the vehicle on our lift to identify worn or damaged components.",
      },
      {
        step: 2,
        title: "Comprehensive Inspection",
        description:
          "We check all suspension and steering components: shocks/struts, ball joints, tie rod ends, control arm bushings, sway bar links, wheel bearings, and steering rack or box.",
      },
      {
        step: 3,
        title: "Report & Quote",
        description:
          "You receive a detailed report of our findings with recommended repairs prioritized by safety and urgency. We'll show you what's worn and explain the impact on your vehicle's handling.",
      },
      {
        step: 4,
        title: "Repair & Verify",
        description:
          "We replace worn components using quality parts, torque everything to specification, and road test the vehicle to confirm proper handling, alignment, and ride quality.",
      },
    ],
    commonIssues: [
      {
        issue: "Worn Ball Joints & Tie Rod Ends",
        description:
          "These critical steering components wear out from road impacts and age. Worn ball joints and tie rods cause wandering, uneven tire wear, and clunking noises — and can be a serious safety hazard if they fail.",
      },
      {
        issue: "Shock & Strut Failure",
        description:
          "Worn shocks and struts cause a bouncy ride, poor handling, increased stopping distances, and accelerated tire wear. They typically wear gradually, so many drivers don't notice until the problem is significant.",
      },
      {
        issue: "Wheel Bearing Noise",
        description:
          "A humming or grinding noise that changes with speed often indicates a failing wheel bearing. Left unaddressed, a failed wheel bearing can cause the wheel to seize or separate — a dangerous situation.",
      },
      {
        issue: "Sway Bar Link & Bushing Wear",
        description:
          "Worn sway bar links and bushings cause clunking over bumps and reduced body roll control. These are common wear items, especially on trucks and vehicles driven on rough roads.",
      },
      {
        issue: "Steering Play & Wander",
        description:
          "Excessive play in the steering wheel or a vehicle that wanders on the highway indicates worn steering components. Tie rod ends, idler arms, pitman arms, and steering gear wear are common causes.",
      },
      {
        issue: "Uneven Tire Wear",
        description:
          "Uneven or premature tire wear is often caused by worn suspension components or misalignment. Addressing the underlying cause before installing new tires saves money in the long run.",
      },
    ],
    faqs: [
      {
        question: "How do I know if my suspension needs work?",
        answer:
          "Common signs include: bouncy or rough ride, clunking or knocking over bumps, vehicle pulling or wandering, uneven tire wear, nose-diving when braking, or difficulty steering. Any of these warrant an inspection.",
      },
      {
        question: "Do you install lift kits on trucks?",
        answer:
          "Yes, we install lift kits, leveling kits, and suspension upgrades on trucks and SUVs. We work with quality brands and ensure proper installation for safe, reliable operation.",
      },
      {
        question: "Can rough roads really damage my suspension?",
        answer:
          "Absolutely. Potholes, frost heaves, and washboard gravel roads are the primary causes of suspension wear in our area. Rural driving conditions accelerate wear significantly compared to smooth highway driving.",
      },
      {
        question: "Do you do wheel alignments?",
        answer:
          "We perform alignments in conjunction with suspension work to ensure new parts are properly set up. If you need a standalone alignment, call us to discuss — we want to make sure the suspension is in good condition first, as worn parts make alignment pointless.",
      },
    ],
    relatedServices: ["brake-service-repair", "general-auto-repair", "welding-fabrication", "powerstroke-performance"],
  },

  "engine-diagnostics-repair": {
    slug: "engine-diagnostics-repair",
    title: "Engine Diagnostics & Repair",
    category: "repair",
    metaTitle: "Engine Diagnostics & Repair in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Professional engine diagnostics and repair in Chesterville, Ontario. Check engine light, misfires, overheating, oil leaks & more. Gas and diesel engines. Serving SD&G.",
    h1: "Engine Diagnostics & Repair Services",
    intro:
      "When your engine isn't running right, you need a shop that can diagnose the problem accurately — not just throw parts at it. Evan's Performance uses professional diagnostic equipment to pinpoint engine problems on both gasoline and diesel vehicles. From check engine lights and misfires to overheating and oil consumption, our experienced technicians track down the root cause and fix it properly. Our diesel diagnostic expertise gives us an edge that most general repair shops don't have, and we apply that same methodical approach to every engine that comes through our doors.",
    benefits: [
      {
        title: "Accurate Diagnosis Saves You Money",
        description:
          "Replacing parts based on guesses is expensive. Our diagnostic approach identifies the actual cause of the problem, so you only pay for the repair that's actually needed. We test, verify, and confirm before recommending any work.",
      },
      {
        title: "Gas & Diesel Engine Expertise",
        description:
          "Most shops specialize in one or the other. Our background in diesel work combined with general automotive experience means we're equally comfortable diagnosing a 6.7L Powerstroke and a 2.5L Hyundai — the diagnostic principles are the same.",
      },
      {
        title: "Professional-Grade Diagnostic Tools",
        description:
          "We invest in quality diagnostic equipment — not just code readers. Oscilloscopes, fuel pressure testers, compression gauges, and manufacturer-specific scan tools give us the data to diagnose accurately.",
      },
      {
        title: "Complete Engine Repair Capability",
        description:
          "From sensor replacements and gasket repairs to timing chain jobs and engine overhauls, our new facility has the space and equipment to handle engine work of any scope.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Symptom Discussion & Code Scan",
        description:
          "We listen to your description of the problem, note when it occurs and under what conditions, then perform a comprehensive code scan to gather initial diagnostic data.",
      },
      {
        step: 2,
        title: "Diagnostic Testing",
        description:
          "Based on symptoms and codes, we perform targeted tests — live data analysis, component testing, leak-down tests, fuel pressure checks, or whatever the situation requires.",
      },
      {
        step: 3,
        title: "Root Cause Identification",
        description:
          "We identify the root cause of the problem, not just the symptom. A misfire code, for example, could be caused by ignition, fuel, compression, or timing issues — we find out which one.",
      },
      {
        step: 4,
        title: "Repair & Verification",
        description:
          "We complete the repair using quality parts, then verify the fix with a post-repair scan and test drive to confirm the problem is fully resolved.",
      },
    ],
    commonIssues: [
      {
        issue: "Check Engine Light",
        description:
          "The check engine light can indicate hundreds of different issues. Some are minor (gas cap), others are serious (catalytic converter, misfires). Professional diagnosis determines the actual cause and severity.",
      },
      {
        issue: "Engine Misfire",
        description:
          "Misfires cause rough running, reduced power, and increased emissions. Causes range from worn spark plugs and ignition coils to fuel injector problems, compression loss, or timing issues.",
      },
      {
        issue: "Overheating",
        description:
          "Engine overheating can cause catastrophic damage. We diagnose cooling system issues including thermostat failures, water pump problems, radiator leaks, head gasket failures, and cooling fan malfunctions.",
      },
      {
        issue: "Oil Consumption & Leaks",
        description:
          "Excessive oil consumption or visible leaks indicate worn seals, gaskets, or internal engine wear. We identify the source and recommend the most cost-effective repair approach.",
      },
      {
        issue: "Poor Fuel Economy",
        description:
          "Decreased fuel efficiency can be caused by oxygen sensors, fuel injectors, ignition problems, air filters, or engine mechanical issues. Proper diagnosis identifies where the fuel is going.",
      },
      {
        issue: "Starting & Stalling Problems",
        description:
          "Intermittent starting issues and stalling can be tricky to diagnose. We use data logging and systematic testing to catch intermittent problems that other shops might miss.",
      },
    ],
    faqs: [
      {
        question: "Can I just get the check engine codes read for free somewhere?",
        answer:
          "Parts stores offer free code reads, but a code is just a starting point — it tells you what the computer detected, not necessarily what caused it. A P0300 misfire code, for example, has dozens of possible causes. Professional diagnosis identifies the actual problem.",
      },
      {
        question: "How much does engine diagnostic work cost?",
        answer:
          "We charge a flat diagnostic fee that covers a thorough diagnosis of your concern. If you proceed with the repair, the diagnostic fee is typically applied toward the total cost. This fee is fair compensation for the expertise and equipment required to accurately diagnose engine problems.",
      },
      {
        question: "Do you rebuild engines?",
        answer:
          "We handle many internal engine repairs including timing chain and head gasket jobs. For complete engine rebuilds, we assess each situation individually and can coordinate with machine shops for specialized work like boring, honing, and head resurfacing.",
      },
      {
        question: "My engine is making a ticking noise — is it serious?",
        answer:
          "Ticking can range from a simple valve adjustment needed or a collapsed lifter to a more serious rod bearing issue. The nature and location of the noise helps determine the cause. Have it checked before it progresses.",
      },
    ],
    relatedServices: ["diesel-repair-diagnostics", "general-auto-repair", "electrical-wiring", "exhaust-systems"],
  },

  "transmission-service": {
    slug: "transmission-service",
    title: "Transmission Service",
    category: "repair",
    metaTitle: "Transmission Service & Repair in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Transmission service and repair in Chesterville, Ontario. Fluid changes, diagnostics, clutch replacement, torque converter service for cars and trucks. Serving SD&G.",
    h1: "Transmission Service & Repair",
    intro:
      "Your transmission is one of the most complex and expensive components in your vehicle. Evan's Performance provides transmission maintenance, diagnostics, and repair services for both automatic and manual transmissions. Regular fluid changes prevent costly failures, and when problems do arise, we diagnose them accurately before recommending repairs. For diesel truck owners, we understand the demands that towing and performance modifications place on transmissions and offer solutions to keep your drivetrain reliable.",
    benefits: [
      {
        title: "Preventive Maintenance Expertise",
        description:
          "Regular transmission fluid changes are the best way to extend transmission life. We use quality fluids and filters, and can advise on service intervals based on your specific driving conditions — especially important for trucks that tow.",
      },
      {
        title: "Diesel Truck Transmission Knowledge",
        description:
          "Heavy-duty truck transmissions handle enormous loads, especially when towing. We understand the common failure points in Ford 5R110W, 6R140, and TorqShift transmissions, and can recommend maintenance and upgrades to improve durability.",
      },
      {
        title: "Accurate Diagnostics Before Repair",
        description:
          "Transmission symptoms can be misleading. A slip might be a fluid issue, an electrical problem, or an internal failure. We diagnose properly before recommending expensive repairs — sometimes a fluid change is all you need.",
      },
      {
        title: "Manual & Automatic Service",
        description:
          "We service both automatic and manual transmissions, including clutch replacement, transfer case service, and differential maintenance for complete drivetrain care.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Symptom Assessment",
        description:
          "We discuss your concerns — slipping, harsh shifts, delayed engagement, noises, or warning lights — and gather information about when the issue occurs.",
      },
      {
        step: 2,
        title: "Fluid & Visual Inspection",
        description:
          "We check transmission fluid level, color, and smell, and scan for diagnostic trouble codes. Burnt fluid or metallic debris tells us a lot about internal condition.",
      },
      {
        step: 3,
        title: "Diagnostic Testing",
        description:
          "If needed, we perform more detailed diagnostics including line pressure tests, solenoid function tests, and live data analysis to pinpoint the issue.",
      },
      {
        step: 4,
        title: "Service or Repair",
        description:
          "Based on our findings, we perform the appropriate service — from a simple fluid and filter change to more involved repairs. We provide honest recommendations based on the vehicle's value and condition.",
      },
    ],
    commonIssues: [
      {
        issue: "Transmission Slipping",
        description:
          "When the transmission slips, the engine revs but the vehicle doesn't accelerate proportionally. This can indicate worn clutch packs, low fluid, or failing solenoids. Early diagnosis can sometimes prevent a full rebuild.",
      },
      {
        issue: "Harsh or Delayed Shifting",
        description:
          "Hard shifts or delayed engagement can be caused by fluid breakdown, solenoid issues, or internal wear. Sometimes a fluid change and adaptation reset resolves the issue; other times, deeper repair is needed.",
      },
      {
        issue: "Transmission Overheating",
        description:
          "Towing heavy loads, stop-and-go driving, and degraded fluid cause transmission overheating. For truck owners, we install auxiliary coolers and recommend fluid upgrades to manage heat under load.",
      },
      {
        issue: "Clutch Wear (Manual Transmission)",
        description:
          "Manual transmission clutches wear out over time. Slipping, difficulty shifting, and chattering clutch engagement indicate it's time for a clutch replacement. We also inspect flywheels and throw-out bearings during clutch jobs.",
      },
      {
        issue: "Transfer Case & Differential Issues",
        description:
          "4WD vehicles need transfer case and differential fluid changes too. Grinding in 4WD, difficulty shifting between ranges, or differential whine indicate service is needed.",
      },
      {
        issue: "Torque Converter Problems",
        description:
          "Torque converter shudder, lockup failures, or internal damage can mimic transmission problems. We diagnose converter issues accurately to avoid unnecessary transmission disassembly.",
      },
    ],
    faqs: [
      {
        question: "How often should I change my transmission fluid?",
        answer:
          "For normal driving, every 60,000-100,000 km is typical. If you tow, haul heavy loads, or drive in extreme conditions (as is common in rural SD&G), every 50,000 km or sooner is recommended. Check your owner's manual and talk to us about your specific usage.",
      },
      {
        question: "Do you rebuild transmissions?",
        answer:
          "We handle many transmission repairs in-house including solenoid replacements, valve body work, and clutch replacements. For complete rebuilds, we work with trusted transmission specialists and can coordinate the process from start to finish.",
      },
      {
        question: "Is a transmission flush or a drain-and-fill better?",
        answer:
          "We generally recommend a drain-and-fill with a new filter rather than a power flush, especially on higher-mileage vehicles. A flush can dislodge debris and cause problems in transmissions that haven't been regularly maintained.",
      },
      {
        question: "Can you upgrade my truck's transmission for towing?",
        answer:
          "Yes, we offer transmission upgrades for heavy-duty use including auxiliary coolers, upgraded torque converters, valve body improvements, and tuning adjustments that improve shift quality and durability under load.",
      },
    ],
    relatedServices: ["diesel-repair-diagnostics", "powerstroke-performance", "general-auto-repair", "oil-change-maintenance"],
  },

  "oil-change-maintenance": {
    slug: "oil-change-maintenance",
    title: "Oil Change & Maintenance",
    category: "repair",
    metaTitle: "Oil Change & Vehicle Maintenance in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Professional oil changes and routine vehicle maintenance in Chesterville, Ontario. Synthetic oil, diesel oil changes, fluid services, filter replacements. Serving SD&G.",
    h1: "Oil Change & Routine Maintenance",
    intro:
      "Regular maintenance is the most cost-effective way to keep your vehicle reliable and extend its life. Evan's Performance offers professional oil changes and routine maintenance services for all vehicles — from compact cars to heavy-duty diesel trucks. We use quality oils and filters, follow manufacturer recommendations, and perform a visual inspection with every service to catch potential problems early. Our diesel background means we understand the specific lubrication needs of diesel engines and use appropriate diesel-rated oils and filters.",
    benefits: [
      {
        title: "Quality Oils & Filters",
        description:
          "We use name-brand synthetic and conventional oils that meet or exceed manufacturer specifications. For diesel trucks, we stock the proper CK-4 and CJ-4 rated oils. Quality filters are included — not the cheapest option available.",
      },
      {
        title: "Multi-Point Inspection Included",
        description:
          "Every oil change includes a courtesy visual inspection of brakes, tires, fluids, belts, hoses, and lights. We'll let you know if we spot anything that needs attention now or in the near future.",
      },
      {
        title: "Diesel Oil Change Experts",
        description:
          "Diesel engines hold more oil, require specific ratings, and often need more frequent changes when towing. We understand diesel lubrication requirements and stock the right products for every Powerstroke, Cummins, and Duramax.",
      },
      {
        title: "Maintenance Records",
        description:
          "We keep records of all services performed on your vehicle. This helps you track maintenance history and provides documentation that can improve resale value.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Check-In & Verify",
        description:
          "We confirm the correct oil type and capacity for your vehicle, note your mileage, and discuss any concerns you've noticed since your last visit.",
      },
      {
        step: 2,
        title: "Drain & Replace",
        description:
          "We drain the old oil completely, replace the filter with a quality unit, and fill with the correct grade and quantity of oil. Drain plug torqued to spec, not overtightened.",
      },
      {
        step: 3,
        title: "Visual Inspection",
        description:
          "While your vehicle is on the lift, we visually inspect tires, brakes, suspension components, exhaust, fluids, belts, and hoses. We top off washer fluid and check other fluid levels.",
      },
      {
        step: 4,
        title: "Reset & Report",
        description:
          "We reset your oil life monitor, apply a reminder sticker, and let you know if we spotted anything during the inspection. Quick, straightforward, and done right.",
      },
    ],
    commonIssues: [
      {
        issue: "Extended Oil Change Intervals",
        description:
          "Modern vehicles may suggest long oil change intervals, but conditions like short trips, cold starts, dusty roads, and towing warrant more frequent changes. We'll advise on the right interval for your actual driving conditions.",
      },
      {
        issue: "Wrong Oil Specification",
        description:
          "Using the wrong oil weight or specification can cause engine damage. Some modern engines require very specific oils (like 0W-20 full synthetic). We always match the manufacturer's specification for your engine.",
      },
      {
        issue: "Diesel Oil Change Requirements",
        description:
          "Diesel engines typically hold 13-15 quarts and require oils with specific ratings for emission system compatibility. Using the wrong diesel oil can damage the DPF. We stock the correct products for all diesel platforms.",
      },
      {
        issue: "Oil Leaks Discovered During Service",
        description:
          "Oil changes often reveal developing leaks. We'll point out any leaks we find, assess their severity, and recommend repair if needed. Catching leaks early prevents low-oil-level engine damage.",
      },
    ],
    faqs: [
      {
        question: "How much does an oil change cost?",
        answer:
          "Oil change pricing depends on your vehicle's oil type and capacity. Standard vehicles with synthetic oil are very affordable. Diesel trucks require more oil and specific products, so they cost more. Call us for a quote specific to your vehicle.",
      },
      {
        question: "Do I need synthetic oil?",
        answer:
          "Many modern engines require full synthetic oil — check your owner's manual. Even for vehicles that don't require it, synthetic oil provides better protection, especially in our cold winters. We recommend synthetic for most applications.",
      },
      {
        question: "How often should I change my oil?",
        answer:
          "Follow your manufacturer's recommendations as a starting point, but consider your driving conditions. Short trips, cold weather, towing, and dusty roads all warrant shorter intervals. For most vehicles in our area, every 8,000-10,000 km for synthetic oil is a good guideline.",
      },
      {
        question: "Can I wait if my oil change is overdue?",
        answer:
          "Don't push it too far. Extended intervals allow oil to break down, losing its protective properties. In extreme cases, oil sludge can form and cause expensive engine damage. If you're overdue, schedule a change as soon as possible.",
      },
    ],
    relatedServices: ["general-auto-repair", "brake-service-repair", "engine-diagnostics-repair", "pre-purchase-inspections"],
  },

  "exhaust-systems": {
    slug: "exhaust-systems",
    title: "Exhaust Systems",
    category: "diesel",
    metaTitle: "Exhaust System Repair & Custom Exhaust in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Exhaust system repair and custom exhaust work in Chesterville, Ontario. Muffler repair, catalytic converter service, performance exhaust, diesel exhaust upgrades. Serving SD&G.",
    h1: "Exhaust System Service & Custom Exhaust",
    intro:
      "From a rusted-out muffler on your daily driver to a full turbo-back performance exhaust on your Powerstroke, Evan's Performance handles all exhaust work. Our welding capabilities and fabrication skills mean we can repair, replace, or custom-build exhaust systems for any vehicle. We work with both factory replacement components and performance exhaust brands. For diesel trucks, exhaust upgrades are one of the most effective performance modifications — and with our Powerstroke background, we know exactly how to do them right.",
    benefits: [
      {
        title: "Repair & Custom Fabrication",
        description:
          "Our welding and fabrication skills mean we can repair existing exhaust systems, install off-the-shelf replacements, or custom-build exhaust solutions. Rusted-out sections can often be replaced without buying a complete exhaust system, saving you money.",
      },
      {
        title: "Performance Exhaust Expertise",
        description:
          "For diesel and performance applications, we install turbo-back systems, downpipes, and performance mufflers from trusted brands. Proper exhaust flow is critical for diesel performance, and we ensure installations are done correctly.",
      },
      {
        title: "Safety & Emission Compliance",
        description:
          "Exhaust leaks can allow dangerous carbon monoxide into the cabin. We repair leaks properly and ensure exhaust systems meet safety and emission standards. Catalytic converter and DPF service keeps your vehicle road-legal.",
      },
      {
        title: "Rust & Corrosion Solutions",
        description:
          "Eastern Ontario salt and moisture destroy exhaust systems. We repair and replace corroded sections using quality materials. For longevity, we offer stainless steel options on custom work.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Exhaust Inspection",
        description:
          "We put your vehicle on the lift and inspect the entire exhaust system from manifold to tailpipe — checking for leaks, corrosion, loose hangers, and damaged components.",
      },
      {
        step: 2,
        title: "Assessment & Options",
        description:
          "We present repair options: section repair, component replacement, or system upgrade. We'll show you the damaged areas and explain the most cost-effective approach.",
      },
      {
        step: 3,
        title: "Repair or Installation",
        description:
          "Whether it's welding a patch, replacing a muffler, or installing a complete performance system, we complete the work with quality welds and proper fitment.",
      },
      {
        step: 4,
        title: "Leak Test & Verification",
        description:
          "We verify the exhaust system is sealed and properly routed. No leaks, no rattles, and proper hanger support to prevent future problems.",
      },
    ],
    commonIssues: [
      {
        issue: "Rust-Through & Exhaust Leaks",
        description:
          "Road salt causes exhaust pipes and mufflers to rust through, creating leaks. Exhaust leaks are both a safety hazard (carbon monoxide) and a noise/performance issue. Regular inspection catches problems before they become dangerous.",
      },
      {
        issue: "Catalytic Converter Failure",
        description:
          "Catalytic converters can fail from age, contamination, or engine problems. Symptoms include a sulfur smell, reduced performance, and a check engine light. We diagnose the cause of failure to prevent damaging the replacement.",
      },
      {
        issue: "Exhaust Manifold Cracks & Leaks",
        description:
          "Exhaust manifolds crack from thermal cycling, especially on cast iron designs. A ticking noise at cold startup that quiets as the engine warms is a classic symptom. We repair or replace cracked manifolds.",
      },
      {
        issue: "Broken Hangers & Loose Components",
        description:
          "Broken exhaust hangers allow the system to sag, rattle, and potentially contact the vehicle body or heat-sensitive components. Simple hanger replacement prevents more expensive damage.",
      },
      {
        issue: "DPF Issues (Diesel)",
        description:
          "Diesel Particulate Filter problems on newer diesel trucks can cause reduced power, frequent regeneration cycles, and warning lights. We diagnose and service DPF systems properly.",
      },
      {
        issue: "Performance Exhaust Upgrades",
        description:
          "For diesel trucks and performance vehicles, upgrading the exhaust system reduces backpressure, increases power, and improves exhaust note. We install complete systems from trusted performance brands.",
      },
    ],
    faqs: [
      {
        question: "Can you custom-build an exhaust system?",
        answer:
          "Yes. Our welding and fabrication capabilities allow us to build custom exhaust sections and complete systems. This is particularly useful for modified vehicles, restorations, or when factory parts are no longer available.",
      },
      {
        question: "How do I know if my exhaust is leaking?",
        answer:
          "Symptoms include: louder-than-normal exhaust sound, ticking noise at startup, exhaust smell inside the vehicle, reduced fuel economy, or visible holes/rust in the exhaust. Any exhaust leak should be repaired promptly for safety.",
      },
      {
        question: "Will a performance exhaust void my warranty?",
        answer:
          "A performance exhaust alone is unlikely to void your entire vehicle warranty, but it could affect warranty coverage for related components. We can discuss the specifics based on your vehicle and the modification planned.",
      },
      {
        question: "How long does an exhaust system last in Eastern Ontario?",
        answer:
          "Factory exhaust systems in our salt-heavy climate typically last 5-10 years before corrosion becomes a problem. Stainless steel systems last significantly longer. Regular inspection helps catch problems early.",
      },
    ],
    relatedServices: ["diesel-repair-diagnostics", "powerstroke-performance", "welding-fabrication", "general-auto-repair"],
  },

  "electrical-wiring": {
    slug: "electrical-wiring",
    title: "Electrical & Wiring",
    category: "repair",
    metaTitle: "Auto Electrical & Wiring Repair in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Automotive electrical and wiring repair in Chesterville, Ontario. Alternators, starters, wiring harness repair, lighting upgrades, accessory installation. Serving SD&G.",
    h1: "Automotive Electrical & Wiring Services",
    intro:
      "Modern vehicles are packed with electrical systems, and electrical problems can be among the most frustrating to diagnose. Evan's Performance has the tools and experience to track down electrical gremlins, repair wiring damage, and install aftermarket electrical accessories properly. From a simple alternator replacement to tracing an intermittent electrical fault through a complex wiring harness, we approach electrical work methodically and fix it right. Our experience with diesel trucks — which have extensive electrical systems for injectors, glow plugs, and accessories — gives us strong electrical diagnostic skills.",
    benefits: [
      {
        title: "Methodical Electrical Diagnosis",
        description:
          "Electrical problems require patience and systematic testing. We use wiring diagrams, multimeters, test lights, and scan tools to trace faults logically rather than replacing parts hoping to get lucky.",
      },
      {
        title: "Wiring Repair & Fabrication",
        description:
          "We repair damaged wiring properly — soldered connections with heat shrink, proper routing, and correct gauge wire. No twist-and-tape shortcuts that fail in six months.",
      },
      {
        title: "Aftermarket Accessory Installation",
        description:
          "Light bars, winches, trailer wiring, stereos, remote starters, and other accessories installed properly with correct fusing, relay usage, and clean wiring. Proper installation prevents electrical fires and system damage.",
      },
      {
        title: "Diesel-Grade Electrical Experience",
        description:
          "Diesel trucks have complex electrical systems controlling injectors, glow plugs, turbo actuators, and emission systems. Our experience diagnosing these systems translates to strong electrical skills across all vehicles.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Problem Description & Initial Testing",
        description:
          "We discuss the electrical issue in detail — when it happens, what's affected, and any recent changes. Initial testing with scan tools and multimeters narrows the search area.",
      },
      {
        step: 2,
        title: "Systematic Diagnosis",
        description:
          "Using wiring diagrams and diagnostic equipment, we trace the circuit to identify the fault — whether it's a failed component, damaged wire, corroded connector, or blown fuse.",
      },
      {
        step: 3,
        title: "Repair & Test",
        description:
          "We repair or replace the faulty component or wiring using proper techniques and materials. Every repair is tested under the conditions that caused the original problem.",
      },
      {
        step: 4,
        title: "Verification",
        description:
          "We verify the repair is solid and that no other related systems are affected. For intermittent issues, we may recommend a brief monitoring period to confirm the fix.",
      },
    ],
    commonIssues: [
      {
        issue: "Alternator & Charging System Failures",
        description:
          "A failing alternator causes dim lights, battery drain, and eventually a no-start condition. We test the complete charging system — alternator output, battery condition, and cable integrity — before recommending replacement.",
      },
      {
        issue: "Starter Motor Problems",
        description:
          "Slow cranking, clicking, or no-crank conditions can be caused by starter motor failure, poor connections, or a weak battery. We test the complete starting circuit to identify the exact cause.",
      },
      {
        issue: "Rodent Damage to Wiring",
        description:
          "Mice and other rodents chew through wiring harnesses, especially on vehicles parked in rural areas or barns. We repair rodent damage with proper wiring techniques and can recommend deterrents.",
      },
      {
        issue: "Corrosion & Connection Problems",
        description:
          "Corroded connectors and terminals are extremely common in our salt-heavy climate. Poor connections cause intermittent problems that are frustrating to diagnose without proper tools and technique.",
      },
      {
        issue: "Trailer Wiring Issues",
        description:
          "Trailer lighting problems are common — corroded connectors, damaged harnesses, and faulty converters cause lights to not work properly. We repair and install trailer wiring for proper, safe towing.",
      },
      {
        issue: "Lighting System Faults",
        description:
          "Headlights, tail lights, and marker lights are safety essentials. We diagnose and repair lighting faults, upgrade to LED where appropriate, and ensure all vehicle lighting meets legal requirements.",
      },
    ],
    faqs: [
      {
        question: "Can you install aftermarket accessories like light bars?",
        answer:
          "Yes, we install light bars, winches, inverters, auxiliary lighting, and other electrical accessories. Proper installation with correct fusing and relay circuits prevents electrical problems and fire hazards.",
      },
      {
        question: "My check engine light keeps coming back after repair elsewhere — can you help?",
        answer:
          "Recurring codes often indicate an underlying issue wasn't properly addressed. Our diagnostic approach goes deeper than just reading codes — we test the actual circuits and components to find the real cause.",
      },
      {
        question: "Can you repair a damaged wiring harness?",
        answer:
          "Yes, we repair wiring harnesses including rodent damage, corrosion, and accident damage. Using wiring diagrams, we trace and repair individual circuits within the harness rather than replacing the entire expensive assembly when possible.",
      },
      {
        question: "Do you install remote start systems?",
        answer:
          "We can install remote start systems. However, we recommend quality units with proper integration into your vehicle's security system. Cheap remote starters poorly installed cause more problems than they solve.",
      },
    ],
    relatedServices: ["engine-diagnostics-repair", "general-auto-repair", "diesel-repair-diagnostics", "welding-fabrication"],
  },

  "custom-paint-bodywork": {
    slug: "custom-paint-bodywork",
    title: "Custom Paint & Bodywork",
    category: "specialty",
    metaTitle: "Custom Paint & Bodywork in Chesterville, ON | Professional Paint Booth | Evan's Performance",
    metaDescription:
      "Professional custom paint and bodywork in Chesterville, Ontario. Purpose-built paint booth facility. Custom paint jobs, collision repair, color changes, fleet painting. Serving Eastern Ontario.",
    h1: "Custom Paint & Bodywork Services",
    intro:
      "Evan's Performance is one of the few shops in the SD&G region with a professional paint booth built right into our brand new facility. This isn't a makeshift spray area — it's a purpose-built, temperature-controlled paint booth designed for professional results. Whether you need a panel repainted after a collision, a complete color change, custom graphics, or restoration-quality paintwork, we have the facility and skills to deliver. Most local shops have to send paint work out; we do it all under one roof.",
    benefits: [
      {
        title: "Professional In-House Paint Booth",
        description:
          "Our brand new paint booth is a purpose-built, climate-controlled spray environment. Proper temperature, airflow, and filtration mean better paint adhesion, finish quality, and durability. This isn't garage-quality work — it's professional-grade results.",
      },
      {
        title: "Complete Paint & Body Under One Roof",
        description:
          "From bodywork preparation and filler work to primer, paint, and clear coat — everything happens in our shop. No shuttling your vehicle between a body shop and a paint shop. Fewer hands on your vehicle means better quality control.",
      },
      {
        title: "Custom Work & Restoration Quality",
        description:
          "We take on custom paint projects that production body shops won't. Custom colors, multi-stage finishes, racing stripes, and restoration-quality work for classic vehicles. If you can envision it, we can paint it.",
      },
      {
        title: "Rare for the SD&G Region",
        description:
          "Finding a quality paint booth in rural Eastern Ontario isn't easy. Most local shops don't have this capability, meaning vehicles have to be transported to larger centers. We bring professional paint services to the SD&G region.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Consultation & Color Selection",
        description:
          "We discuss your vision — repair, full respray, custom color, or restoration match. We help with color selection using our paint mixing system and can create custom colors to your specification.",
      },
      {
        step: 2,
        title: "Body Preparation",
        description:
          "Quality paint starts with preparation. We repair dents, fill imperfections, sand surfaces properly, and mask everything meticulously. The prep work is what separates a good paint job from a great one.",
      },
      {
        step: 3,
        title: "Primer & Sealer",
        description:
          "Proper primer application ensures paint adhesion and blocks underlying imperfections. We use the correct primer system for the substrate and topcoat being applied.",
      },
      {
        step: 4,
        title: "Paint Application",
        description:
          "In our climate-controlled booth, we apply base coat and clear coat with professional spray equipment. Controlled conditions mean consistent results, proper flash times, and a smooth, durable finish.",
      },
      {
        step: 5,
        title: "Finish & Detail",
        description:
          "After proper cure time, we wet sand and polish if needed, reassemble trim and components, and detail the finished product. The result is a finish you'll be proud to show off.",
      },
    ],
    commonIssues: [
      {
        issue: "Collision Damage Repair",
        description:
          "Fender benders, parking lot dings, and more significant collision damage. We repair the body structure and repaint panels to match your vehicle's original color. Color matching technology ensures a seamless blend.",
      },
      {
        issue: "Rust Repair & Prevention",
        description:
          "Eastern Ontario's salt-heavy roads cause rust on rocker panels, fenders, and wheel arches. We cut out rust, repair the metal, and repaint with proper corrosion protection. Catching rust early saves significant expense.",
      },
      {
        issue: "Complete Vehicle Respray",
        description:
          "For vehicles with faded, peeling, or damaged paint across multiple panels, a complete respray is the best solution. We strip, prep, and repaint the entire vehicle for a factory-fresh appearance.",
      },
      {
        issue: "Custom Color Changes",
        description:
          "Want a different color? We do complete color change resprays including door jambs, engine bay edges, and trunk areas. A custom color transforms your vehicle's appearance entirely.",
      },
      {
        issue: "Fleet Vehicle Painting",
        description:
          "Business vehicles need to look professional. We paint fleet vehicles with company colors and can coordinate graphics application. Volume pricing available for multiple vehicles.",
      },
      {
        issue: "Classic & Restoration Paint",
        description:
          "Restoration paintwork requires period-correct colors and techniques. We match original factory colors and apply finishes appropriate for the era — from classic single-stage to modern base/clear systems.",
      },
    ],
    faqs: [
      {
        question: "How much does a complete paint job cost?",
        answer:
          "Paint job costs vary widely based on the vehicle size, prep work required, paint type, and level of finish desired. A quality full respray is a significant investment. We provide detailed quotes after assessing your specific vehicle and discussing your goals.",
      },
      {
        question: "How long does a paint job take?",
        answer:
          "A single panel repair might take a few days. A complete respray typically takes 1-3 weeks depending on the scope of prep work and the complexity of the finish. Restoration-quality paint work takes longer. We'll provide a timeline with your quote.",
      },
      {
        question: "Do you do insurance work?",
        answer:
          "We can work with insurance claims for collision repair and painting. We provide detailed estimates that insurance companies can review. Our focus is on quality repair, not cutting corners to meet insurance budgets.",
      },
      {
        question: "Can you match my vehicle's original paint color?",
        answer:
          "Yes. Using the vehicle's paint code and our color mixing system, we match factory colors precisely. We also account for paint aging and fading on the existing panels to blend new paint seamlessly with surrounding areas.",
      },
      {
        question: "What makes your paint booth better than a regular garage spray?",
        answer:
          "A professional paint booth provides controlled temperature, humidity, and airflow — preventing dust, debris, and environmental contamination from ruining the finish. Proper conditions also ensure correct chemical curing for a durable, long-lasting finish.",
      },
    ],
    relatedServices: ["vehicle-restoration", "welding-fabrication", "general-auto-repair", "pre-purchase-inspections"],
  },

  "vehicle-restoration": {
    slug: "vehicle-restoration",
    title: "Vehicle Restoration",
    category: "specialty",
    metaTitle: "Vehicle Restoration in Chesterville, ON | Full Restoration Shop | Evan's Performance",
    metaDescription:
      "Complete vehicle restoration services in Chesterville, Ontario. Classic cars, trucks, muscle cars — mechanical rebuild, bodywork, and professional paint under one roof. Serving Eastern Ontario.",
    h1: "Vehicle Restoration Services",
    intro:
      "Bringing a classic vehicle back to life is one of the most rewarding types of work we do at Evan's Performance. Our new Chesterville facility — with mechanical repair bays, welding capabilities, and a professional paint booth all under one roof — makes us uniquely equipped for complete vehicle restorations in the SD&G region. Whether you have a classic truck, muscle car, or any vintage vehicle that deserves a second life, we handle everything from frame-up mechanical work to bodywork and a professional paint finish. Most shops can only handle part of a restoration; we can do it all.",
    benefits: [
      {
        title: "Complete Restoration Under One Roof",
        description:
          "Mechanical rebuild, bodywork, welding, fabrication, and professional paint — all in our facility. No shuttling your project between multiple shops. One team, one location, one vision for your restoration.",
      },
      {
        title: "Mechanical Expertise for Any Era",
        description:
          "From carbureted classics to fuel-injected modern classics, we have the mechanical skills to rebuild, repair, and upgrade the drivetrain. Our engine, transmission, and suspension knowledge covers decades of automotive technology.",
      },
      {
        title: "In-House Paint Booth",
        description:
          "Our professional paint booth is essential for restoration-quality finishes. Period-correct colors, proper preparation, and controlled spray conditions deliver the show-quality results your restoration deserves.",
      },
      {
        title: "Welding & Fabrication Capability",
        description:
          "Rust repair and panel fabrication are essential for most restorations. Our welding skills allow us to repair rusted-out floors, rocker panels, and body panels — or fabricate custom pieces when replacements aren't available.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Assessment & Planning",
        description:
          "We thoroughly inspect the vehicle to assess its condition — body, frame, mechanical, and electrical. Together, we develop a restoration plan that matches your vision and budget.",
      },
      {
        step: 2,
        title: "Disassembly & Documentation",
        description:
          "The vehicle is carefully disassembled with parts cataloged and photographed. This ensures nothing is lost and reassembly goes smoothly. We assess each component for repair, rebuild, or replacement.",
      },
      {
        step: 3,
        title: "Body & Structural Work",
        description:
          "Rust repair, panel replacement, structural straightening, and bodywork bring the body back to proper condition. Metal work is completed before any paint preparation begins.",
      },
      {
        step: 4,
        title: "Mechanical Rebuild",
        description:
          "Engine, transmission, suspension, brakes, electrical — all mechanical systems are rebuilt or replaced to reliable, safe operating condition. We can maintain original specifications or upgrade where desired.",
      },
      {
        step: 5,
        title: "Paint & Finish",
        description:
          "With bodywork complete, the vehicle enters our paint booth for professional-grade primer, color, and clear coat application. The result is a finish worthy of the restoration effort.",
      },
      {
        step: 6,
        title: "Reassembly & Testing",
        description:
          "Components are reinstalled, systems are tested, and the vehicle is carefully broken in and adjusted. The finished restoration is detailed and prepared for delivery.",
      },
    ],
    commonIssues: [
      {
        issue: "Frame & Structural Rust",
        description:
          "Eastern Ontario's salt climate means most classic vehicles have rust. We assess structural integrity, repair or replace frame sections, and treat underlying metal to prevent future corrosion.",
      },
      {
        issue: "Engine & Drivetrain Rebuild",
        description:
          "Original engines may need complete rebuilding — machine work, new bearings, gaskets, and seals. We coordinate with machine shops for specialized work and handle the assembly and installation.",
      },
      {
        issue: "Electrical System Restoration",
        description:
          "Old wiring harnesses become brittle, corroded, and unreliable. We repair or replace wiring as needed, upgrade to modern ignition systems where appropriate, and ensure reliable starting and charging.",
      },
      {
        issue: "Parts Sourcing",
        description:
          "Finding parts for classic vehicles can be challenging. We leverage our network of suppliers, reproduction parts sources, and salvage connections to locate the components your restoration needs.",
      },
      {
        issue: "Budget Management",
        description:
          "Restorations have a way of growing beyond initial budgets. We keep you informed of progress and costs throughout the project, and can prioritize work to fit your budget and timeline.",
      },
      {
        issue: "Modernization vs. Originality",
        description:
          "Some owners want period-correct originality; others want modern upgrades like disc brakes, electronic ignition, or improved suspension. We discuss your goals and execute the build to match your vision.",
      },
    ],
    faqs: [
      {
        question: "How much does a vehicle restoration cost?",
        answer:
          "Restoration costs vary enormously based on the vehicle's condition, the scope of work, and the level of finish desired. A partial restoration might be a few thousand dollars; a complete frame-up restoration can be a significant investment. We provide detailed estimates after assessing your specific vehicle.",
      },
      {
        question: "How long does a restoration take?",
        answer:
          "A complete restoration typically takes several months to over a year depending on the scope. We can discuss timeline expectations based on your project. We'd rather take the time to do it right than rush and compromise quality.",
      },
      {
        question: "Can you work on any year or make of vehicle?",
        answer:
          "We work on a wide range of classic vehicles — trucks, cars, muscle cars, and specialty vehicles. If you have a restoration project in mind, bring it in for an assessment and we'll tell you honestly if we're the right fit.",
      },
      {
        question: "Do you do partial restorations?",
        answer:
          "Absolutely. Not every project needs to be a frame-up restoration. We can tackle specific areas — mechanical rebuild, paint and body, or specific system restoration — based on your priorities and budget.",
      },
      {
        question: "Can you upgrade a classic vehicle with modern components?",
        answer:
          "Yes, we do 'restomod' work — combining classic aesthetics with modern reliability. Disc brake conversions, electronic ignition, modern cooling systems, and suspension upgrades are all popular options.",
      },
    ],
    relatedServices: ["custom-paint-bodywork", "welding-fabrication", "engine-diagnostics-repair", "electrical-wiring"],
  },

  "pre-purchase-inspections": {
    slug: "pre-purchase-inspections",
    title: "Pre-Purchase Inspections",
    category: "specialty",
    metaTitle: "Pre-Purchase Vehicle Inspections in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Pre-purchase vehicle inspections in Chesterville, Ontario. Comprehensive used vehicle assessments for cars and trucks before you buy. Diesel truck inspections a specialty. Serving SD&G.",
    h1: "Pre-Purchase Vehicle Inspections",
    intro:
      "Buying a used vehicle is a significant investment, and a pre-purchase inspection from Evan's Performance gives you the information you need to make a smart decision. We perform thorough mechanical, electrical, and visual inspections that reveal the vehicle's true condition — including problems the seller might not know about or might not disclose. Our diesel truck expertise is particularly valuable for buyers looking at used Powerstroke, Cummins, or Duramax trucks, where hidden problems can mean thousands of dollars in unexpected repairs.",
    benefits: [
      {
        title: "Thorough, Unbiased Assessment",
        description:
          "We have no stake in whether you buy the vehicle. Our inspection is an honest, detailed evaluation of the vehicle's condition. We find the problems so you don't discover them after you've signed the paperwork.",
      },
      {
        title: "Diesel Truck Inspection Specialists",
        description:
          "Used diesel trucks can have expensive hidden issues — injector problems, turbo wear, emission system faults, and transmission issues. Our Powerstroke expertise means we know exactly what to look for on diesel platforms.",
      },
      {
        title: "Comprehensive Written Report",
        description:
          "You receive a detailed report covering all major systems. This report can also be used as a negotiating tool — documented issues give you leverage to negotiate a fair price.",
      },
      {
        title: "Save Thousands on Costly Surprises",
        description:
          "The cost of a pre-purchase inspection is a fraction of what unexpected repairs could cost. Discovering a failing transmission or hidden rust before purchase saves you from an expensive mistake.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Vehicle History & Walk-Around",
        description:
          "We start with a visual exterior and interior inspection, checking for paint quality, panel alignment, rust, wear patterns, and signs of previous collision repair or water damage.",
      },
      {
        step: 2,
        title: "Underbody & Structural Inspection",
        description:
          "On our lift, we inspect the frame, subframe, suspension, exhaust, brake lines, and underbody for rust, damage, leaks, and wear. This reveals problems you can't see from the ground.",
      },
      {
        step: 3,
        title: "Mechanical & Diagnostic Testing",
        description:
          "We check all fluids, scan for diagnostic codes, test the charging and starting systems, evaluate the engine and transmission operation, and inspect brakes and suspension components.",
      },
      {
        step: 4,
        title: "Road Test & Report",
        description:
          "A road test evaluates driving characteristics, shifting quality, noise, vibration, and brake performance. We compile all findings into a comprehensive report with our honest assessment.",
      },
    ],
    commonIssues: [
      {
        issue: "Hidden Rust & Structural Damage",
        description:
          "Eastern Ontario vehicles suffer significant rust. Frame rot, rocker panel rust, and structural corrosion can be hidden under coatings or covers. We know where to look and what to look for.",
      },
      {
        issue: "Previous Collision Damage",
        description:
          "Poorly repaired collision damage affects safety and value. We check for panel alignment issues, paint overspray, mismatched textures, and signs of structural repair that indicate previous accidents.",
      },
      {
        issue: "Diesel Engine Problems",
        description:
          "Used diesel trucks can have injector failures, turbo wear, EGR issues, or emission system problems that cost thousands to repair. Our diesel diagnostic scan reveals these issues before you buy.",
      },
      {
        issue: "Transmission & Drivetrain Wear",
        description:
          "Transmission problems may not be obvious during a short test drive. We check for codes, fluid condition, shift quality under load, and signs of overheating or wear.",
      },
      {
        issue: "Electrical & Accessory Issues",
        description:
          "We test all electrical systems, power accessories, lighting, and gauge operation. Electrical problems can be expensive to trace and repair, making them important to identify before purchase.",
      },
      {
        issue: "Maintenance History Red Flags",
        description:
          "Missing maintenance records, old fluids, worn parts, and deferred maintenance are all red flags. We assess whether the vehicle has been properly maintained based on its physical condition.",
      },
    ],
    faqs: [
      {
        question: "How much does a pre-purchase inspection cost?",
        answer:
          "We charge a flat fee for pre-purchase inspections. The exact cost depends on the vehicle type — a basic car inspection costs less than a comprehensive diesel truck inspection. Contact us for current pricing.",
      },
      {
        question: "Can I bring any vehicle for inspection?",
        answer:
          "Yes, we inspect all makes, models, and types. We're particularly thorough with diesel trucks given our expertise. If you're buying from a private seller, arrange to bring the vehicle to our shop during business hours.",
      },
      {
        question: "What if the seller won't allow a pre-purchase inspection?",
        answer:
          "A seller who refuses a professional inspection is a red flag. Any honest seller should welcome an inspection as it builds buyer confidence. We'd recommend walking away from a vehicle where inspection is refused.",
      },
      {
        question: "How long does a pre-purchase inspection take?",
        answer:
          "A thorough inspection typically takes 1-2 hours depending on the vehicle. We recommend dropping it off and we'll call you with the results. If you want to be present, we can walk you through the findings.",
      },
    ],
    relatedServices: ["general-auto-repair", "diesel-repair-diagnostics", "engine-diagnostics-repair", "brake-service-repair"],
  },

  "fleet-maintenance": {
    slug: "fleet-maintenance",
    title: "Fleet Maintenance",
    category: "specialty",
    metaTitle: "Fleet Maintenance Services in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Fleet vehicle maintenance and repair in Chesterville, Ontario. Trucks, vans, service vehicles — scheduled maintenance, repairs, and inspections for SD&G businesses.",
    h1: "Fleet Maintenance & Repair Services",
    intro:
      "Local businesses throughout SD&G depend on their vehicles to operate. Whether you have delivery vans, service trucks, farm equipment, or a fleet of work vehicles, Evan's Performance provides reliable fleet maintenance that keeps your vehicles on the road and your business running. We offer scheduled maintenance programs, priority service for breakdowns, and the mechanical expertise to handle everything from oil changes to major repairs. Our experience with heavy-duty diesel trucks is particularly valuable for businesses running larger fleet vehicles.",
    benefits: [
      {
        title: "Scheduled Maintenance Programs",
        description:
          "We set up maintenance schedules for each vehicle in your fleet based on manufacturer recommendations and your actual usage. Proactive maintenance prevents costly breakdowns and extends vehicle life.",
      },
      {
        title: "Priority Fleet Service",
        description:
          "When a fleet vehicle is down, your business is losing money. We prioritize fleet customers and work to get vehicles back on the road as quickly as possible without cutting corners on quality.",
      },
      {
        title: "All Vehicle Types",
        description:
          "Cars, vans, pickups, diesel trucks, service bodies — we maintain all types of fleet vehicles. Our diesel expertise is particularly valuable for fleets running larger trucks and specialized equipment.",
      },
      {
        title: "Detailed Service Records",
        description:
          "We maintain detailed service records for every fleet vehicle, including maintenance performed, upcoming service needs, and repair history. This helps with budgeting, resale value, and fleet management decisions.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Fleet Assessment",
        description:
          "We review your fleet — vehicle types, ages, mileages, and usage patterns — and develop a maintenance schedule tailored to each vehicle's needs and your operational requirements.",
      },
      {
        step: 2,
        title: "Scheduled Service",
        description:
          "Vehicles come in on schedule for oil changes, inspections, and preventive maintenance. We work around your business schedule to minimize downtime and keep vehicles available when you need them.",
      },
      {
        step: 3,
        title: "Condition Reporting",
        description:
          "During each service, we report on the vehicle's overall condition and flag upcoming needs. This lets you plan and budget for repairs before they become emergency breakdowns.",
      },
      {
        step: 4,
        title: "Repair & Recovery",
        description:
          "When unscheduled repairs are needed, we diagnose quickly and get your vehicle back in service as efficiently as possible. Fleet vehicles get priority scheduling for urgent repairs.",
      },
    ],
    commonIssues: [
      {
        issue: "Deferred Maintenance Backlogs",
        description:
          "Many fleet vehicles have fallen behind on maintenance. We assess the current state, prioritize safety items, and develop a plan to bring your fleet up to proper maintenance standards.",
      },
      {
        issue: "High-Mileage Vehicle Management",
        description:
          "Fleet vehicles accumulate miles quickly. We help you determine when maintenance costs exceed the vehicle's value and it's time for replacement versus continued repair.",
      },
      {
        issue: "Safety Inspection Requirements",
        description:
          "Commercial vehicles require regular safety inspections. We perform thorough inspections and address any issues found so your vehicles remain compliant and safe.",
      },
      {
        issue: "Diesel Fleet Maintenance",
        description:
          "Diesel fleet vehicles have specific maintenance needs including fuel filter changes, diesel emission system service, and more frequent oil changes under heavy use. Our diesel expertise ensures proper care.",
      },
    ],
    faqs: [
      {
        question: "How many vehicles do you need to qualify as a fleet?",
        answer:
          "Even two or three business vehicles benefit from a fleet maintenance approach. There's no minimum requirement — if you have business vehicles that need regular service, we can set up a program for you.",
      },
      {
        question: "Can you work around our business schedule?",
        answer:
          "We do our best to schedule fleet maintenance during times that minimize impact on your operations. Early morning drop-offs, scheduled rotation of vehicles, and efficient service help keep your fleet productive.",
      },
      {
        question: "Do you offer fleet accounts or billing?",
        answer:
          "Yes, we can set up fleet accounts with monthly invoicing for established business customers. This simplifies your bookkeeping and provides clear records of fleet maintenance expenses.",
      },
      {
        question: "What types of fleet vehicles do you service?",
        answer:
          "We service all light and medium-duty fleet vehicles: cars, vans, pickups, diesel trucks, service bodies, and utility vehicles. If you have specialized equipment, call us to discuss your specific needs.",
      },
    ],
    relatedServices: ["oil-change-maintenance", "diesel-repair-diagnostics", "brake-service-repair", "general-auto-repair"],
  },

  "welding-fabrication": {
    slug: "welding-fabrication",
    title: "Welding & Fabrication",
    category: "specialty",
    metaTitle: "Welding & Fabrication in Chesterville, ON | Evan's Performance",
    metaDescription:
      "Automotive welding and fabrication in Chesterville, Ontario. Exhaust fabrication, rust repair, frame repair, custom brackets, bumpers & more. MIG, TIG & stick welding. Serving SD&G.",
    h1: "Welding & Fabrication Services",
    intro:
      "Quality welding is essential for automotive repair, restoration, and custom work. Evan's Performance offers professional welding and fabrication services as part of our comprehensive shop capabilities. From exhaust repairs and rust patches to custom bumper fabrication and frame reinforcement, our welding skills support every other service we offer. Whether it's a simple bracket repair or a complex custom fabrication project, we have the equipment and skills to get it done right.",
    benefits: [
      {
        title: "Multiple Welding Processes",
        description:
          "We're equipped with MIG, TIG, and stick welding capability to handle different materials and applications. Thin body panels require different techniques than heavy frame members, and we have the right equipment for each job.",
      },
      {
        title: "Automotive-Specific Expertise",
        description:
          "Welding on vehicles requires specific knowledge — heat management to prevent warping, proper joint preparation, and understanding of vehicle structure. Our welds are strong, clean, and won't cause collateral damage.",
      },
      {
        title: "Fabrication & Problem-Solving",
        description:
          "When an off-the-shelf part doesn't exist or doesn't fit, fabrication fills the gap. Custom brackets, mounts, supports, and repairs are all part of our capability. We solve problems with metal.",
      },
      {
        title: "Supports Our Other Services",
        description:
          "Our welding capability enhances every other service we offer — exhaust fabrication, rust repair for restorations, frame reinforcement for performance builds, and structural repairs for general maintenance.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Assessment & Planning",
        description:
          "We evaluate what needs to be fabricated or repaired, determine the best approach, and discuss material options and expected results with you.",
      },
      {
        step: 2,
        title: "Preparation",
        description:
          "Proper preparation is critical for quality welds. We clean, grind, and fit all pieces properly before welding. On vehicles, we protect surrounding components from heat and spatter.",
      },
      {
        step: 3,
        title: "Welding & Fabrication",
        description:
          "Using the appropriate welding process and technique for the application, we complete the work to our standards — strong, clean welds with full penetration.",
      },
      {
        step: 4,
        title: "Finishing",
        description:
          "Welds are ground smooth where appearance matters, treated for corrosion protection, and painted or coated as needed. The finished product is both functional and presentable.",
      },
    ],
    commonIssues: [
      {
        issue: "Exhaust Fabrication & Repair",
        description:
          "Custom exhaust sections, header repairs, turbo manifold welding, and patch repairs on corroded exhaust systems. Our exhaust welding handles both steel and stainless steel applications.",
      },
      {
        issue: "Rust & Structural Repair",
        description:
          "Rusted floor pans, rocker panels, frame sections, and body panels can be repaired by cutting out rotten metal and welding in new material. Essential for both restorations and keeping daily drivers safe.",
      },
      {
        issue: "Custom Bumper & Brush Guard Fabrication",
        description:
          "Custom front bumpers, rear bumpers, and brush guards for trucks and off-road vehicles. We design and build to your specifications using appropriate materials and hardware.",
      },
      {
        issue: "Frame & Structural Reinforcement",
        description:
          "Performance builds, lifted trucks, and heavy-use vehicles sometimes need frame reinforcement. We add gussets, box sections, and crossmembers to strengthen the structure.",
      },
      {
        issue: "Broken Mounts & Brackets",
        description:
          "Engine mounts, transmission crossmembers, control arm brackets, and accessory mounts can crack or break. We repair or fabricate replacement brackets to restore proper function.",
      },
      {
        issue: "Trailer & Hitch Fabrication",
        description:
          "Custom trailer repairs, hitch installations, and utility trailer modifications. We build and repair trailer frames, hitch mounts, and towing accessories.",
      },
    ],
    faqs: [
      {
        question: "What types of welding do you do?",
        answer:
          "We offer MIG, TIG, and stick welding for automotive and light fabrication applications. MIG is our most-used process for general automotive work, while TIG is used for precision work like aluminum and thin materials.",
      },
      {
        question: "Can you weld aluminum?",
        answer:
          "Yes, we have TIG welding capability for aluminum repairs and fabrication. Aluminum requires different techniques and filler materials than steel, and we handle it properly.",
      },
      {
        question: "Do you do mobile welding?",
        answer:
          "We primarily work in our shop where we have the best equipment and conditions. For situations where a vehicle can't be transported, call us to discuss — we may be able to accommodate on-site work depending on the job.",
      },
      {
        question: "Can you build custom brackets or mounts?",
        answer:
          "Absolutely — custom fabrication is one of our strengths. Whether you need a one-off mounting bracket, a custom skid plate, or a specialized accessory mount, we can design and build it.",
      },
    ],
    relatedServices: ["exhaust-systems", "vehicle-restoration", "custom-paint-bodywork", "suspension-steering"],
  },
};

export const serviceCategories = {
  diesel: {
    name: "Diesel & Performance",
    description: "Specialized diesel repair, diagnostics, and performance upgrades",
    services: [
      "diesel-repair-diagnostics",
      "powerstroke-performance",
      "exhaust-systems",
    ],
  },
  repair: {
    name: "Auto Repair & Maintenance",
    description: "Complete mechanical repair and maintenance for all makes and models",
    services: [
      "general-auto-repair",
      "brake-service-repair",
      "suspension-steering",
      "engine-diagnostics-repair",
      "transmission-service",
      "oil-change-maintenance",
      "electrical-wiring",
    ],
  },
  specialty: {
    name: "Paint, Restoration & Specialty",
    description: "Custom paint, vehicle restoration, fabrication, and specialty services",
    services: [
      "custom-paint-bodywork",
      "vehicle-restoration",
      "pre-purchase-inspections",
      "fleet-maintenance",
      "welding-fabrication",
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
  category: "diesel" | "repair" | "specialty"
): ServiceData[] {
  return serviceCategories[category].services
    .map((slug) => services[slug])
    .filter(Boolean);
}
