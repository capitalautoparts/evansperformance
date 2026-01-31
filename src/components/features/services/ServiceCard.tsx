import Link from "next/link";
import { ArrowRight, Flame, Snowflake, Wind, Wrench, Thermometer, Fan } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Flame, Snowflake, Wind, Wrench, Thermometer, Fan,
};

interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  icon?: string;
  category?: "diesel" | "repair" | "specialty";
}

export function ServiceCard({
  title, description, href, icon = "Wrench", category = "repair",
}: ServiceCardProps) {
  const IconComponent = iconMap[icon] || Wrench;

  return (
    <Card variant="elevated" padding="none" className="group h-full border-2 border-transparent hover:border-evans-red-500 transition-all duration-200">
      <Link href={href} className="block h-full">
        <CardContent className="p-6 h-full flex flex-col">
          <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 bg-evans-dark-900 text-white group-hover:bg-evans-red-500 transition-colors">
            <IconComponent className="w-7 h-7" />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-evans-red-500 transition-colors">
            {title}
          </h3>

          <p className="text-gray-600 mb-4 flex-1">{description}</p>

          <div className="flex items-center text-evans-red-500 font-semibold">
            Learn More
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
