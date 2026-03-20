'use client'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-bold text-white">🎯 智获客</div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#pricing" className="text-white/80 hover:text-white transition">服务套餐</a>
          <a href="#cases" className="text-white/80 hover:text-white transition">成功案例</a>
          <a href="#contact" className="text-white/80 hover:text-white transition">联系方式</a>
          <a
            href="#booking"
            className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition"
          >
            立即预约
          </a>
        </div>
      </div>
    </nav>
  )
}
