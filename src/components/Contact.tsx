export default function Contact() {
  return (
    <section id="contact" className="py-16 px-4 text-center">
      <h2 className="text-3xl font-bold text-dark mb-4">📱 联系我们</h2>
      <p className="text-gray-500 mb-8">添加微信，快速沟通</p>
      <div className="flex flex-col items-center gap-4">
        <div className="w-48 h-48 bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
          <div className="text-center text-gray-400">
            <div className="text-4xl mb-2">👇</div>
            <p className="text-sm">微信二维码</p>
          </div>
        </div>
        <div className="text-lg">
          微信号：<span className="font-bold text-dark">tigerAI2</span>
        </div>
        <p className="text-gray-400 text-sm">扫描上方二维码或搜索微信号添加</p>
      </div>
    </section>
  )
}
