# Local Service Business Website Template

## Overview

A configuration-driven Next.js template for generating 70+ page websites for local service businesses (HVAC, Plumbing, Electrical, Auto Repair).

**Workflow:** Customer fills Google Form → You paste JSON → `npm run setup:paste` → Deploy

---

## Architecture

```
site.config.ts          ← Single config file (questionnaire output)
    ↓
templates/industries/   ← Pre-built content per industry
    ├── hvac/
    ├── plumbing/
    ├── electrical/
    └── auto-repair/
    ↓
scripts/generators/     ← Scripts that build data files
    ├── generate-services.ts
    ├── generate-locations.ts
    └── generate-location-services.ts
    ↓
src/data/               ← Generated output (services.ts, locations.ts, etc.)
```

---

## Master Configuration Schema

**File:** `site.config.ts`

```typescript
export interface SiteConfig {
  // ========== BUSINESS IDENTITY ==========
  business: {
    name: string;                    // "Alpine Air Heating and Cooling"
    shortName: string;               // "Alpine Air"
    tagline: string;                 // "Your Local Comfort Experts"
    industry: IndustryType;          // "hvac" | "plumbing" | "electrical" | "auto-repair"
    yearEstablished?: number;        // 2020
  };

  // ========== CONTACT INFO ==========
  contact: {
    phone: string;                   // "(613) 363-9011"
    emergencyPhone?: string;         // Same or different
    email: string;                   // "info@alpineair.ca"
    website: string;                 // "https://alpineair.ca"
  };

  // ========== LOCATION ==========
  address: {
    street?: string;                 // "123 Main St" (optional for privacy)
    city: string;                    // "Williamsburg"
    province: string;                // "ON"
    postalCode?: string;             // "K0C 2H0"
    country: string;                 // "Canada"
  };

  coordinates: {
    latitude: number;                // 44.9833
    longitude: number;               // -75.2167
  };

  // ========== BUSINESS HOURS ==========
  hours: {
    weekday: { open: string; close: string };  // "08:00", "18:00"
    saturday?: { open: string; close: string };
    sunday?: { open: string; close: string } | "closed";
    emergencyAvailable: boolean;
  };

  // ========== SERVICE AREAS ==========
  serviceAreas: {
    regions: {
      name: string;                  // "North Dundas"
      primary: string[];             // ["Winchester", "Chesterville", "Mountain", "South Mountain"]
      secondary: string[];           // ["Inkerman", "Hallville", "Morewood", ...]
    }[];
  };

  // ========== SERVICES (select from industry template) ==========
  services: {
    priority: string[];              // Top 6 services for location-specific pages
    enabled: string[];               // All services to show (from industry template)
    disabled?: string[];             // Services to hide from template
  };

  // ========== BRAND COLORS ==========
  theme: {
    primaryColor: string;            // "#1a5f3c" (brand green)
    primaryName: string;             // "alpine-green" (CSS variable name)
    secondaryColor?: string;         // "#f5f0e6" (cream)
    secondaryName?: string;          // "alpine-cream"
  };

  // ========== SOCIAL & REVIEWS ==========
  social: {
    facebook?: string;
    google?: string;
    yelp?: string;
    instagram?: string;
  };

  reviews: {
    averageRating: number;           // 4.9
    reviewCount: number;             // 47
  };

  // ========== SEO ==========
  seo: {
    defaultTitle: string;            // "Alpine Air | HVAC Services in North & South Dundas"
    titleTemplate: string;           // "%s | Alpine Air Heating & Cooling"
    defaultDescription: string;      // "Professional heating and cooling..."
  };

  // ========== TESTIMONIALS ==========
  testimonials: {
    name: string;
    location: string;
    service: string;
    rating: number;
    text: string;
  }[];
}

type IndustryType = "hvac" | "plumbing" | "electrical" | "auto-repair";
```

---

## Industry Templates

### Directory Structure

```
templates/industries/hvac/
├── services.ts          # 12-15 service definitions
├── keywords.ts          # Industry keywords & terms
├── schema-type.ts       # "HVACBusiness"
├── faq-templates.ts     # Common Q&A patterns
└── location-intros.ts   # Intro paragraph templates
```

### Schema Type Mapping

```typescript
export const industrySchemaTypes = {
  hvac: "HVACBusiness",
  plumbing: "Plumber",
  electrical: "Electrician",
  "auto-repair": "AutoRepair",
};
```

