import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* 导航栏 */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-xl font-bold text-slate-800 dark:text-white">
              Alfie Tao
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">关于我</a>
              <a href="#skills" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">技能</a>
              <a href="#works" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">作品</a>
              <a href="#achievements" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">成就</a>
              <a href="#contact" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">联系</a>
            </div>
          </div>
        </div>
      </nav>

      {/* 英雄区域 */}
      <section id="about" className="pt-24 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight">
                  你好，我是
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                    Alfie Tao
                  </span>
                </h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
                  专注于现代技术栈的开发者，致力于 AI 与技术的深度融合，推动创新解决方案的实现。
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-800 dark:text-blue-300 text-sm font-medium">
                  React 专家
                </div>
                <div className="px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full text-green-800 dark:text-green-300 text-sm font-medium">
                  AI 技术
                </div>
                <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-800 dark:text-purple-300 text-sm font-medium">
                  团队管理
                </div>
              </div>

              <div className="flex space-x-4">
                <a href="#contact" className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg font-medium hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
                  联系我
                </a>
                <a href="#works" className="px-8 py-3 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  查看作品
                </a>
              </div>
            </div>
            
            <div className="relative">
              <div className="w-80 h-80 mx-auto bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-6xl font-bold text-white">AT</div>
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-pink-400 rounded-full opacity-80"></div>
            </div>
          </div>
        </div>
      </section>

      {/* 技能区域 */}
      <section id="skills" className="py-16 px-6 bg-white/50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">我的技能</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">精通现代技术栈，专注 AI 与技术的融合</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">⚛️</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">前端开发</h3>
              <p className="text-slate-600 dark:text-slate-300">精通 React、Vue、TypeScript 等现代技术栈，有大型应用架构设计经验</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">AI 技术</h3>
              <p className="text-slate-600 dark:text-slate-300">深入研究 AI 与技术融合，专注 D2C、Copilot 等前沿技术</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">团队管理</h3>
              <p className="text-slate-600 dark:text-slate-300">丰富的技术团队管理经验，善于规划技术方向和推动团队创新</p>
            </div>
          </div>
        </div>
      </section>

      {/* 作品区域 */}
      <section id="works" className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">我的作品</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">创新技术解决方案的实践</p>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  AI 驱动的多平台内容发布工具
                </h3>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-6">
                  一次创作，智能适配公众号、知乎、掘金、知识星球、视频号、抖音、B站、小红书等平台格式
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full text-sm">AI 技术</span>
                  <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm">内容创作</span>
                  <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 rounded-full text-sm">多平台适配</span>
                </div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl h-64 flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-4xl mb-2">🚀</div>
                  <div className="text-lg font-semibold">项目展示</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 成就区域 */}
      <section id="achievements" className="py-16 px-6 bg-white/50 dark:bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">我的成就</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">技术路上的重要里程碑</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center">
              <div className="text-3xl mb-4">🏆</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">技术领导力</h3>
              <p className="text-slate-600 dark:text-slate-300">成功带领技术团队完成多个大型项目</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center">
              <div className="text-3xl mb-4">💡</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">创新实践</h3>
              <p className="text-slate-600 dark:text-slate-300">在 AI 技术应用方面取得突破性进展</p>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg text-center">
              <div className="text-3xl mb-4">🌟</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">行业影响</h3>
              <p className="text-slate-600 dark:text-slate-300">推动技术社区发展和知识分享</p>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式区域 */}
      <section id="contact" className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">联系我</h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-12">让我们一起创造更多可能</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <a href="#" className="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">📱</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">公众号</h3>
              <p className="text-slate-600 dark:text-slate-300">xxx</p>
            </a>
            
            <a href="#" className="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">💬</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">微信</h3>
              <p className="text-slate-600 dark:text-slate-300">xxx</p>
            </a>
            
            <a href="#" className="group bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">📝</div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">知乎</h3>
              <p className="text-slate-600 dark:text-slate-300">xxx</p>
            </a>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="py-8 px-6 bg-slate-900 dark:bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400">© 2024 Alfie Tao. 保留所有权利。</p>
        </div>
      </footer>
    </div>
  );
}
