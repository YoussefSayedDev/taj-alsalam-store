import Header from "@/components/header"
import Footer from "@/components/footer"
import { Truck, Clock, MapPin, Package, CreditCard, Shield } from "lucide-react"

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Truck className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">سياسة الشحن والتوصيل</h1>
              <p className="text-xl opacity-90">نوصل إليك في جميع أنحاء المملكة بأسرع وقت وأفضل خدمة</p>
            </div>
          </div>
        </section>

        {/* Shipping Policy Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <div className="bg-green-50 border-r-4 border-green-500 p-6 mb-8">
                  <div className="flex items-center mb-2">
                    <Truck className="w-6 h-6 text-green-600 ml-2" />
                    <h3 className="text-lg font-semibold text-green-800">شحن مجاني للطلبات أكثر من 500 ريال</h3>
                  </div>
                  <p className="text-green-700">نوفر خدمة توصيل سريعة وآمنة إلى جميع مناطق المملكة العربية السعودية</p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">مناطق التوصيل</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <MapPin className="w-8 h-8 text-blue-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">داخل الرياض</h3>
                        <p className="text-gray-600">التوصيل السريع</p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>جميع أحياء الرياض</li>
                      <li>المدن المجاورة (الخرج، الدرعية)</li>
                      <li>التوصيل خلال 1-2 يوم عمل</li>
                      <li>إمكانية التوصيل في نفس اليوم</li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <MapPin className="w-8 h-8 text-orange-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">خارج الرياض</h3>
                        <p className="text-gray-600">جميع مناطق المملكة</p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>جدة، الدمام، مكة، المدينة</li>
                      <li>جميع المدن والمحافظات</li>
                      <li>التوصيل خلال 2-5 أيام عمل</li>
                      <li>تتبع الشحنة أونلاين</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">أوقات التوصيل</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <Clock className="w-12 h-12 text-green-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">الرياض</h3>
                      <p className="text-gray-600">1-2 يوم عمل</p>
                      <p className="text-sm text-gray-500">توصيل سريع متاح</p>
                    </div>
                    <div className="text-center">
                      <Clock className="w-12 h-12 text-blue-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">المدن الرئيسية</h3>
                      <p className="text-gray-600">2-3 أيام عمل</p>
                      <p className="text-sm text-gray-500">جدة، الدمام، مكة، المدينة</p>
                    </div>
                    <div className="text-center">
                      <Clock className="w-12 h-12 text-orange-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">باقي المناطق</h3>
                      <p className="text-gray-600">3-5 أيام عمل</p>
                      <p className="text-sm text-gray-500">حسب الموقع الجغرافي</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">تكلفة الشحن</h2>
                <div className="overflow-x-auto mb-8">
                  <table className="w-full border-collapse border border-gray-300">
                    <thead>
                      <tr className="bg-gray-100">
                        <th className="border border-gray-300 px-4 py-3 text-right">المنطقة</th>
                        <th className="border border-gray-300 px-4 py-3 text-right">التكلفة</th>
                        <th className="border border-gray-300 px-4 py-3 text-right">الوقت المتوقع</th>
                        <th className="border border-gray-300 px-4 py-3 text-right">ملاحظات</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3">داخل الرياض</td>
                        <td className="border border-gray-300 px-4 py-3">25 ريال</td>
                        <td className="border border-gray-300 px-4 py-3">1-2 يوم</td>
                        <td className="border border-gray-300 px-4 py-3">مجاني للطلبات +500 ريال</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3">المدن الرئيسية</td>
                        <td className="border border-gray-300 px-4 py-3">35 ريال</td>
                        <td className="border border-gray-300 px-4 py-3">2-3 أيام</td>
                        <td className="border border-gray-300 px-4 py-3">جدة، الدمام، مكة، المدينة</td>
                      </tr>
                      <tr>
                        <td className="border border-gray-300 px-4 py-3">باقي المناطق</td>
                        <td className="border border-gray-300 px-4 py-3">45 ريال</td>
                        <td className="border border-gray-300 px-4 py-3">3-5 أيام</td>
                        <td className="border border-gray-300 px-4 py-3">حسب المسافة</td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="border border-gray-300 px-4 py-3">التوصيل السريع</td>
                        <td className="border border-gray-300 px-4 py-3">75 ريال</td>
                        <td className="border border-gray-300 px-4 py-3">نفس اليوم</td>
                        <td className="border border-gray-300 px-4 py-3">الرياض فقط، للطلبات قبل 2 ظهراً</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">خيارات التوصيل</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-green-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Package className="w-8 h-8 text-green-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">التوصيل العادي</h3>
                        <p className="text-gray-600">الخيار الأكثر اقتصادية</p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>توصيل خلال أوقات العمل</li>
                      <li>من السبت إلى الخميس</li>
                      <li>9 صباحاً - 6 مساءً</li>
                      <li>إشعار مسبق بالوصول</li>
                    </ul>
                  </div>
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Truck className="w-8 h-8 text-blue-600 ml-3" />
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">التوصيل السريع</h3>
                        <p className="text-gray-600">للطلبات العاجلة</p>
                      </div>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>توصيل في نفس اليوم</li>
                      <li>متاح في الرياض فقط</li>
                      <li>للطلبات قبل 2 ظهراً</li>
                      <li>تكلفة إضافية 50 ريال</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">عملية الشحن</h2>
                <div className="space-y-6 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      1
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">تأكيد الطلب</h3>
                      <p className="text-gray-600">
                        بعد تأكيد الدفع، سنرسل لك تأكيد الطلب عبر البريد الإلكتروني ورسالة نصية
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      2
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">تحضير الطلب</h3>
                      <p className="text-gray-600">نقوم بتحضير وتغليف طلبك بعناية فائقة لضمان وصوله بحالة ممتازة</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      3
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">الشحن</h3>
                      <p className="text-gray-600">
                        نرسل لك رقم التتبع لمراقبة حالة الشحنة من لحظة المغادرة حتى الوصول
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-green-700 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                      4
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-800 mb-2">التوصيل</h3>
                      <p className="text-gray-600">سيتصل بك المندوب قبل الوصول بـ 30 دقيقة لتأكيد الموعد المناسب</p>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">طرق الدفع المتاحة</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <CreditCard className="w-8 h-8 text-gray-600 ml-3" />
                      <h3 className="text-xl font-semibold text-gray-800">الدفع الإلكتروني</h3>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>بطاقات الائتمان (فيزا، ماستركارد)</li>
                      <li>بطاقة مدى</li>
                      <li>STC Pay</li>
                      <li>Apple Pay & Google Pay</li>
                      <li>تمارا (الدفع بالتقسيط)</li>
                      <li>تابي (اشتري الآن وادفع لاحقاً)</li>
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Package className="w-8 h-8 text-gray-600 ml-3" />
                      <h3 className="text-xl font-semibold text-gray-800">الدفع عند الاستلام</h3>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>متاح في معظم المناطق</li>
                      <li>الدفع نقداً للمندوب</li>
                      <li>رسوم إضافية 10 ريال</li>
                      <li>للطلبات أقل من 1000 ريال</li>
                      <li>يتطلب تأكيد هاتفي</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">تتبع الطلب</h2>
                <div className="bg-blue-50 p-6 rounded-lg mb-8">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">كيفية تتبع طلبك:</h3>
                  <ol className="list-decimal list-inside space-y-2 text-gray-600">
                    <li>ستحصل على رقم التتبع عبر البريد الإلكتروني والرسائل النصية</li>
                    <li>ادخل رقم التتبع في صفحة "تتبع الطلب" على موقعنا</li>
                    <li>أو اتصل بخدمة العملاء على 00966592147544</li>
                    <li>تحديثات فورية عن حالة الشحنة</li>
                  </ol>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">التعامل مع الطلبات الخاصة</h2>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات الكبيرة والثقيلة:</h3>
                <div className="bg-orange-50 p-6 rounded-lg mb-6">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>أجهزة الحاسب المكتبية الكاملة</li>
                    <li>الشاشات الكبيرة (32 بوصة وأكثر)</li>
                    <li>الطابعات الكبيرة</li>
                    <li>قد تتطلب وقت إضافي للتوصيل</li>
                    <li>تنسيق مسبق مع العميل</li>
                  </ul>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">المنتجات الحساسة:</h3>
                <div className="bg-red-50 p-6 rounded-lg mb-8">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>أقراص التخزين والذاكرة</li>
                    <li>المعالجات وكروت الرسوميات</li>
                    <li>تغليف خاص مقاوم للصدمات</li>
                    <li>تأمين إضافي ضد التلف</li>
                    <li>توصيل بعناية فائقة</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">مشاكل التوصيل</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">عدم وجود المستلم:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>محاولة ثانية في اليوم التالي</li>
                      <li>ترك إشعار بالزيارة</li>
                      <li>التواصل هاتفياً</li>
                      <li>إعادة جدولة التوصيل</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">عنوان غير صحيح:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-600">
                      <li>التواصل الفوري مع العميل</li>
                      <li>تصحيح العنوان</li>
                      <li>رسوم إضافية قد تطبق</li>
                      <li>تأخير في التوصيل</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">الأمان والتأمين</h2>
                <div className="bg-green-50 border-r-4 border-green-500 p-6 mb-8">
                  <div className="flex items-center mb-4">
                    <Shield className="w-6 h-6 text-green-600 ml-2" />
                    <h3 className="text-lg font-semibold text-gray-800">ضمان الأمان</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>جميع الشحنات مؤمنة ضد التلف والفقدان</li>
                    <li>تغليف احترافي ومقاوم للصدمات</li>
                    <li>مندوبين مدربين ومعتمدين</li>
                    <li>تتبع مباشر لجميع الشحنات</li>
                    <li>تعويض فوري في حالة التلف</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">خدمة العملاء</h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-4">
                    فريق خدمة العملاء متاح لمساعدتك في جميع استفساراتك المتعلقة بالشحن والتوصيل:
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
                          <strong>الجمعة:</strong> 2م - 10م
                        </li>
                        <li>
                          <strong>الرد على الاستفسارات:</strong> خلال ساعة واحدة
                        </li>
                        <li>
                          <strong>دعم فني:</strong> 24/7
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
