import * as React from 'react';
import { cn } from '@/lib/utils';

const ORDERS = [
  {
    id: '#FC-1001',
    items: ['إسبرسو ×2', 'كابتشينو ×1'],
    total: 42,
    status: 'preparing',
    type: 'pickup',
    createdAt: 'اليوم، 10:30 ص',
  },
  {
    id: '#FC-1000',
    items: ['لاتيه ×1', 'تشيز كيك ×1'],
    total: 42,
    status: 'completed',
    type: 'delivery',
    createdAt: 'الأمس، 4:15 م',
  },
  {
    id: '#FC-0999',
    items: ['قهوة مثلجة ×1'],
    total: 16,
    status: 'cancelled',
    type: 'pickup',
    createdAt: 'الأحد، 12:00 م',
  },
];

const STATUS_LABELS: Record<string, string> = {
  pending: 'قيد الانتظار',
  preparing: 'قيد التحضير',
  ready: 'جاهز للاستلام',
  completed: 'مكتمل',
  cancelled: 'ملغي',
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = React.useState<'all' | 'preparing' | 'completed' | 'cancelled'>('all');

  const tabs = [
    { id: 'all', label: 'الكل' },
    { id: 'preparing', label: 'قيد التحضير' },
    { id: 'completed', label: 'مكتمل' },
    { id: 'cancelled', label: 'ملغي' },
  ];

  const filtered = activeTab === 'all' ? ORDERS : ORDERS.filter((o) => o.status === activeTab);

  return (
    <div className="min-h-screen bg-white">
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-playfair font-bold text-charcoal mb-4">طلباتي</h1>
          <p className="text-lg text-gray-600">تتبع طلباتك وإدارة سجل المشتريات الخاصة بك.</p>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-8 scrollbar-hidden">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'whitespace-nowrap px-5 py-2 rounded-full text-sm font-bold transition-colors border',
                activeTab === tab.id
                  ? 'bg-brand-yellow text-charcoal border-brand-yellow shadow-md'
                  : 'border-border text-gray-500 hover:bg-charcoal hover:text-white'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">لا توجد طلبات في هذا القسم.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <div key={order.id} className="bg-white border border-border rounded-2xl p-6 flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-playfair font-bold text-charcoal">{order.id}</span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded-full border">
                      {order.type === 'delivery' ? 'توصيل' : 'استلام'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{order.items.join(' • ')}</p>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-500">{order.createdAt}</span>
                    <span className={`text-sm font-bold ${STATUS_COLORS[order.status]}`}>
                      {STATUS_LABELS[order.status]}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-playfair font-bold text-xl text-charcoal">{order.total} SAR</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

const STATUS_COLORS: Record<string, string> = {
  preparing: 'text-orange-600',
  completed: 'text-green-600',
  cancelled: 'text-red-600',
  pending: 'text-gray-600',
};
