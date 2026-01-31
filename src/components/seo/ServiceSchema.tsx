import { JsonLd } from "./JsonLd";
import { siteConfig } from "@/lib/constants/site";

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
  areaServed?: string[];
}

export function ServiceSchema({
  name,
  description,
  url,
  image,
  areaServed = ["North Dundas", "South Dundas", "North Stormont", "South Stormont", "North Glengarry", "South Glengarry", "Russell Township"],
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${siteConfig.url}${url}`,
    image: image || `${siteConfig.url}/images/services/${name.toLowerCase().replace(/\s+/g, "-")}.jpg`,
    provider: {
      "@type": "AutoRepair",
      "@id": `${siteConfig.url}#business`,
      name: siteConfig.name,
      telephone: siteConfig.phone,
    },
    areaServed: areaServed.map((area) => ({
      "@type": "AdministrativeArea",
      name: `${area}, Ontario, Canada`,
    })),
    serviceType: "Auto Repair",
  };

  return <JsonLd data={schema} />;
}
