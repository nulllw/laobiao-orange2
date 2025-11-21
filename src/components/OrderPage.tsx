import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Truck, Calendar, Thermometer } from "lucide-react";
import { toast } from "sonner@2.0.3";

export function OrderPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    specification: "standard",
    quantity: "1",
  });

  const specifications = [
    { id: "standard", label: "精选大果 5斤", price: 98 },
    { id: "premium", label: "精品特级果 5斤", price: 128 },
    { id: "gift", label: "精品礼盒装 10斤", price: 268 },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address) {
      toast.error("请填写完整的订单信息");
      return;
    }
    
    toast.success("订单提交成功！我们会尽快与您联系。");
    
    // Reset form
    setFormData({
      name: "",
      phone: "",
      address: "",
      specification: "standard",
      quantity: "1",
    });
  };

  const selectedSpec = specifications.find(s => s.id === formData.specification);
  const totalPrice = selectedSpec ? selectedSpec.price * parseInt(formData.quantity || "1") : 0;

  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-gray-900">立即下单</h1>
          <p className="text-gray-600">填写订单信息，我们会尽快与您联系确认</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Order Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>订单信息</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">收货人姓名 *</Label>
                    <Input
                      id="name"
                      placeholder="请输入您的姓名"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone">联系电话 *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="请输入您的手机号"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Address */}
                  <div className="space-y-2">
                    <Label htmlFor="address">收货地址 *</Label>
                    <Textarea
                      id="address"
                      placeholder="请输入详细的收货地址"
                      rows={3}
                      value={formData.address}
                      onChange={(e) =>
                        setFormData({ ...formData, address: e.target.value })
                      }
                      required
                    />
                  </div>

                  {/* Specification */}
                  <div className="space-y-3">
                    <Label>选择规格 *</Label>
                    <RadioGroup
                      value={formData.specification}
                      onValueChange={(value) =>
                        setFormData({ ...formData, specification: value })
                      }
                    >
                      {specifications.map((spec) => (
                        <div
                          key={spec.id}
                          className="flex items-center space-x-3 rounded-xl border p-4 transition-colors hover:border-[#FF8A00]"
                        >
                          <RadioGroupItem value={spec.id} id={spec.id} />
                          <Label
                            htmlFor={spec.id}
                            className="flex flex-1 cursor-pointer items-center justify-between"
                          >
                            <span>{spec.label}</span>
                            <span className="text-[#FF8A00]">
                              ¥{spec.price}
                            </span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  {/* Quantity */}
                  <div className="space-y-2">
                    <Label htmlFor="quantity">购买数量</Label>
                    <Input
                      id="quantity"
                      type="number"
                      min="1"
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData({ ...formData, quantity: e.target.value })
                      }
                    />
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full rounded-xl bg-[#FF8A00] hover:bg-[#FF8A00]/90"
                  >
                    提交订单
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card>
              <CardHeader>
                <CardTitle>订单金额</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">商品金额</span>
                  <span className="text-gray-900">¥{totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">运费</span>
                  <span className="text-[#3A7D44]">包邮</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <span className="text-gray-900">合计</span>
                    <span className="text-[#FF8A00]">¥{totalPrice}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quality Assurance */}
            <Card>
              <CardHeader>
                <CardTitle>品质保证</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Truck className="mt-1 h-5 w-5 flex-shrink-0 text-[#3A7D44]" />
                  <div>
                    <div className="mb-1 text-gray-900">顺丰直发</div>
                    <div className="text-gray-600">顺丰冷链配送，确保新鲜</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-5 w-5 flex-shrink-0 text-[#3A7D44]" />
                  <div>
                    <div className="mb-1 text-gray-900">当天采摘</div>
                    <div className="text-gray-600">新鲜采摘，当天发货</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Thermometer className="mt-1 h-5 w-5 flex-shrink-0 text-[#3A7D44]" />
                  <div>
                    <div className="mb-1 text-gray-900">甜度保证</div>
                    <div className="text-gray-600">甜度13-15°，品质保证</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notice */}
            <div className="rounded-xl bg-orange-50 p-4">
              <div className="mb-2 text-gray-900">温馨提示</div>
              <p className="text-gray-600">
                提交订单后，我们会在24小时内与您电话确认订单详情和发货时间。请保持电话畅通。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
