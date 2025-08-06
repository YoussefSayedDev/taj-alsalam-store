import Header from "@/components/header"
import Footer from "@/components/footer"
import ProductGrid from "@/components/product-grid"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main className="py-8">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">منتجاتنا</h1>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              اكتشف مجموعة شاملة من أجهزة الحاسب الآلي والملحقات عالية الجودة
            </p>
          </div>
          <ProductGrid />
        </div>
      </main>
      <Footer />
    </div>
  )
}
