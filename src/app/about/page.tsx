import Header from "@/components/header"
import Footer from "@/components/footer"
import { Shield, Award, Users, Target, CheckCircle, Building } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-700 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">من نحن</h1>
              <p className="text-xl opacity-90">
                تعرف على قصة تاج السالم للتجارة وكيف أصبحنا من الشركات الرائدة في مجال تقنية المعلومات
              </p>
            </div>
          </div>
        </section>

        {/* Company Info */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-6">شركة تاج السالم للتجارة</h2>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    تاج السالم للتجارة هي شركة ذات مسؤولية محدودة سعودية تأسست عام 2014، متخصصة في تجارة أجهزة الحاسب
                    الآلي ومستلزماتها. منذ تأسيسها، حرصت الشركة على تقديم أحدث التقنيات وأفضل الخدمات لعملائها في جميع
                    أنحاء المملكة العربية السعودية.
                  </p>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    نحن نؤمن بأن التكنولوجيا هي المحرك الأساسي للتطور والنمو، لذلك نسعى دائماً لتوفير أحدث الأجهزة
                    والحلول التقنية التي تلبي احتياجات عملائنا من الأفراد والشركات والمؤسسات.
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    فريقنا المتخصص يضم خبراء في مجال تقنية المعلومات، يعملون بشغف لتقديم الاستشارات والحلول المناسبة لكل
                    عميل، مع ضمان أعلى مستويات الجودة والخدمة.
                  </p>
                </div>
                <div className="bg-gray-100 p-8 rounded-lg">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">معلومات الشركة الرسمية</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Building className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">اسم الشركة</p>
                        <p className="text-gray-600">شركة تاج السالم للتجارة</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">نوع الكيان</p>
                        <p className="text-gray-600">شركة ذات مسؤولية محدودة</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">السجل التجاري</p>
                        <p className="text-gray-600">1010165065</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">الرقم الضريبي</p>
                        <p className="text-gray-600">7018052907</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Target className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">سنة التأسيس</p>
                        <p className="text-gray-600">2014</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-green-700" />
                      <div>
                        <p className="font-semibold text-gray-800">حالة السجل</p>
                        <p className="text-green-600 font-semibold">نشط</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="text-center mb-6">
                    <div className="bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">رؤيتنا</h3>
                  </div>
                  <p className="text-gray-600 text-center leading-relaxed">
                    أن نكون الشركة الرائدة في مجال تجارة أجهزة الحاسب الآلي والتقنيات الحديثة في المملكة العربية
                    السعودية، ونساهم في التحول الرقمي للمجتمع من خلال توفير أحدث الحلول التقنية.
                  </p>
                </div>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <div className="text-center mb-6">
                    <div className="bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">مهمتنا</h3>
                  </div>
                  <p className="text-gray-600 text-center leading-relaxed">
                    تقديم أفضل المنتجات التقنية وأعلى مستويات الخدمة لعملائنا، مع الحرص على الجودة والموثوقية والابتكار،
                    وبناء علاقات طويلة الأمد مع عملائنا وشركائنا.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-12">قيمنا</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="bg-green-100 text-green-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">الجودة</h3>
                  <p className="text-gray-600">نلتزم بتقديم منتجات عالية الجودة من أفضل الماركات العالمية</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 text-green-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">خدمة العملاء</h3>
                  <p className="text-gray-600">رضا عملائنا هو أولويتنا الأولى ونسعى لتجاوز توقعاتهم</p>
                </div>
                <div className="text-center">
                  <div className="bg-green-100 text-green-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">الابتكار</h3>
                  <p className="text-gray-600">نواكب أحدث التطورات التقنية ونقدم الحلول المبتكرة</p>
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
