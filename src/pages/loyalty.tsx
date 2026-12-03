const LOYALTY_REWARDS = [
  {
    id: 'r1',
    title: 'قهوة مجانية',
    titleAr: 'قهوة مجانية',
    points: 50,
    description: 'احصل على أي قهوة بحجم متوسط مجاناً',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bc7d0855?w=400&q=80',
  },
  {
    id: 'r2',
    title: 'كعكة مجانية',
    titleAr: 'كعكة مجانية',
    points: 80,
    description: 'قطعة تشيز كيك أو كرواسون مجاناً',
    image: 'https://images.unsplash.com/photo-1533432310457-e4713f605e6b?w=400&q=80',
  },
  {
    id: 'r3',
    title: 'مشروب كبير مجاني',
    titleAr: 'مشروب كبير مجاني',
    points: 120,
    description: 'أي مشروب بحجم كبير من اختيارك',
    image: 'https://images.unsplash.com/photo-1544848805-670d6d148e69?w=400&q=80',
  },
];

export default function LoyaltyPage() {
  const userPoints = 240;
  const nextRewardPoints = 300;
  const progress = Math.min((userPoints / nextRewardPoints) * 100, 100);

  return (
    <div className="min-h-screen bg-white">
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl font-playfair font-bold text-charcoal mb-4">نادي النقاط</h1>
          <p className="text-lg text-gray-600">
            اربح نقاطاً مع كل طلب واستبدلها بمكافآت حصرية من فيرست كافيه.
          </p>
        </div>

        <div className="bg-charcoal rounded-[40px] p-10 text-white relative overflow-hidden mb-20">
          <div className="absolute top-0 right-0 w-72 h-72 bg-brand-yellow/20 rounded-full blur-[120px]" />
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="flex items-center justify-center gap-4 mb-10">
              <span className="text-4xl font-bold text-brand-yellow font-playfair">{userPoints}</span>
              <span className="text-2xl font-bold">نقطة</span>
            </div>
            <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden mb-8">
              <div
                className="h-full bg-brand-yellow rounded-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-gray-400 text-sm font-playfair">
              تحتاج إلى {nextRewardPoints - userPoints} نقطة إضافية للمكافأة القادمة
            </p>
          </div>
        </div>

        <h2 className="text-3xl font-playfair font-bold text-charcoal mb-10">المكافآت المتاحة</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOYALTY_REWARDS.map((reward) => (
            <div
              key={reward.id}
              className={`group relative bg-white border rounded-[32px] overflow-hidden transition-all duration-300 ${
                userPoints >= reward.points
                  ? 'border-brand-yellow/50 shadow-md'
                  : 'border-border opacity-80 grayscale group-hover:grayscale-0 group-hover:opacity-100'
              }`}
            >
              <div className="h-48 bg-gray-soft overflow-hidden">
                <img src={reward.image} alt={reward.titleAr} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-playfair font-bold text-charcoal mb-2">{reward.titleAr}</h3>
                <p className="text-sm text-gray-600 mb-5">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-charcoal">{reward.points} نقطة</span>
                  <button
                    disabled={userPoints < reward.points}
                    className={`px-5 py-2 rounded-full text-sm font-bold font-playfair transition-colors ${
                      userPoints >= reward.points
                        ? 'bg-brand-yellow text-charcoal hover:opacity-90 shadow-[0_2px_0_#0A0A0A]'
                        : 'bg-gray-soft text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    استبدل
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
