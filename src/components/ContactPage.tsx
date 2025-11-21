import { Card, CardContent } from "./ui/card";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function ContactPage() {
  const contactMethods = [
    {
      icon: Phone,
      title: "联系电话",
      content: "138-xxxx-xxxx",
      description: "工作时间内随时拨打",
    },
    {
      icon: MessageCircle,
      title: "微信咨询",
      content: "gannan-orange",
      description: "添加微信，实时沟通",
    },
    {
      icon: MapPin,
      title: "果园地址",
      content: "江西省赣州市兴国县",
      description: "欢迎实地参观考察",
    },
    {
      icon: Clock,
      title: "工作时间",
      content: "周一至周日 8:00-20:00",
      description: "全年无休为您服务",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 text-gray-900">联系我们</h1>
          <p className="mx-auto max-w-2xl text-gray-600">
            如有任何问题或需求，欢迎随时与我们联系。我们将竭诚为您服务。
          </p>
        </div>

        {/* Contact Methods */}
        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {contactMethods.map((method) => (
            <Card key={method.title} className="text-center">
              <CardContent className="pt-6">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF8A00]/10">
                    <method.icon className="h-8 w-8 text-[#FF8A00]" />
                  </div>
                </div>
                <h3 className="mb-2 text-gray-900">{method.title}</h3>
                <div className="mb-2 text-[#FF8A00]">{method.content}</div>
                <p className="text-gray-600">{method.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* QR Code Section */}
        <div className="mb-16">
          <Card className="overflow-hidden">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="flex flex-col justify-center p-8">
                <h2 className="mb-4 text-gray-900">扫码添加微信</h2>
                <p className="mb-6 text-gray-600">
                  扫描右侧二维码添加我们的微信，您可以：
                </p>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-[#3A7D44]">✓</span>
                    <span>实时咨询产品信息和价格</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-[#3A7D44]">✓</span>
                    <span>了解最新的采摘动态</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-[#3A7D44]">✓</span>
                    <span>查看果园实拍照片和视频</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-[#3A7D44]">✓</span>
                    <span>享受老客户专属优惠</span>
                  </li>
                </ul>
              </div>
              <div className="flex items-center justify-center bg-gray-50 p-8">
                <div className="text-center">
                  <div className="mb-4 flex h-64 w-64 items-center justify-center rounded-xl bg-white shadow-lg">
                    {/* QR Code Placeholder */}
                    <div className="text-gray-400">
                      <svg
                        className="h-48 w-48"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <rect x="3" y="3" width="8" height="8" rx="1" />
                        <rect x="13" y="3" width="8" height="8" rx="1" />
                        <rect x="3" y="13" width="8" height="8" rx="1" />
                        <rect x="15" y="15" width="2" height="2" />
                        <rect x="18" y="15" width="2" height="2" />
                        <rect x="15" y="18" width="2" height="2" />
                        <rect x="18" y="18" width="2" height="2" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-gray-600">微信扫码添加好友</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Map Section */}
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-gray-900">果园位置</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                我们的果园位于江西省赣州市兴国县，这里是赣南脐橙的核心产区之一。得天独厚的自然条件，孕育出品质优良的脐橙。
              </p>
              <p>
                如果您想实地参观果园，欢迎提前与我们联系预约。采摘季节（11月-次年2月），我们也提供采摘体验服务。
              </p>
              <div className="rounded-xl bg-orange-50 p-4">
                <h4 className="mb-2 text-gray-900">交通指引</h4>
                <p>
                  导航搜索"兴国县脐橙基地"，或添加微信获取详细地址和路线。
                </p>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-xl">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1652010570939-6f8b53410331?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXRydXMlMjBmYXJtJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc2MzYzMDYyOHww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Farm Location"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <h2 className="mb-8 text-center text-gray-900">常见问题</h2>
          <div className="mx-auto max-w-3xl space-y-4">
            <Card>
              <CardContent className="p-6">
                <h4 className="mb-2 text-gray-900">如何下单？</h4>
                <p className="text-gray-600">
                  您可以通过网站下单页面提交订单，或直接添加微信联系我们下单。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="mb-2 text-gray-900">发货时间是？</h4>
                <p className="text-gray-600">
                  确认订单后，我们会在1-2天内采摘并发货，采用顺丰冷链配送，一般2-3天送达。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="mb-2 text-gray-900">质量有保证吗？</h4>
                <p className="text-gray-600">
                  我们承诺所有脐橙均为自家果园种植，如有质量问题，支持无条件退换货。
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h4 className="mb-2 text-gray-900">支持哪些支付方式？</h4>
                <p className="text-gray-600">
                  支持微信支付、支付宝转账，也可以货到付款（需提前沟通）。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
