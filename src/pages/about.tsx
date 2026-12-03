import { Coffee, Clock, MapPin, Phone, Mail } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Coffee,
      title: 'حبوب مختصة',
      description: 'نختار أفضل حبوب القهوة من مزارع موثوقة حول العالم لضمان نكهة غنية ومتماسكة.',
    },
    {
      icon: Clock,
      title: 'تحضير طازج',
      description: 'كل مشروب يُحضّر بناءً على طلبك ولحظة الطلب، للحفاظ على النكهة والطعم الأصلي.',
    },
    {
      icon: MapPin,
      title: 'تجربة عصرية',
      description: 'مقهى مصمم ليمنحك الراحة والهدوء مع خدمة سريعة ومعايير عالية.',
    },
  ];

  const hours = [
    { day: 'السبت - الخميس', time: '7:00 ص – 11:00 م' },
    { day: 'الجمعة', time: '1:00 م – 11:00 م' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <h1 className="text-5xl lg:text-6xl font-playfair font-bold text-charcoal mb-6">عن فيرست كافيه</h1>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              مقهى مختص يُجسّد معنى الجودة العالية في كل تفاصيله. من اختيار الحبوب بعناية فائقة إلى
              تحضير كل مشروب بحرفية وإتقان، نقدم لك تجربة قهوة لا تُنسى في أجواء عصرية ومريحة.
            </p>

            <div className="space-y-8">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-[20px] bg-brand-yellow flex-shrink-0 flex items-center justify-center text-charcoal shrink-0">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-playfair font-bold text-charcoal mb-1">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="bg-charcoal text-white p-10 rounded-[40px]">
              <h2 className="text-3xl font-playfair font-bold mb-8">معلومات التواصل</h2>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-yellow flex-shrink-0" />
                  <div>
                    <div className="font-bold font-playfair">أوقات العمل</div>
                    {hours.map((h) => (
                      <div key={h.day} className="text-sm text-gray-300 font-playfair">
                        {h.day}: {h.time}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-yellow flex-shrink-0" />
                  <div>
                    <div className="font-bold font-playfair">الموقع</div>
                    <div className="text-sm text-gray-300 font-playfair">الرياض، المملكة العربية السعودية</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-yellow flex-shrink-0" />
                  <div>
                    <div className="font-bold font-playfair">الهاتف</div>
                    <div className="text-sm text-gray-300 font-playfair">+966 50 123 4567</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-yellow flex-shrink-0" />
                  <div>
                    <div className="font-bold font-playfair">البريد الإلكتروني</div>
                    <div className="text-sm text-gray-300 font-playfair">hello@firstcafe.sa</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-brand-yellow hover:text-charcoal transition-colors font-playfair font-bold">
                IG
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-brand-yellow hover:text-charcoal transition-colors font-playfair font-bold">
                X
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-charcoal flex items-center justify-center text-white hover:bg-brand-yellow hover:text-charcoal transition-colors font-playfair font-bold">
                TT
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-charcoal text-white pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-yellow flex items-center justify-center rounded-[20px]">
                <span className="text-xs font-bold text-charcoal font-playfair">F</span>
              </div>
              <div>
                <div className="font-playfair font-bold text-xl tracking-tight">FIRST café</div>
                <div className="text-[9px] uppercase tracking-widest text-gray-400 font-bold font-playfair">
                  HIGH STANDARDS
                </div>
              </div>
            </div>
            <div className="hidden lg:flex gap-10 text-sm text-gray-400 font-playfair">
              <a href="/" className="hover:text-brand-yellow transition-colors">الرئيسية</a>
              <a href="/menu" className="hover:text-brand-yellow transition-colors">المنيو</a>
              <a href="/loyalty" className="hover:text-brand-yellow transition-colors">نادي النقاط</a>
              <a href="/orders" className="hover:text-brand-yellow transition-colors">طلباتي</a>
            </div>
          </div>
          <div className="border-t border-white/10 pt-10 flex flex-col lg:flex-row justify-between items-center text-sm text-gray-400 font-playfair">
            <p>© 2026 فيرست كافيه. جميع الحقوق محفوظة.</p>
            <div className="flex gap-8 mt-6 lg:mt-0">
              <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
              <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
