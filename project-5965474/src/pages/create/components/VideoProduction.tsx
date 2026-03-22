
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Card from '../../../components/base/Card';
import { useNavigate } from 'react-router-dom';

interface VideoProductionProps {
  framesData: any;
  onBack: () => void;
}

export default function VideoProduction({ framesData, onBack }: VideoProductionProps) {
  const [isProducing, setIsProducing] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handleProduce = () => {
    setIsProducing(true);
    setProgress(0);
    
    // Simulate video production progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsProducing(false);
          setVideoReady(true);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleDownload = () => {
    alert('你的视频已准备好下载！在实际应用中，这将下载视频文件。');
  };

  const handleShare = () => {
    alert('分享你的视频到社交媒体！在实际应用中，这将打开分享选项。');
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          视频制作
        </h2>
        <p className="text-lg text-gray-600">
          创建带有旁白的最终绘本视频
        </p>
      </div>

      {!videoReady ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <i className="ri-movie-2-line text-5xl text-white"></i>
          </div>
          
          {!isProducing ? (
            <>
              <p className="text-gray-600 mb-8 text-lg">
                所有画面已准备就绪！点击下方按钮制作视频。
              </p>
              <Button 
                size="lg" 
                onClick={handleProduce}
              >
                <i className="ri-video-add-line mr-2"></i>
                制作视频
              </Button>
            </>
          ) : (
            <div className="max-w-md mx-auto">
              <p className="text-gray-600 mb-4 text-lg">
                正在制作视频...
              </p>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div 
                  className="bg-gradient-to-r from-primary to-secondary h-4 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
              <p className="text-primary font-semibold text-xl">{progress}%</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-pink-50 to-purple-50">
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center">
                <i className="ri-check-line text-5xl text-white"></i>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                视频已完成！
              </h3>
              <p className="text-gray-600 mb-6">
                你的绘本视频已成功创建
              </p>
              
              {/* Video Preview */}
              <div className="max-w-2xl mx-auto mb-6 bg-black rounded-lg overflow-hidden">
                <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <i className="ri-play-circle-fill text-8xl text-white/80 cursor-pointer hover:text-white transition-colors"></i>
                  </div>
                  <img 
                    src="https://readdy.ai/api/search-image?query=Beautiful%20picture%20book%20video%20thumbnail%20showing%20magical%20forest%20adventure%20with%20young%20girl%20and%20animal%20friends%2C%20storybook%20illustration%20style%2C%20colorful%20whimsical%20art%2C%20professional%20video%20cover%20design&width=1920&height=1080&seq=videothumb001&orientation=landscape"
                    alt="视频缩略图"
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <Button size="lg" onClick={handleDownload}>
                  <i className="ri-download-line mr-2"></i>
                  下载视频
                </Button>
                <Button size="lg" variant="outline" onClick={handleShare}>
                  <i className="ri-share-line mr-2"></i>
                  分享
                </Button>
              </div>
            </div>
          </Card>

          <div className="flex justify-center gap-4 pt-4">
            <Button 
              variant="outline" 
              size="lg"
              onClick={onBack}
            >
              <i className="ri-arrow-left-line mr-2"></i>
              上一步
            </Button>
            <Button 
              size="lg"
              onClick={() => navigate('/create')}
            >
              <i className="ri-add-line mr-2"></i>
              创建新故事
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
