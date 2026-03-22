
import { Link } from 'react-router-dom';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import Button from '../../components/base/Button';
import Card from '../../components/base/Card';

export default function HomePage() {
  const features = [
    {
      icon: 'ri-quill-pen-line',
      title: 'AI故事生成',
      description: '将简单的文字转化为完整、引人入胜的故事线，包含章节和叙事流程。'
    },
    {
      icon: 'ri-film-line',
      title: '智能分镜',
      description: '自动将故事分割成电影级镜头，并提供详细的画面描述。'
    },
    {
      icon: 'ri-image-2-line',
      title: '精美插画',
      description: '生成令人惊艳的绘本画面，用AI艺术让你的故事栩栩如生。'
    },
    {
      icon: 'ri-video-line',
      title: '视频制作',
      description: '将画面无缝连接成完整视频，配上专业的旁白配音。'
    },
    {
      icon: 'ri-edit-line',
      title: '完全掌控',
      description: '可以审核并重新生成任何步骤，直到你完全满意为止。'
    },
    {
      icon: 'ri-download-line',
      title: '轻松导出',
      description: '下载完成的绘本视频，与全世界分享你的作品。'
    }
  ];

  const steps = [
    {
      number: '01',
      title: '输入创意',
      description: '从一个简单的文字提示开始，描述你的故事概念或主题。'
    },
    {
      number: '02',
      title: '生成故事线',
      description: 'AI创建包含章节的完整故事。可以审核并按需重新生成。'
    },
    {
      number: '03',
      title: '画面描述',
      description: '故事被分割成镜头，每个画面都有详细的视觉描述。'
    },
    {
      number: '04',
      title: '创建插画',
      description: '根据描述生成精美的绘本画面。'
    },
    {
      number: '05',
      title: '制作视频',
      description: '画面配上旁白，连接成你的最终视频杰作。'
    }
  ];

  return (
    <div className="min-h-screen bg-white font-sans">
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://readdy.ai/api/search-image?query=Magical%20whimsical%20storybook%20world%20with%20floating%20books%20colorful%20sparkles%20dreamy%20clouds%20fantasy%20landscape%20soft%20pastel%20colors%20enchanting%20atmosphere%20children%20illustration%20style%20artistic%20background%20perfect%20for%20storytelling&width=1920&height=1080&seq=hero001&orientation=landscape)'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 text-center w-full">
          <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
            将创意转化为
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">
              精美绘本视频
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            用AI创作精美的动画故事书。从简单文字到完整视频，包含精美插画和旁白配音。
          </p>
          <div className="flex gap-6 justify-center">
            <Link to="/create">
              <Button size="lg" className="text-lg">
                <i className="ri-magic-line mr-2"></i>
                开始创作
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-primary">
              <i className="ri-play-circle-line mr-2"></i>
              观看演示
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">
              强大功能
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              轻松创建专业绘本视频所需的一切
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} hover>
                <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-primary to-secondary rounded-xl mb-4">
                  <i className={`${feature.icon} text-3xl text-white`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">
              使用指南
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              五个简单步骤，创建你的绘本视频
            </p>
          </div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-24 h-24 flex items-center justify-center bg-gradient-to-br from-primary to-secondary rounded-2xl">
                  <span className="text-4xl font-bold text-white">{step.number}</span>
                </div>
                <div className="flex-1 pt-4">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/create">
              <Button size="lg">
                <i className="ri-rocket-line mr-2"></i>
                立即开始创作
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-primary via-secondary to-purple text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">
            准备好让故事栩栩如生了吗？
          </h2>
          <p className="text-xl mb-10 leading-relaxed opacity-90">
            加入数千名创作者的行列，用故事绘本 AI 制作精彩的绘本视频
          </p>
          <Link to="/create">
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              <i className="ri-sparkling-line mr-2"></i>
              创建你的第一个视频
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
