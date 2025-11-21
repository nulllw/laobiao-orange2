import { Menu, Home, Package, TreePine, ShoppingCart, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "./ui/sheet";

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const navItems = [
    { label: "首页", value: "home", icon: Home },
    { label: "产品介绍", value: "product", icon: Package },
    { label: "关于果园", value: "about", icon: TreePine },
    { label: "立即下单", value: "order", icon: ShoppingCart },
    { label: "联系我们", value: "contact", icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => onNavigate("home")}
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8A00]">
              <span className="text-white">🍊</span>
            </div>
            <span className="text-lg text-[#FF8A00]">赣南脐橙</span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`transition-colors hover:text-[#FF8A00] ${
                  currentPage === item.value
                    ? "text-[#FF8A00]"
                    : "text-gray-600"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A00] to-[#FF9F2E]">
                  <span className="text-2xl">🍊</span>
                </div>
                <div>
                  <SheetTitle className="mb-1 text-[#FF8A00]">赣南脐橙</SheetTitle>
                  <SheetDescription className="text-xs">来自家乡的甜</SheetDescription>
                </div>
              </div>
              
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.value;
                  
                  return (
                    <button
                      key={item.value}
                      onClick={() => onNavigate(item.value)}
                      className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-left transition-all ${
                        isActive
                          ? "bg-gradient-to-r from-[#FF8A00] to-[#FF9F2E] text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isActive ? "text-white" : "text-[#FF8A00]"}`} />
                      <span className={isActive ? "text-white" : "text-gray-900"}>
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="mt-8 rounded-xl bg-gradient-to-br from-orange-50 to-green-50 p-4">
                <p className="mb-2 text-gray-900">新鲜采摘，当天发货</p>
                <p className="text-gray-600">顺丰冷链直达</p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}