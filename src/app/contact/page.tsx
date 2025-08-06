import Header from "@/components/header"
import Footer from "@/components/footer"
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">اتصل بنا</h1>
              <p className="text-xl opacity-90">
                نحن هنا لمساعدتك! تواصل معنا في أي وقت وسنكون سعداء للرد على استفساراتك
              </p>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* معلومات الاتصال */}
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-8">معلومات التواصل</h2>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-green-100 text-green-700 p-3 rounded-full">
                        <Phone className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">رقم الهاتف</h3>
                        <p className="text-gray-600 mb-1">00966592147544</p>
                        <p className="text-sm text-gray-500">متاح 24/7 لخدمة العملاء</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-green-100 text-green-700 p-3 rounded-full">
                        <Mail className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">البريد الإلكتروني</h3>
                        <p className="text-gray-600 mb-1">taj@tajalsalem.com</p>
                        <p className="text-sm text-gray-500">سنرد عليك خلال 24 ساعة</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-green-100 text-green-700 p-3 rounded-full">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">العنوان</h3>
                        <p className="text-gray-600 mb-1">المملكة العربية السعودية</p>
                        <p className="text-gray-600 mb-1">الرياض، حي النخيل</p>
                        <p className="text-gray-600">شارع الملك فهد</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="bg-green-100 text-green-700 p-3 rounded-full">
                        <Clock className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-2">ساعات العمل</h3>
                        <p className="text-gray-600 mb-1">السبت - الخميس: 9:00 ص - 10:00 م</p>
                        <p className="text-gray-600">الجمعة: 2:00 م - 10:00 م</p>
                      </div>
                    </div>
                  </div>

                  {/* معلومات الشركة */}
                  <div className="mt-12 p-6 bg-gray-50 rounded-lg">
                    <h3 className="font-bold text-lg text-gray-800 mb-4">معلومات الشركة</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <p>
                        <span className="font-semibold">اسم الشركة:</span> شركة تاج السالم للتجارة
                      </p>
                      <p>
                        <span className="font-semibold">نوع الكيان:</span> شركة ذات مسؤولية محدودة
                      </p>
                      <p>
                        <span className="font-semibold">السجل التجاري:</span> 1010165065
                      </p>
                      <p>
                        <span className="font-semibold">الرقم الضريبي:</span> 7018052907
                      </p>
                      <p>
                        <span className="font-semibold">سنة التأسيس:</span> 2014
                      </p>
                    </div>
                  </div>
                </div>

                {/* نموذج التواصل */}
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-8">أرسل لنا رسالة</h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          الاسم الأول *
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          name="firstName"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          الاسم الأخير *
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          name="lastName"
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        الموضوع *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">اختر الموضوع</option>
                        <option value="general">استفسار عام</option>
                        <option value="product">استفسار عن منتج</option>
                        <option value="order">استفسار عن طلب</option>
                        <option value="support">دعم فني</option>
                        <option value="complaint">شكوى</option>
                        <option value="suggestion">اقتراح</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        الرسالة *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={6}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="اكتب رسالتك هنا..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-green-700 text-white py-3 px-6 rounded-lg font-bold hover:bg-green-800 transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      إرسال الرسالة
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">الأسئلة الشائعة</h2>
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">ما هي طرق الدفع المتاحة؟</h3>
                  <p className="text-gray-600">
                    نقبل جميع طرق الدفع الإلكترونية المتاحة في المملكة مثل مدى، فيزا، ماستركارد، STC Pay، تمارا، والدفع
                    عند الاستلام.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">كم يستغرق التوصيل؟</h3>
                  <p className="text-gray-600">
                    التوصيل داخل الرياض يستغرق 1-2 يوم عمل، وخارج الرياض 2-5 أيام عمل حسب المنطقة.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">هل يمكنني إرجاع المنتج؟</h3>
                  <p className="text-gray-600">
                    نعم، يمكنك إرجاع المنتج خلال 14 يوم من تاريخ الاستلام بشرط أن يكون في حالته الأصلية. راجع سياسة
                    الإرجاع والاستبدال للتفاصيل.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-sm">
                  <h3 className="font-bold text-lg text-gray-800 mb-2">هل تقدمون ضمان على المنتجات؟</h3>
                  <p className="text-gray-600">
                    جميع منتجاتنا تأتي بضمان الشركة المصنعة، بالإضافة إلى ضمان إضافي من تاج السالم للتجارة.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