---

## All Industry Services

### 1. HVAC (HVACBusiness) - 13 Services

| Service | Slug | Category |
|---------|------|----------|
| Furnace Repair | furnace-repair | heating |
| Furnace Installation | furnace-installation | heating |
| Furnace Maintenance | furnace-maintenance | heating |
| Heat Pumps | heat-pumps | heating |
| Boiler Services | boiler-services | heating |
| AC Installation | ac-installation | cooling |
| AC Repair | ac-repair | cooling |
| AC Maintenance | ac-maintenance | cooling |
| Ductless Mini-Splits | ductless-mini-splits | cooling |
| Indoor Air Quality | indoor-air-quality | other |
| Duct Cleaning | duct-cleaning | other |
| Thermostat Installation | thermostat-installation | other |
| Maintenance Plans | maintenance-plans | other |

### 2. Plumbing (Plumber) - 14 Services

| Service | Slug | Category |
|---------|------|----------|
| Drain Cleaning | drain-cleaning | drains |
| Sewer Line Repair | sewer-line-repair | drains |
| Pipe Repair | pipe-repair | pipes |
| Pipe Replacement | pipe-replacement | pipes |
| Leak Detection | leak-detection | pipes |
| Water Heater Repair | water-heater-repair | water-heater |
| Water Heater Installation | water-heater-installation | water-heater |
| Tankless Water Heater | tankless-water-heater | water-heater |
| Fixture Installation | fixture-installation | fixtures |
| Toilet Repair | toilet-repair | fixtures |
| Faucet Repair | faucet-repair | fixtures |
| Sump Pump | sump-pump | other |
| Water Filtration | water-filtration | other |
| Emergency Plumbing | emergency-plumbing | emergency |

### 3. Electrical (Electrician) - 14 Services

| Service | Slug | Category |
|---------|------|----------|
| Panel Upgrades | panel-upgrades | panels |
| Circuit Breaker Repair | circuit-breaker-repair | panels |
| Electrical Wiring | electrical-wiring | wiring |
| Rewiring | rewiring | wiring |
| Outlet Installation | outlet-installation | fixtures |
| Switch Installation | switch-installation | fixtures |
| Lighting Installation | lighting-installation | lighting |
| Recessed Lighting | recessed-lighting | lighting |
| Ceiling Fan Installation | ceiling-fan-installation | fixtures |
| Generator Installation | generator-installation | generators |
| EV Charger Installation | ev-charger-installation | specialty |
| Smoke Detector Install | smoke-detector-installation | safety |
| Electrical Troubleshooting | electrical-troubleshooting | emergency |
| Emergency Electrical | emergency-electrical | emergency |

### 4. Auto Repair (AutoRepair) - 15 Services

| Service | Slug | Category |
|---------|------|----------|
| Oil Change | oil-change | maintenance |
| Brake Service | brake-service | brakes |
| Brake Repair | brake-repair | brakes |
| Engine Repair | engine-repair | engine |
| Engine Diagnostics | engine-diagnostics | engine |
| Transmission Repair | transmission-repair | transmission |
| Transmission Service | transmission-service | transmission |
| AC Service | auto-ac-service | climate |
| Heating Service | auto-heating-service | climate |
| Tire Service | tire-service | tires |
| Tire Rotation | tire-rotation | tires |
| Wheel Alignment | wheel-alignment | tires |
| Battery Service | battery-service | electrical |
| Alternator Repair | alternator-repair | electrical |
| Safety Inspection | safety-inspection | inspection |

---

## Location Content Templates

```typescript
// templates/locations/intro-templates.ts
export const locationIntroTemplates = {
  primary: [
    "{{businessName}} proudly serves {{locationName}} and the surrounding {{regionName}} community with comprehensive {{industryNoun}} services. As a locally-owned company, we understand the unique {{climatePhrase}} of {{areaName}} and provide solutions designed for {{climateNeeds}}.",
    "When {{locationName}} residents need reliable {{industryNoun}} service, {{businessName}} delivers. Our certified technicians provide {{serviceTypes}} throughout {{regionName}}, with same-day service available for most calls.",
  ],
  secondary: [
    "{{businessName}} provides professional {{industryNoun}} services to {{locationName}} and the {{regionName}} area. This {{communityType}} community deserves reliable service from technicians who respond quickly.",
  ],
};
```

