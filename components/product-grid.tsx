import Image from "next/image"
import Link from "next/link"

const products = [
  {
    id: 1,
    name: "لابتوب HP Pavilion 15",
    price: 3299,
    image: "/placeholder.svg?height=300&width=300",
    description: "معالج Intel Core i5، ذاكرة 8GB، تخزين 512GB SSD",
  },
  {
    id: 2,
    name: "شاشة Samsung 27 بوصة",
    price: 899,
    image: "/placeholder.svg?height=300&width=300",
    description: "دقة 4K، تقنية HDR، معدل تحديث 144Hz",
  },
  {
    id: 3,
    name: "كيسة Gaming RGB",
    price: 1599,
    image: "/placeholder.svg?height=300&width=300",
    description: "معالج AMD Ryzen 7، كرت RTX 4060، ذاكرة 16GB",
  },
  {
    id: 4,
    name: "لوحة مفاتيح ميكانيكية",
    price: 299,
    image: "/placeholder.svg?height=300&width=300",
    description: "إضاءة RGB، مفاتيح Cherry MX، تصميم عربي",
  },
  {
    id: 5,
    name: "ماوس لاسلكي Logitech",
    price: 149,
    image: "/placeholder.svg?height=300&width=300",
    description: "اتصال بلوتوث، تصميم مريح، بطارية تدوم طويلاً",
  },
  {
    id: 6,
    name: "سماعات رأس HyperX",
    price: 449,
    image: "/placeholder.svg?height=300&width=300",
    description: "صوت محيطي، ميكروفون قابل للفصل، وسائد مريحة",
  },
  {
    id: 7,
    name: "قرص تخزين SSD 1TB",
    price: 799,
    image: "/placeholder.svg?height=300&width=300",
    description: "سرعة قراءة وكتابة عالية، واجهة NVMe، تصميم صغير",
  },
  {
    id: 8,
    name: "طابعة HP DeskJet",
    price: 599,
    image: "/placeholder.svg?height=300&width=300",
    description: "طباعة ملونة، واي فاي، سهولة الاستخدام",
  },
]

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        >
          <Link href={`/products/${product.id}`} className="aspect-square relative block">
            <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          </Link>
          <div className="p-6">
            <h3 className="font-bold text-lg mb-2 text-gray-800">
              <Link href={`/products/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="text-gray-600 text-sm mb-4">{product.description}</p>
            <div className="flex justify-between items-center">
              <span className="text-2xl font-bold text-green-700">{product.price.toLocaleString()} ر.س</span>
              <button className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition-colors">
                أضف للسلة
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
