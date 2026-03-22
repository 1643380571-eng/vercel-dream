import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-pink-50 to-purple-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <i className="ri-book-open-line text-4xl bg-gradient-to-br from-pink-500 to-purple-600 bg-clip-text text-transparent"></i>
              </div>
              <span className="text-xl font-bold text-gray-800">故事绘本 AI</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              用AI的力量，将你的创意转化为精美的绘本视频。
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">产品</h4>
            <ul className="space-y-2">
              <li><Link to="/create" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">创作故事</Link></li>
              <li><a href="#features" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">功能特点</a></li>
              <li><a href="#how-it-works" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">使用指南</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">公司</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">关于我们</a></li>
              <li><a href="#contact" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">联系我们</a></li>
              <li><a href="#blog" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">博客</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 mb-4">关注我们</h4>
            <div className="flex gap-4">
              <a href="https://weibo.com" target="_blank" rel="nofollow noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <i className="ri-weibo-fill text-lg"></i>
              </a>
              <a href="https://wechat.com" target="_blank" rel="nofollow noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <i className="ri-wechat-fill text-lg"></i>
              </a>
              <a href="https://douyin.com" target="_blank" rel="nofollow noopener noreferrer" className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-all cursor-pointer">
                <i className="ri-tiktok-fill text-lg"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 故事绘本 AI. 保留所有权利。
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#privacy" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">隐私政策</a>
            <a href="#terms" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">服务条款</a>
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-colors cursor-pointer">Powered by Readdy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
