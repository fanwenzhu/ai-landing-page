const cases = [
  {
    icon: '🤖',
    tag: 'AI 客服',
    title: '自动化客服机器人',
    desc: '基于 OpenClaw 构建的 AI 客服，自动处理 80% 常见咨询，释放人工时间',
    link: 'https://github.com/hesamsheikh/awesome-openclaw-usecases',
  },
  {
    icon: '📱',
    tag: '社交媒体',
    title: '多平台内容发布',
    desc: '一次发布，自动同步到微信、QQ 群等多个渠道，省时省力',
    link: 'https://github.com/hesamsheikh/awesome-openclaw-usecases',
  },
  {
    icon: '📰',
    tag: '内容聚合',
    title: '资讯自动采集与推送',
    desc: '自动抓取行业资讯，整理后推送给客户群，打造专业形象',
    link: 'https://github.com/hesamsheikh/awesome-openclaw-usecases',
  },
  {
    icon: '📊',
    tag: '项目管理',
    title: '任务自动追踪提醒',
    desc: '项目任务自动分配、跟进、提醒，团队协作效率提升 50%',
    link: 'https://github.com/hesamsheikh/awesome-openclaw-usecases',
  },
  {
    icon: '🎯',
    tag: '精准获客',
    title: '私域流量自动化运营',
    desc: '客户标签化管理，自动分层触达，提升复购率和客户生命周期价值',
    link: 'https://github.com/hesamsheikh/awesome-openclaw-usecases',
  },
]

export default function CaseStudies() {
  return (
    <section id="cases" className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-dark mb-4">
          ✨ 成功案例
        </h2>
        <p className="text-center text-gray-500 mb-12">
          来自 OpenClaw 社区的真实应用场景
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((c, i) => (
            <a
              key={i}
              href={c.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-accentAlt rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {c.icon}
                </div>
                <span className="inline-block bg-indigo-50 text-accent px-3 py-1 rounded-full text-xs font-medium">
                  {c.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-dark mb-2">{c.title}</h3>
              <p className="text-sm text-gray-600 flex-grow mb-4 leading-relaxed">{c.desc}</p>
              <span className="text-accent text-sm font-medium inline-flex items-center gap-1 hover:underline">
                查看详情 →
              </span>
            </a>
          ))}
        </div>
        <p className="text-center text-gray-400 text-sm mt-8">
          更多案例：<a href="https://github.com/hesamsheikh/awesome-openclaw-usecases" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">awesome-openclaw-usecases</a> · 持续更新中
        </p>
      </div>
    </section>
  )
}
