export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-dark to-darkBlue text-white pt-24 pb-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          🎯 智获客
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          帮助小微电商企业通过 OpenClaw 实现自动获客<br />
          节省人工与营销成本，快速提升业绩
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#booking"
            className="bg-primary text-white px-10 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform"
          >
            立即预约咨询
          </a>
          <a
            href="#cases"
            className="border border-white/30 text-white px-10 py-4 rounded-full text-lg hover:bg-white/10 transition"
          >
            查看成功案例
          </a>
        </div>
      </div>
    </section>
  )
}
