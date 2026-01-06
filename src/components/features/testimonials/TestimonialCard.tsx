import { Star, Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";

interface TestimonialCardProps {
  customerName: string;
  location?: string;
  rating: number;
  reviewText: string;
  source?: string;
}

export function TestimonialCard({
  customerName,
  location,
  rating,
  reviewText,
  source,
}: TestimonialCardProps) {
  return (
    <Card variant="bordered" className="h-full">
      <CardContent className="p-6 h-full flex flex-col">
        <Quote className="w-8 h-8 text-alpine-green-200 mb-4" />

        {/* Stars */}
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-5 h-5 ${
                i < rating
                  ? "text-yellow-400 fill-yellow-400"
                  : "text-gray-300"
              }`}
            />
          ))}
        </div>

        {/* Review Text */}
        <p className="text-gray-700 mb-4 flex-1 italic">&ldquo;{reviewText}&rdquo;</p>

        {/* Customer Info */}
        <div className="border-t border-gray-100 pt-4">
          <p className="font-semibold text-gray-900">{customerName}</p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            {location && <span>{location}</span>}
            {location && source && <span>•</span>}
            {source && (
              <span className="capitalize">
                {source === "google" ? "Google Review" : source}
              </span>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
