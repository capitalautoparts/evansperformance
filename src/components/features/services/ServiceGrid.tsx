import { ServiceCard } from "./ServiceCard";

interface Service {
  title: string;
  description: string;
  href: string;
  icon?: string;
  category?: "diesel" | "repair" | "specialty";
}

interface ServiceGridProps {
  services: Service[];
  columns?: 2 | 3 | 4;
}

export function ServiceGrid({ services, columns = 3 }: ServiceGridProps) {
  return (
    <div
      className={`grid gap-6 ${
        columns === 2
          ? "md:grid-cols-2"
          : columns === 3
          ? "md:grid-cols-2 lg:grid-cols-3"
          : "md:grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {services.map((service) => (
        <ServiceCard key={service.href} {...service} />
      ))}
    </div>
  );
}
