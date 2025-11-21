import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutPage() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1728306816885-efc76927f416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBvcmNoYXJkJTIwdHJlZXN8ZW58MXx8fHwxNzYzNjMwNjI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "广阔的脐橙果园",
    },
    {
      url: "https://images.unsplash.com/photo-1654082975944-2dcf04039320?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmcnVpdCUyMHRyZWV8ZW58MXx8fHwxNzYzNjMwNjI3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "挂满果实的橙树",
    },
    {
      url: "https://images.unsplash.com/photo-1652010570939-6f8b53410331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmYXJtJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2MzYzMDYyOHww&ixlib=rb-4.1.0&q=80&w=1080",
      caption: "美丽的果园风光",
    },
  ];

  const timeline = [
    { year: "1996", event: "果园创立", description: "开始种植第一批脐橙树" },
    { year: "2005", event: "规模扩大", description: "果园面积扩展至50亩" },
    { year: "2015", event: "品质认证", description: "获得绿色食品认证" },
    { year: "2020", event: "电商起步", description: "开启线上销售渠道" },
    { year: "2025", event: "品牌升级", description: "打造高端果品品牌" },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-gray-900">我们的果园</h1>
          <p className="mx-auto max-w-2xl text-gray-600">
            位于江西赣州兴国，我们的家族果园已有30年种植历史。这里阳光充足，雨水适宜，土壤肥沃，是种植脐橙的理想之地。
          </p>
        </div>

        {/* Carousel */}
        <div className="mb-16">
          <Carousel className="mx-auto max-w-4xl">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <Card>
                      <CardContent className="flex aspect-video items-center justify-center p-0">
                        <div className="relative h-full w-full">
                          <ImageWithFallback
                            src={image.url}
                            alt={image.caption}
                            className="h-full w-full rounded-lg object-cover"
                          />
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                            <p className="text-white">{image.caption}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {/* Story */}
        <div className="mb-16 grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-gray-900">家族果园的故事</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                我们的果园始建于1996年，由爷爷一手创立。那时候，赣南脐橙还不为人所知，但爷爷坚信这片土地一定能种出最好的橙子。
              </p>
              <p>
                三十年来，我们始终坚持传统种植方法，不使用膨大剂等化学添加剂，让每一颗脐橙都自然成熟。我们深信，只有用心对待每一棵果树，才能收获最甜美的果实。
              </p>
              <p>
                如今，果园已传承到第三代。我们在保持传统的同时，也引入了现代化的管理方式，让更多人能品尝到正宗的赣南脐橙。
              </p>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1756361946589-f31dfdca8165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMG9yYW5nZSUyMGZydWl0JTIwY2xvc2V1cHxlbnwxfHx8fDE3NjM2MzA2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Fresh Oranges"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="rounded-xl bg-gray-50 p-8">
          <h2 className="mb-12 text-center text-gray-900">发展历程</h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 hidden h-full w-px bg-[#FF8A00] md:left-1/2 md:block" />
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="inline-block rounded-xl bg-white p-6 shadow-sm">
                      <div className="mb-2 text-[#FF8A00]">{item.year}</div>
                      <h3 className="mb-2 text-gray-900">{item.event}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Dot */}
                  <div className="absolute left-0 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-[#FF8A00] md:left-1/2 md:block" />
                  
                  {/* Spacer */}
                  <div className="hidden flex-1 md:block" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mt-16">
          <h2 className="mb-12 text-center text-gray-900">我们的承诺</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border bg-white p-8 text-center">
              <div className="mb-4 text-4xl">🌱</div>
              <h3 className="mb-2 text-gray-900">天然种植</h3>
              <p className="text-gray-600">
                不使用膨大剂等化学添加剂，让果实自然成熟
              </p>
            </div>
            <div className="rounded-xl border bg-white p-8 text-center">
              <div className="mb-4 text-4xl">🍊</div>
              <h3 className="mb-2 text-gray-900">新鲜直发</h3>
              <p className="text-gray-600">
                当天采摘，当天发货，顺丰冷链直达
              </p>
            </div>
            <div className="rounded-xl border bg-white p-8 text-center">
              <div className="mb-4 text-4xl">❤️</div>
              <h3 className="mb-2 text-gray-900">用心服务</h3>
              <p className="text-gray-600">
                客户满意是我们最大的追求，品质问题无条件退换
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
