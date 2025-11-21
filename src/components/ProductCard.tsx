import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductCardProps {
  title: string;
  description: string;
  price: string;
  image: string;
  onOrder: () => void;
}

export function ProductCard({
  title,
  description,
  price,
  image,
  onOrder,
}: ProductCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      <div className="aspect-square overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="mb-2 text-gray-900">{title}</h3>
        <p className="mb-4 text-gray-600">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-[#FF8A00]">{price}</span>
          <Button
            onClick={onOrder}
            className="rounded-xl bg-[#FF8A00] hover:bg-[#FF8A00]/90"
          >
            立即购买
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
