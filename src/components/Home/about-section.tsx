import { Coffee, MapPin, Clock } from 'lucide-react';

export function AboutSection() {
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

  return (
    <section className="py-20 bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold mb-4">فيرست كافيه</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Filosofia بسيطة: معايير عالية في كل تفاصيل المقهى، من مصدر الحبوب إلى الكوب في يديك.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div key={feature.title} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-brand-yellow/50 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-brand-yellow flex items-center justify-center text-charcoal mb-6">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-playfair font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
