const plans = [
  {
    name: '基础版',
    price: '¥3,000',
    period: '一次性付费',
    desc: '适合初创小团队，快速验证模式',
    features: [
      'OpenClaw 部署安装',
      '1 个主流平台接入（微信/QQ）',
      '基础自动回复配置',
      '7×12 小时技术支持',
      '使用文档一套',
    ],
    cta: '选择基础版',
    highlight: false,
  },
  {
    name: '进阶版',
    price: '¥6,000',
    period: '含首年维护',
    desc: '适合成长期电商，自动化升级',
    features: [
      '基础版全部功能',
      '多平台接入（微信+QQ+更多）',
      'AI 智能客服（GPT/Claude）',
      '客户画像与标签管理',
      '数据分析报表',
      '7×24 小时技术支持',
    ],
    cta: '选择进阶版',
    highlight: true,
  },
  {
    name: '企业版',
    price: '¥12,000+',
    period: '定制化报价',
    desc: '适合规模运营，私有化部署',
    features: [
      '进阶版全部功能',
      '私有化部署，数据自主掌控',
      'CRM/ERP 系统对接',
      '定制化工作流开发',
      '专属客户成功经理',
      '源码交付（可选）',
    ],
    cta: '获取方案',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-16 px-4 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-dark mb-4">
          💼 服务套餐
        </h2>
        <p className="text-center text-gray-500 mb-12">
          灵活选择，总有一款适合您
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 text-center transition-transform hover:-translate-y-1 hover:shadow-xl ${
                plan.highlight
                  ? 'bg-white ring-2 ring-primary shadow-lg'
                  : 'bg-white shadow-md'
              }`}
            >
              {plan.highlight && (
                <span className="inline-block bg-primary text-white text-xs px-3 py-1 rounded-full mb-3">
                  推荐
                </span>
              )}
              <h3 className="text-xl font-bold text-dark mb-2">{plan.name}</h3>
              <p className="text-xs text-gray-400 mb-4">{plan.desc}</p>
              <div className="text-4xl font-bold text-primary mb-1">{plan.price}</div>
              <p className="text-xs text-gray-400 mb-6">{plan.period}</p>
              <ul className="text-left space-y-2 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm text-gray-600">
                    <span className="text-green-500 flex-shrink-0">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className={`block w-full py-3 rounded-full font-semibold transition ${
                  plan.highlight
                    ? 'bg-primary text-white hover:opacity-90'
                    : 'bg-gray-100 text-dark hover:bg-gray-200'
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
