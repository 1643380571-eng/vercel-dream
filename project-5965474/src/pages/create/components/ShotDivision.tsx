
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Card from '../../../components/base/Card';
import { mockShots } from '../../../mocks/storyData';

interface ShotDivisionProps {
  storyData: any;
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function ShotDivision({ storyData, onNext, onBack }: ShotDivisionProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [shots, setShots] = useState<any>(null);

  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setShots(mockShots);
      setIsGenerating(false);
    }, 2000);
  };

  const handleRegenerate = () => {
    setShots(null);
  };

  const handleNext = () => {
    onNext(shots);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          分镜设计
        </h2>
        <p className="text-lg text-gray-600">
          AI将把你的故事分割成电影级镜头，并提供详细描述
        </p>
      </div>

      {!shots ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <i className="ri-film-line text-5xl text-white"></i>
          </div>
          <p className="text-gray-600 mb-8 text-lg">
            准备好将故事分割成镜头了吗？
          </p>
          <Button 
            size="lg" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <i className="ri-loader-4-line animate-spin mr-2"></i>
                正在生成分镜...
              </>
            ) : (
              <>
                <i className="ri-clapperboard-line mr-2"></i>
                生成分镜
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shots.map((shot: any) => (
              <Card key={shot.id} className="bg-gradient-to-br from-pink-50 to-purple-50">
                <div className="flex items-start gap-3 mb-3">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">{shot.shotNumber}</span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-gray-500 mb-1">
                      第{shot.chapterId}章 • {shot.duration}秒
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {shot.description}
                </p>
              </Card>
            ))}
          </div>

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
              variant="outline" 
              size="lg"
              onClick={handleRegenerate}
            >
              <i className="ri-refresh-line mr-2"></i>
              重新生成
            </Button>
            <Button 
              size="lg"
              onClick={handleNext}
            >
              下一步
              <i className="ri-arrow-right-line ml-2"></i>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
