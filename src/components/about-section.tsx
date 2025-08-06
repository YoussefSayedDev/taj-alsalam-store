import { Award, Headphones, Shield, Truck } from "lucide-react";
import Image from "next/image";

const features = [
  {
    icon: Shield,
    title: "ضمان الجودة",
    description: "جميع منتجاتنا أصلية ومضمونة من الشركة المصنعة",
  },
  {
    icon: Truck,
    title: "شحن سريع",
    description: "توصيل مجاني للطلبات أكثر من 500 ريال في جميع أنحاء المملكة",
  },
  {
    icon: Headphones,
    title: "دعم فني",
    description: "فريق دعم فني متخصص متاح 24/7 لمساعدتك",
  },
  {
    icon: Award,
    title: "خبرة 10 سنوات",
    description: "أكثر من عقد من الخبرة في مجال تقنية المعلومات",
  },
];

export default function AboutSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            لماذا تختار تاج السالم؟
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            شركة ذات مسؤولية محدودة رائدة في مجال تجارة أجهزة الحاسب الآلي
            والملحقات، نقدم لعملائنا أفضل المنتجات وأعلى مستويات الخدمة
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="bg-green-700 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-xl mb-2 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                من نحن؟
              </h3>
              <p className="text-gray-600 mb-4">
                تاج السالم للتجارة هي شركة ذات مسؤولية محدودة سعودية متخصصة في
                تجارة أجهزة الحاسب الآلي ومستلزماتها. تأسست الشركة عام 2014
                وأصبحت من الشركات الرائدة في هذا المجال.
              </p>
              <p className="text-gray-600 mb-4">
                نحرص على توفير أحدث التقنيات وأفضل الأسعار لعملائنا، مع ضمان
                الجودة والخدمة المتميزة. فريقنا من المتخصصين جاهز لمساعدتك في
                اختيار المنتج المناسب لاحتياجاتك.
              </p>
              <p className="text-gray-600 mb-6">
                الشركة مسجلة رسمياً لدى وزارة التجارة برقم السجل التجاري
                1010165065 والرقم الضريبي 7018052907، مما يضمن لك التعامل مع
                شركة موثوقة ومرخصة.
              </p>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-700">10+</div>
                  <div className="text-gray-600">سنوات خبرة</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-700">5000+</div>
                  <div className="text-gray-600">عميل راضي</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <Image
                src="/main-image.png"
                alt="متجر تاج السالم للتجارة"
                width={1000}
                height={800}
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
