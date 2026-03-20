const painPoints = [
  {
    icon: '💸',
    title: '获客成本高',
    desc: '每年花几万投广告，效果越来越差',
  },
  {
    icon: '🤖',
    title: '客服效率低',
    desc: '重复问题占用大量人工时间',
  },
  {
    icon: '📉',
    title: '客户流失快',
    desc: '没有自动化跟进，客户静默流失',
  },
]

export default function PainPoints() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-dark mb-12">
          😤 您的痛点，我们懂
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {painPoints.map((p, i) => (
            <div
              key={i}
              className="bg-red-50 border-l-4 border-primary rounded-xl p-6 text-center"
            >
              <div className="text-4xl mb-3">{p.icon}</div>
              <h3 className="text-lg font-semibold text-dark mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
