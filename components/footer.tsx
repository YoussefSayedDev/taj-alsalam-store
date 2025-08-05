import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* معلومات الشركة */}
          <div>
            <div className="bg-green-700 text-white px-4 py-2 rounded-lg inline-block mb-4">
              <h3 className="text-lg font-bold">تاج السالم</h3>
              <p className="text-xs opacity-90">للتجارة</p>
            </div>
            <p className="text-gray-300 mb-4">
              شركة ذات مسؤولية محدودة متخصصة في تجارة أجهزة الحاسب الآلي ومستلزماتها في المملكة العربية السعودية.
            </p>
            <div className="flex space-x-reverse space-x-4">
              <a href="#" className="text-gray-300 hover:text-white">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="text-lg font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-300 hover:text-white">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-300 hover:text-white">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white">
                  من نحن
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* السياسات */}
          <div>
            <h4 className="text-lg font-bold mb-4">السياسات</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy-policy" className="text-gray-300 hover:text-white">
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link href="/return-policy" className="text-gray-300 hover:text-white">
                  سياسة الإرجاع والاستبدال
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-white">
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="text-gray-300 hover:text-white">
                  سياسة الشحن والتوصيل
                </Link>
              </li>
            </ul>
          </div>

          {/* معلومات الاتصال */}
          <div>
            <h4 className="text-lg font-bold mb-4">تواصل معنا</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">00966592147544</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-400" />
                <span className="text-gray-300">yousef@example.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-400 mt-1" />
                <span className="text-gray-300">
                  المملكة العربية السعودية
                  <br />
                  الرياض، حي النخيل
                  <br />
                  شارع الملك فهد
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* معلومات الشركة الرسمية */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-400">
            <div>
              <p>السجل التجاري: 1010165065</p>
              <p>الرقم الضريبي: 7018052907</p>
              <p>شركة ذات مسؤولية محدودة</p>
            </div>
            <div className="md:text-left">
              <p>© 2024 تاج السالم للتجارة. جميع الحقوق محفوظة.</p>
              <p>تأسست عام 2014</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
