import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const featuredProducts = [
  {
    id: 1,
    name: "لابتوب HP Pavilion 15",
    price: 3299,
    image: "/laptop.jpg",
    description: "معالج Intel Core i5، ذاكرة 8GB، تخزين 512GB SSD",
  },
  {
    id: 2,
    name: "شاشة Samsung 27 بوصة",
    price: 899,
    image: "/screen.jpeg",
    description: "دقة 4K، تقنية HDR، معدل تحديث 144Hz",
  },
  {
    id: 3,
    name: "كيسة Gaming RGB",
    price: 1599,
    image: "/case.jpeg",
    description: "معالج AMD Ryzen 7، كرت RTX 4060، ذاكرة 16GB",
  },
  {
    id: 4,
    name: "لوحة مفاتيح ميكانيكية",
    price: 299,
    image: "/keyboard-1.jpeg",
    description: "إضاءة RGB، مفاتيح Cherry MX، تصميم عربي",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            منتجاتنا المميزة
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            اكتشف مجموعة متنوعة من أجهزة الحاسب الآلي والملحقات عالية الجودة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="aspect-square relative">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-2 text-gray-800">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-green-700">
                    {product.price.toLocaleString()} ر.س
                  </span>
                  <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors">
                    أضف للسلة
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-green-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-green-800 transition-colors"
          >
            عرض جميع المنتجات
            <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
