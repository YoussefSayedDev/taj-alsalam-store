import Header from "@/components/header"
import Footer from "@/components/footer"
import { RotateCcw, Clock, CheckCircle, AlertCircle, Package, CreditCard } from "lucide-react"

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <RotateCcw className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">سياسة الإرجاع والاستبدال</h1>
              <p className="text-xl opacity-90">نحن نضمن رضاك التام عن مشترياتك مع سياسة إرجاع مرنة وعادلة</p>
            </div>
          </div>
        </section>

        {/* Return Policy Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <div className="bg-green-50 border-r-4 border-green-500 p-6 mb-8">
                  <div className="flex items-center mb-2">
                    <CheckCircle className="w-6 h-6 text-green-600 ml-2" />
                    <h3 className="text-lg font-semibold text-green-800">ضمان الرضا التام</h3>
                  </div>
                  <p className="text-green-700">
                    نحن في تاج السالم للتجارة نضمن جودة منتجاتنا ونوفر سياسة إرجاع واستبدال مرنة لضمان رضاك التام
                  </p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">مدة الإرجاع والاستبدال</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Clock className="w-8 h-8 text-blue-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">14 يوم</h3>
                        <p className="text-gray-600">للإرجاع والاستبدال</p>
                      </div>
                    </div>
                    <p className="text-gray-600">
                      يمكنك إرجاع أو استبدال المنتج خلال 14 يوم من تاريخ الاستلام دون الحاجة لإبداء الأسباب
                    </p>
                  </div>
                  <div className="bg-orange-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Package className="w-8 h-8 text-orange-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">حالة أصلية</h3>
                        <p className="text-gray-600">شرط أساسي للإرجاع</p>
                      </div>
                    </div>
                    <p className="text-gray-600">
                      يجب أن يكون المنتج في حالته الأصلية مع جميع الملحقات والتغليف الأصلي
                    </p>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">شروط الإرجاع والاستبدال</h2>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات القابلة للإرجاع:</h3>
                <div className="bg-green-50 p-6 rounded-lg mb-6">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>أجهزة الحاسب الآلي واللابتوب (غير مستخدمة)</li>
                    <li>الملحقات والإكسسوارات في تغليفها الأصلي</li>
                    <li>الشاشات والطابعات (بدون خدوش أو أضرار)</li>
                    <li>لوحات المفاتيح والفأرة (غير مستخدمة)</li>
                    <li>أجهزة التخزين والذاكرة (مختومة)</li>
                  </ul>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات غير القابلة للإرجاع:</h3>
                <div className="bg-red-50 p-6 rounded-lg mb-8">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>البرمجيات والألعاب المفتوحة أو المستخدمة</li>
                    <li>المنتجات المخصصة أو المصنوعة حسب الطلب</li>
                    <li>المنتجات التالفة بسبب سوء الاستخدام</li>
                    <li>المنتجات المستخدمة لأكثر من 7 أيام</li>
                    <li>المنتجات بدون الفاتورة الأصلية</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">إجراءات الإرجاع</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">التواصل معنا</h3>
                      <p className="text-gray-600">
                        اتصل بخدمة العملاء على 00966592147544 أو أرسل بريد إلكتروني إلى taj@tajalsalem.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">تقديم المعلومات</h3>
                      <p className="text-gray-600">قدم رقم الطلب، تاريخ الشراء، وسبب الإرجاع (اختياري)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">الحصول على رقم الإرجاع</h3>
                      <p className="text-gray-600">سنزودك برقم إرجاع (RMA) وتعليمات الشحن</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">تغليف المنتج</h3>
                      <p className="text-gray-600">أعد تغليف المنتج في العبوة الأصلية مع جميع الملحقات</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      5
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">الشحن</h3>
                      <p className="text-gray-600">
                        أرسل المنتج إلى العنوان المحدد (الشحن على حسابنا للإرجاعات المبررة)
                      </p>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">أنواع الإرجاع</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-blue-50 p-6 rounded-lg text-center">
                    <CreditCard className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">استرداد المبلغ</h3>
                    <p className="text-gray-600 text-sm">استرداد كامل المبلغ إلى نفس طريقة الدفع خلال 5-7 أيام عمل</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg text-center">
                    <RotateCcw className="w-12 h-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">استبدال المنتج</h3>
                    <p className="text-gray-600 text-sm">استبدال بنفس المنتج أو منتج آخر بنفس القيمة أو أعلى</p>
                  </div>
                  <div className="bg-orange-50 p-6 rounded-lg text-center">
                    <Package className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">رصيد المتجر</h3>
                    <p className="text-gray-600 text-sm">تحويل المبلغ إلى رصيد في المتجر صالح لمدة سنة</p>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">تكاليف الإرجاع</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-3">الشحن على حسابنا:</h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-600">
                        <li>المنتج معيب أو تالف</li>
                        <li>خطأ في الطلب من جانبنا</li>
                        <li>المنتج لا يطابق الوصف</li>
                        <li>مشاكل في الجودة</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-3">الشحن على حساب العميل:</h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-600">
                        <li>تغيير الرأي</li>
                        <li>طلب مقاس أو لون مختلف</li>
                        <li>عدم الحاجة للمنتج</li>
                        <li>أسباب شخصية أخرى</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">الحالات الخاصة</h2>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات التالفة عند الوصول:</h3>
                <div className="bg-red-50 border-r-4 border-red-500 p-6 mb-6">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>يجب الإبلاغ خلال 24 ساعة من الاستلام</li>
                    <li>التقاط صور للمنتج والتغليف</li>
                    <li>عدم استخدام المنتج التالف</li>
                    <li>الاحتفاظ بجميع المواد المرفقة</li>
                  </ul>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات عالية القيمة (أكثر من 5000 ريال):</h3>
                <div className="bg-blue-50 border-r-4 border-blue-500 p-6 mb-8">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>فحص إضافي عند الإرجاع</li>
                    <li>قد تستغرق عملية الاسترداد 10-14 يوم عمل</li>
                    <li>توثيق إضافي مطلوب</li>
                    <li>شحن مؤمن ومتتبع</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">الضمان والصيانة</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  المنتجات المرجعة بسبب عيوب التصنيع أو الأعطال تخضع لسياسة الضمان. نحن نوفر:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>ضمان الشركة المصنعة الكامل</li>
                  <li>خدمة صيانة معتمدة</li>
                  <li>قطع غيار أصلية</li>
                  <li>دعم فني متخصص</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">الاستثناءات</h2>
                <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 mb-8">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="w-6 h-6 text-yellow-600 ml-2" />
                    <h3 className="text-lg font-semibold text-gray-800">حالات لا تخضع لسياسة الإرجاع</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>المنتجات المستخدمة بشكل مكثف</li>
                    <li>الأضرار الناتجة عن الحوادث أو سوء الاستخدام</li>
                    <li>المنتجات المعدلة أو المصلحة من جهات غير معتمدة</li>
                    <li>انتهاء فترة الإرجاع المحددة</li>
                    <li>فقدان الفاتورة أو إثبات الشراء</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">التواصل والدعم</h2>
                <div className="bg-green-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-4">
                    فريق خدمة العملاء متاح لمساعدتك في جميع عمليات الإرجاع والاستبدال:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <ul className="space-y-2 text-gray-600">
                        <li>
                          <strong>الهاتف:</strong> 00966592147544
                        </li>
                        <li>
                          <strong>البريد الإلكتروني:</strong> taj@tajalsalem.com
                        </li>
                        <li>
                          <strong>ساعات العمل:</strong> السبت - الخميس 9ص - 10م
                        </li>
                      </ul>
                    </div>
                    <div>
                      <ul className="space-y-2 text-gray-600">
                        <li>
                          <strong>عنوان الإرجاع:</strong> الرياض، حي النخيل
                        </li>
                        <li>
                          <strong>الرد على الاستفسارات:</strong> خلال 24 ساعة
                        </li>
                        <li>
                          <strong>معالجة الإرجاعات:</strong> 3-5 أيام عمل
                        </li>
                      </ul>
                    </div>
                  </div>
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
