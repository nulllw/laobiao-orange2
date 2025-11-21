import { Badge } from "./ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductPageProps {
  onNavigate: (page: string) => void;
}

export function ProductPage({ onNavigate }: ProductPageProps) {
  const features = [
    { label: "甜度", value: "13-15°" },
    { label: "果径", value: "75-85mm" },
    { label: "水分", value: "≥85%" },
    { label: "膨大剂", value: "无添加" },
  ];

  const comparisons = [
    { feature: "甜度", gannan: "13-15°", normal: "10-12°" },
    { feature: "果肉", gannan: "紧实多汁", normal: "较松散" },
    { feature: "果皮", gannan: "薄易剥", normal: "较厚" },
    { feature: "口感", gannan: "清甜爽口", normal: "酸甜适中" },
    { feature: "膨大剂", gannan: "无添加", normal: "可能使用" },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Product Hero */}
        <div className="mb-16 grid gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1719934665231-d3406b58c692?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBmcnVpdCUyMHNsaWNlZHxlbnwxfHx8fDE3NjM2MzA2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Orange Slices"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <Badge className="mb-4 w-fit bg-[#3A7D44]">国家地理标志产品</Badge>
            <h1 className="mb-6 text-gray-900">赣南脐橙</h1>
            <p className="mb-8 text-gray-600">
              赣南脐橙，江西省赣州市特产，中国国家地理标志产品。赣南脐橙果大形正，橙红鲜艳，光洁美观，可食率达85%，肉质脆嫩、化渣，风味浓甜芳香，含果汁55%以上。
            </p>
            <Button
              onClick={() => onNavigate("order")}
              size="lg"
              className="w-fit rounded-xl bg-[#FF8A00] hover:bg-[#FF8A00]/90"
            >
              立即购买
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-16">
          <h2 className="mb-8 text-center text-gray-900">产品特性</h2>
          <div className="grid gap-6 md:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.label}
                className="rounded-xl border bg-white p-6 text-center"
              >
                <div className="mb-2 text-gray-600">{feature.label}</div>
                <div className="text-[#FF8A00]">{feature.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparison Section */}
        <div className="rounded-xl bg-gray-50 p-8">
          <h2 className="mb-8 text-center text-gray-900">赣南脐橙 vs 普通橙</h2>
          <div className="overflow-hidden rounded-xl bg-white shadow-sm">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-gray-900">特征</th>
                  <th className="px-6 py-4 text-center text-[#FF8A00]">
                    赣南脐橙
                  </th>
                  <th className="px-6 py-4 text-center text-gray-600">
                    普通橙子
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {comparisons.map((item) => (
                  <tr key={item.feature}>
                    <td className="px-6 py-4 text-gray-900">{item.feature}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-[#3A7D44]" />
                        <span className="text-gray-900">{item.gannan}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <XCircle className="h-5 w-5 text-gray-400" />
                        <span className="text-gray-600">{item.normal}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quality Assurance */}
        <div className="mt-16 text-center">
          <div className="mx-auto max-w-3xl rounded-xl bg-gradient-to-r from-[#FF8A00] to-[#FF9F2E] p-8 text-white">
            <h3 className="mb-4 text-white">品质保证</h3>
            <p className="mb-6 text-white/90">
              我们承诺：所有脐橙均来自自家果园，不使用膨大剂等化学添加剂，自然成熟后采摘，顺丰冷链直发，确保新鲜到家。
            </p>
            <Button
              onClick={() => onNavigate("order")}
              variant="secondary"
              size="lg"
              className="rounded-xl"
            >
              立即订购
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
