'use client'

export default function Booking() {
  return (
    <section id="booking" className="bg-gradient-to-br from-dark to-darkBlue text-white py-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">🚀 准备好开始了吗？</h2>
        <p className="text-white/70 mb-8 text-lg">
          告诉我们您的需求，免费获取定制化方案<br />
          最快 3-5 天即可上线
        </p>
        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
          <div className="space-y-4 text-left">
            <div>
              <label className="block text-sm text-white/60 mb-1">您的行业</label>
              <input
                type="text"
                placeholder="如：服装电商 / 知识付费 / 本地服务"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-1">微信号 / 联系方式</label>
              <input
                type="text"
                placeholder="方便我们联系您"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm text-white/60 mb-1">简单描述您的需求</label>
              <textarea
                rows={3}
                placeholder="如：需要自动回复客户咨询 + 社群管理"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>
            <button
              type="button"
              className="w-full bg-primary text-white py-4 rounded-full font-bold text-lg hover:opacity-90 transition"
            >
              提交需求
            </button>
          </div>
          <p className="text-white/40 text-xs mt-4">提交后 24 小时内会有专人联系您</p>
        </div>
      </div>
    </section>
  )
}
