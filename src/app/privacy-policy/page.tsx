import Header from "@/components/header"
import Footer from "@/components/footer"
import { Shield, Eye, Lock, UserCheck } from "lucide-react"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Shield className="w-16 h-16" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">سياسة الخصوصية</h1>
              <p className="text-xl opacity-90">نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية</p>
            </div>
          </div>
        </section>

        {/* Privacy Policy Content */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <div className="bg-blue-50 border-r-4 border-blue-500 p-6 mb-8">
                  <p className="text-blue-800 font-medium">آخر تحديث: ديسمبر 2024</p>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">مقدمة</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  تلتزم شركة تاج السالم للتجارة (السجل التجاري: 1010165065) بحماية خصوصية عملائها وزوار موقعها
                  الإلكتروني. تحدد هذه السياسة كيفية جمع واستخدام وحماية المعلومات الشخصية التي نحصل عليها منك عند
                  استخدام خدماتنا.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">المعلومات التي نجمعها</h2>
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">المعلومات الشخصية:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>الاسم الكامل</li>
                    <li>عنوان البريد الإلكتروني</li>
                    <li>رقم الهاتف</li>
                    <li>العنوان البريدي</li>
                    <li>معلومات الدفع (مشفرة وآمنة)</li>
                  </ul>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">المعلومات التقنية:</h3>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>عنوان IP</li>
                    <li>نوع المتصفح ونظام التشغيل</li>
                    <li>ملفات تعريف الارتباط (Cookies)</li>
                    <li>سجلات الزيارة والتصفح</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">كيف نستخدم معلوماتك</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-green-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <UserCheck className="w-6 h-6 text-green-600 ml-2" />
                      <h3 className="text-lg font-semibold text-gray-800">معالجة الطلبات</h3>
                    </div>
                    <p className="text-gray-600">لمعالجة طلباتك وتأكيد المعاملات وترتيب التوصيل</p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg">
                    <div className="flex items-center mb-4">
                      <Eye className="w-6 h-6 text-green-600 ml-2" />
                      <h3 className="text-lg font-semibold text-gray-800">تحسين الخدمة</h3>
                    </div>
                    <p className="text-gray-600">لتحسين موقعنا وخدماتنا وتجربة المستخدم</p>
                  </div>
                </div>

                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>التواصل معك بخصوص طلباتك أو استفساراتك</li>
                  <li>إرسال العروض والتحديثات (بموافقتك)</li>
                  <li>منع الاحتيال وضمان أمان الموقع</li>
                  <li>الامتثال للمتطلبات القانونية والتنظيمية</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">مشاركة المعلومات</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  لا نبيع أو نؤجر أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>مع شركات الشحن والتوصيل لتنفيذ طلباتك</li>
                  <li>مع معالجات الدفع الآمنة لمعالجة المعاملات</li>
                  <li>عند الحاجة للامتثال للقوانين أو الأوامر القضائية</li>
                  <li>لحماية حقوقنا أو سلامة المستخدمين</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">أمان المعلومات</h2>
                <div className="bg-red-50 border-r-4 border-red-500 p-6 mb-8">
                  <div className="flex items-center mb-4">
                    <Lock className="w-6 h-6 text-red-600 ml-2" />
                    <h3 className="text-lg font-semibold text-gray-800">التدابير الأمنية</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-600">
                    <li>تشفير SSL لجميع المعاملات</li>
                    <li>خوادم آمنة ومحمية</li>
                    <li>مراقبة مستمرة للأنشطة المشبوهة</li>
                    <li>تحديث دوري لأنظمة الأمان</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">حقوقك</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  وفقاً لقوانين حماية البيانات في المملكة العربية السعودية، لديك الحقوق التالية:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-600 mb-8">
                  <li>الحق في الوصول إلى بياناتك الشخصية</li>
                  <li>الحق في تصحيح البيانات غير الصحيحة</li>
                  <li>الحق في حذف بياناتك (في ظروف معينة)</li>
                  <li>الحق في الاعتراض على معالجة بياناتك</li>
                  <li>الحق في نقل بياناتك</li>
                </ul>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">ملفات تعريف الارتباط (Cookies)</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  نستخدم ملفات تعريف الارتباط لتحسين تجربتك على موقعنا. يمكنك التحكم في هذه الملفات من خلال إعدادات
                  متصفحك.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">الاحتفاظ بالبيانات</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  نحتفظ بمعلوماتك الشخصية للمدة اللازمة لتقديم خدماتنا والامتثال للمتطلبات القانونية. عادة ما نحتفظ
                  بالبيانات لمدة 7 سنوات من آخر معاملة أو حسب ما تتطلبه القوانين السعودية.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">التحديثات على هذه السياسة</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  قد نقوم بتحديث هذه السياسة من وقت لآخر. سنقوم بإشعارك بأي تغييرات مهمة عبر البريد الإلكتروني أو إشعار
                  على موقعنا.
                </p>

                <h2 className="text-2xl font-bold text-gray-800 mb-6">التواصل معنا</h2>
                <div className="bg-green-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-4">إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى التواصل معنا:</p>
                  <ul className="space-y-2 text-gray-600">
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
