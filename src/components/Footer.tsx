import { MessageCircle, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8A00]">
                <span className="text-white">🍊</span>
              </div>
              <span className="text-lg text-[#FF8A00]">赣南脐橙</span>
            </div>
            <p className="text-gray-600">
              来自赣州兴国的新鲜脐橙
              <br />
              30年种植经验，品质保证
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-gray-900">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-600 transition-colors hover:text-[#FF8A00]">
                  产品介绍
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 transition-colors hover:text-[#FF8A00]">
                  关于果园
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 transition-colors hover:text-[#FF8A00]">
                  立即下单
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-gray-900">联系方式</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-600">
                <Phone className="h-4 w-4 text-[#3A7D44]" />
                <span>138-xxxx-xxxx</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <MessageCircle className="h-4 w-4 text-[#3A7D44]" />
                <span>微信：gannan-orange</span>
              </li>
              <li className="flex items-center gap-2 text-gray-600">
                <MapPin className="h-4 w-4 text-[#3A7D44]" />
                <span>江西赣州·兴国</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 text-center text-gray-500">
          <p>© 2025 赣南脐橙. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
}
