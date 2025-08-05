import Header from "@/components/header"
import Footer from "@/components/footer"
import { AlertTriangle, CheckCircle, Scale } from "lucide-react"

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Scale className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">الشروط والأحكام</h1>
              <p className="text-xl opacity-90">الشروط والأحكام التي تحكم استخدام موقع تاج السالم للتجارة</p>
            </div>
          </div>
        </section>

        {/* Terms Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <div className="bg-blue-50 border-r-4 border-blue-500 p-6 mb-8">
                  <p className="text-blue-800 font-medium">آخر تحديث: ديسمبر 2024</p>
                  <p className="text-blue-700 mt-2">
                    يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام موقعنا أو خدماتنا
                  </p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">1. التعريفات</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-8">
                  <ul className="space-y-3 text-gray-600">
                    <li>
                      <strong>"الشركة":</strong> شركة تاج السالم للتجارة (السجل التجاري: 1010165065)
                    </li>
                    <li>
                      <strong>"الموقع":</strong> الموقع الإلكتروني الخاص بتاج السالم للتجارة
                    </li>
                    <li>
                      <strong>"العميل" أو "المستخدم":</strong> أي شخص يستخدم الموقع أو يشتري منتجاتنا
                    </li>
                    <li>
                      <strong>"المنتجات":</strong> جميع السلع المعروضة للبيع على الموقع
                    </li>
                    <li>
                      <strong>"الخدمات":</strong> جميع الخدمات المقدمة من خلال الموقع
                    </li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">2. قبول الشروط</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  باستخدامك لهذا الموقع أو شراء منتجاتنا، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق
                  على أي من هذه الشروط، يرجى عدم استخدام الموقع.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">3. استخدام الموقع</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-green-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <CheckCircle className="w-6 h-6 text-green-600 ml-2" />
                      <h3 className="text-lg font-semibold text-gray-800">الاستخدام المسموح</h3>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>تصفح المنتجات والخدمات</li>
                      <li>إجراء عمليات شراء مشروعة</li>
                      <li>التواصل مع خدمة العملاء</li>
                      <li>مشاركة تقييمات صادقة</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <AlertTriangle className="w-6 h-6 text-red-600 ml-2" />
                      <h3 className="text-lg font-semibold text-gray-800">الاستخدام المحظور</h3>
                    </div>
                    <ul className="list-disc list-inside space-y-2 text-gray-600">
                      <li>استخدام الموقع لأغراض غير قانونية</li>
                      <li>محاولة اختراق أو إتلاف الموقع</li>
                      <li>انتهاك حقوق الملكية الفكرية</li>
                      <li>نشر محتوى مسيء أو ضار</li>
                    </ul>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">4. التسجيل والحساب</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>يجب أن تكون 18 سنة أو أكثر لإنشاء حساب</li>
                  <li>يجب تقديم معلومات صحيحة ومحدثة</li>
                  <li>أنت مسؤول عن الحفاظ على سرية كلمة المرور</li>
                  <li>أنت مسؤول عن جميع الأنشطة التي تحدث تحت حسابك</li>
                  <li>يحق لنا إيقاف أو إلغاء الحسابات المخالفة</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">5. المنتجات والأسعار</h2>
                <div className="bg-yellow-50 border-r-4 border-yellow-500 p-6 mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">معلومات المنتجات</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>نسعى لعرض معلومات دقيقة عن المنتجات</li>
                    <li>قد تختلف الألوان الفعلية عن المعروضة على الشاشة</li>
                    <li>نحتفظ بالحق في تعديل أو إيقاف المنتجات دون إشعار مسبق</li>
                  </ul>
                </div>

                <div className="bg-blue-50 border-r-4 border-blue-500 p-6 mb-8">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">الأسعار</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>جميع الأسعار بالريال السعودي وتشمل ضريبة القيمة المضافة</li>
                    <li>نحتفظ بالحق في تغيير الأسعار دون إشعار مسبق</li>
                    <li>السعر المعمول به هو السعر وقت تأكيد الطلب</li>
                    <li>قد تطبق رسوم شحن إضافية حسب الموقع</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">6. الطلبات والدفع</h2>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">عملية الطلب:</h3>
                <ol className="list-decimal list-inside space-y-2 text-gray-600 mb-6">
                  <li>إضافة المنتجات إلى السلة</li>
                  <li>مراجعة الطلب وتأكيد التفاصيل</li>
                  <li>اختيار طريقة الدفع والشحن</li>
                  <li>تأكيد الطلب والدفع</li>
                  <li>استلام تأكيد الطلب عبر البريد الإلكتروني</li>
                </ol>

                <h3 className="text-xl font-semibold text-gray-800 mb-4">طرق الدفع المقبولة:</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>بطاقات الائتمان والخصم (فيزا، ماستركارد، مدى)</li>
                  <li>المحافظ الرقمية (STC Pay، Apple Pay، Google Pay)</li>
                  <li>خدمات الدفع الآجل (تمارا، تابي)</li>
                  <li>الدفع عند الاستلام (في مناطق محددة)</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">7. الشحن والتوصيل</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>نقوم بالشحن إلى جميع مناطق المملكة العربية السعودية</li>
                  <li>أوقات التوصيل تختلف حسب الموقع والمنتج</li>
                  <li>الشحن مجاني للطلبات أكثر من 500 ريال</li>
                  <li>العميل مسؤول عن تقديم عنوان صحيح ومفصل</li>
                  <li>في حالة عدم وجود المستلم، سيتم إعادة المحاولة أو ترك إشعار</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">8. الإرجاع والاستبدال</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  يحق للعميل إرجاع المنتجات خلال 14 يوم من تاريخ الاستلام وفقاً لسياسة الإرجاع والاستبدال المفصلة.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">9. الضمان</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>جميع المنتجات تأتي بضمان الشركة المصنعة</li>
                  <li>نقدم ضمان إضافي على بعض المنتجات</li>
                  <li>الضمان لا يغطي الأضرار الناتجة عن سوء الاستخدام</li>
                  <li>يجب الاحتفاظ بالفاتورة لتفعيل الضمان</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">10. المسؤولية</h2>
                <div className="bg-red-50 border-r-4 border-red-500 p-6 mb-8">
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>لا نتحمل مسؤولية الأضرار غير المباشرة أو العرضية</li>
                    <li>مسؤوليتنا محدودة بقيمة المنتج المشترى</li>
                    <li>لا نضمن عدم انقطاع الخدمة أو خلوها من الأخطاء</li>
                    <li>العميل مسؤول عن استخدام المنتجات بطريقة آمنة</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">11. الملكية الفكرية</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  جميع المحتويات على هذا الموقع محمية بحقوق الطبع والنشر والعلامات التجارية. لا يجوز استخدام أو نسخ أي
                  محتوى دون إذن كتابي مسبق.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">12. القانون المطبق</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن هذه الشروط يخضع لاختصاص
                  المحاكم السعودية.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">13. تعديل الشروط</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. التعديلات تصبح سارية فور نشرها على الموقع. استمرار
                  استخدامك للموقع يعني موافقتك على الشروط المحدثة.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">14. التواصل</h2>
                <div className="bg-green-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-4">لأي استفسارات حول هذه الشروط والأحكام، يرجى التواصل معنا:</p>
                  <ul className="space-y-2 text-gray-600">
                    <li>
                      <strong>شركة تاج السالم للتجارة</strong>
                    </li>
                    <li>
                      <strong>السجل التجاري:</strong> 1010165065
                    </li>
                    <li>
                      <strong>البريد الإلكتروني:</strong> taj@tajalsalem.com
                    </li>
                    <li>
                      <strong>الهاتف:</strong> 00966592147544
                    </li>
                    <li>
                      <strong>العنوان:</strong> المملكة العربية السعودية، الرياض
                    </li>
                  </ul>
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
