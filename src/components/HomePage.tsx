import { Button } from "./ui/button";
import { ProductCard } from "./ProductCard";
import { Leaf, Droplets, Sun } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const products = [
    {
      title: "精选大果",
      description: "果径75-85mm，个大饱满",
      price: "¥98/5斤",
      image: "https://images.unsplash.com/photo-1756361946589-f31dfdca8165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yYW5nZSUyMGZydWl0JTIwY2xvc2V1cHxlbnwxfHx8fDE3NjM2MzA2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "精品特级果",
      description: "果径85mm+，皮薄汁多",
      price: "¥128/5斤",
      image: "https://images.unsplash.com/photo-1654082975944-2dcf04039320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmcnVpdCUyMHRyZWV8ZW58MXx8fHwxNzYzNjMwNjI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "精品礼盒装",
      description: "高端礼盒，送礼佳品",
      price: "¥268/10斤",
      image: "https://images.unsplash.com/photo-1603481840330-daf9a25d2c10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmcnVpdCUyMGJhc2tldHxlbnwxfHx8fDE3NjM2MzA2Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const features = [
    {
      icon: Leaf,
      title: "新鲜采摘",
      description: "当天采摘，当天发货",
    },
    {
      icon: Droplets,
      title: "皮薄汁多",
      description: "水分充足，甜度13-15°",
    },
    {
      icon: Sun,
      title: "天然成熟",
      description: "自然生长，无膨大剂",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1728306816885-efc76927f416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBvcmNoYXJkJTIwdHJlZXN8ZW58MXx8fHwxNzYzNjMwNjI3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Orange Orchard"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white sm:px-6 lg:px-8">
            <h1 className="mb-4 text-white">赣南脐橙，来自家乡的甜</h1>
            <p className="mb-8 text-xl text-white/90">
              自家果园直发，新鲜多汁
            </p>
            <Button
              onClick={() => onNavigate("order")}
              size="lg"
              className="rounded-xl bg-[#FF8A00] px-8 py-6 hover:bg-[#FF8A00]/90"
            >
              立即购买
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col items-center rounded-xl bg-white p-8 text-center shadow-sm"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#3A7D44]/10">
                  <feature.icon className="h-8 w-8 text-[#3A7D44]" />
                </div>
                <h3 className="mb-2 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-gray-900">精选产品</h2>
            <p className="text-gray-600">多种规格可选，满足不同需求</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.title}
                {...product}
                onOrder={() => onNavigate("order")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#FF8A00] py-16 text-white">
        <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-white">品尝正宗赣南脐橙</h2>
          <p className="mb-8 text-xl text-white/90">
            30年种植经验，只为这一口甜
          </p>
          <Button
            onClick={() => onNavigate("order")}
            size="lg"
            variant="secondary"
            className="rounded-xl px-8 py-6"
          >
            立即下单
          </Button>
        </div>
      </section>
    </div>
  );
}