---

## Client Onboarding Form

### Form Sections

**Section 1: Business Info**
- Business name (full)
- Business name (short/display)
- Industry: [ ] HVAC [ ] Plumbing [ ] Electrical [ ] Auto Repair
- Year established
- Tagline (optional)

**Section 2: Contact**
- Phone number
- Emergency phone (if different)
- Email
- Website URL

**Section 3: Location**
- City/Town based in
- Province/State
- Country
- Street address (optional)
- Postal/ZIP code (optional)

**Section 4: Service Areas**
- Region 1 name (e.g., "North County")
- Region 1 - Main towns (comma-separated)
- Region 1 - Secondary towns (comma-separated)
- Region 2 (optional)

**Section 5: Services**
- Checkboxes based on industry selected
- Top 6 priority services (for dedicated location pages)

**Section 6: Branding**
- Primary brand color (hex code)
- Brand color name (e.g., "alpine-green")
- Secondary color (optional)

**Section 7: Reviews**
- Average Google/Yelp rating
- Total review count

**Section 8: Testimonials** (8-12 entries)
- Customer name
- Location
- Service type
- Rating (1-5)
- Review text

---

## CLI Workflow

```bash
# 1. Clone template
git clone https://github.com/your-org/local-service-template.git new-client
cd new-client

# 2. Paste customer data
npm run setup:paste
# Opens editor or prompts: "Paste customer JSON data:"
# You paste the form response JSON

# 3. Generator runs automatically
# ✓ Validating configuration...
# ✓ Generating site constants...
# ✓ Generating 13 service pages...
# ✓ Generating 19 location pages...
# ✓ Generating 24 location-service pages...
# ✓ Generating theme CSS...
# ✓ Generating navigation...
#
# ✅ Site setup complete!
# Total pages: 70

# 4. Build and preview
npm run build && npm run start

# 5. Deploy
npm run deploy
```

---

## Files to Create

| File | Purpose |
|------|---------|
| `site.config.ts` | Master configuration (questionnaire output) |
| `templates/industries/hvac/` | HVAC service templates |
| `templates/industries/plumbing/` | Plumbing service templates |
| `templates/industries/electrical/` | Electrical service templates |
| `templates/industries/auto-repair/` | Auto repair service templates |
| `templates/locations/` | Location content templates |
| `scripts/setup-site.ts` | Main setup generator |
| `scripts/generators/*.ts` | Individual generators |
| `scripts/questionnaire.ts` | Interactive questionnaire CLI |
| `scripts/parse-form-response.ts` | Form JSON to config parser |

---

## Implementation Order

### Phase A: Foundation
1. Create `site.config.ts` interface and types
2. Create `templates/` directory structure
3. Extract HVAC content from Alpine Air into templates
4. Build basic generator scripts

### Phase B: Core Generators
5. `generate-services.ts` - Service pages from templates
6. `generate-locations.ts` - Location pages from config
7. `generate-location-services.ts` - Combined pages
8. `generate-theme.ts` - CSS color variables
9. `generate-site-constants.ts` - Contact info, SEO
10. `generate-navigation.ts` - Menu structure

### Phase C: All Industries
11. Build Plumbing templates (14 services)
12. Build Electrical templates (14 services)
13. Build Auto Repair templates (15 services)

### Phase D: Automation
14. Create form parser script
15. Build `npm run setup:paste` command
16. Test full workflow with Alpine Air data
17. Create sample form (Google Form template)

### Phase E: Documentation
18. README with setup instructions
19. Example site.config.ts files per industry
20. Deployment guide (Vercel, Netlify)

---

## Success Criteria

- [ ] Clone repo and run setup in < 30 minutes
- [ ] Generated site has 50+ static pages
- [ ] All SEO schemas correct for industry
- [ ] Theme colors applied throughout
- [ ] No hardcoded business names in codebase
- [ ] Build passes with zero errors
- [ ] Works for all 4 initial industries

---

## Reference: Alpine Air Structure

The template is based on the Alpine Air HVAC site structure:

- **13 service pages** with full content
- **19 location pages** (8 primary + 11 secondary)
- **24 location-service combo pages** (6 priority services × 4 primary locations)
- **SEO schemas**: LocalBusinessSchema, ServiceSchema, FAQSchema, BreadcrumbSchema, ReviewSchema
- **Total: ~70 static pages**
