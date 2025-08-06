import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-green-700 to-green-800 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">تاج السالم للتجارة</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">وجهتك الأولى لأجهزة الحاسب الآلي والملحقات عالية الجودة</p>
          <p className="text-lg mb-8 opacity-80">نوفر لك أحدث التقنيات وأفضل الأسعار مع ضمان الجودة والخدمة المتميزة</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-white text-green-700 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              تسوق الآن
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <Link
              href="/about"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-green-700 transition-colors"
            >
              تعرف علينا
            </Link>
          </div>
        </div>
      </div>

      {/* خلفية زخرفية */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-32 h-32 border-2 border-white rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 border-2 border-white rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border-2 border-white rounded-full"></div>
      </div>
    </section>
  )
}
