
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Card from '../../../components/base/Card';
import { mockFrames } from '../../../mocks/storyData';

interface PictureBookCreationProps {
  shotsData: any;
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function PictureBookCreation({ shotsData, onNext, onBack }: PictureBookCreationProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [frames, setFrames] = useState<any>(null);
  const [generatingIndex, setGeneratingIndex] = useState(-1);

  const handleGenerate = () => {
    setIsGenerating(true);
    setFrames([]);
    
    // Simulate progressive generation
    shotsData?.forEach((shot: any, index: number) => {
      setTimeout(() => {
        setGeneratingIndex(index);
        setFrames((prev: any) => [...(prev || []), mockFrames[index]]);
        
        if (index === shotsData.length - 1) {
          setIsGenerating(false);
          setGeneratingIndex(-1);
        }
      }, (index + 1) * 1500);
    });
  };

  const handleNext = () => {
    onNext(frames);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          绘本创建
        </h2>
        <p className="text-lg text-gray-600">
          为你的故事生成精美的插画画面
        </p>
      </div>

      {!frames || frames.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
            <i className="ri-image-add-line text-5xl text-white"></i>
          </div>
          <p className="text-gray-600 mb-8 text-lg">
            准备好创建绘本画面了吗？
          </p>
          <Button 
            size="lg" 
            onClick={handleGenerate}
            disabled={isGenerating}
          >
            {isGenerating ? (
              <>
                <i className="ri-loader-4-line animate-spin mr-2"></i>
                正在生成画面...
              </>
            ) : (
              <>
                <i className="ri-palette-line mr-2"></i>
                生成绘本
              </>
            )}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[500px] overflow-y-auto pr-2">
            {frames.map((frame: any, index: number) => (
              <Card key={frame.id} className="overflow-hidden p-0">
                <div className="relative w-full h-48">
                  <img 
                    src={frame.imageUrl} 
                    alt={`画面 ${frame.id}`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-3 left-3 w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{frame.id}</span>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-700 leading-relaxed text-sm">
                    {frame.script}
                  </p>
                </div>
              </Card>
            ))}
            
            {isGenerating && generatingIndex >= 0 && (
              <Card className="flex items-center justify-center h-48 bg-gradient-to-br from-pink-50 to-purple-50">
                <div className="text-center">
                  <i className="ri-loader-4-line animate-spin text-4xl text-primary mb-2"></i>
                  <p className="text-gray-600">正在生成第{generatingIndex + 2}帧...</p>
                </div>
              </Card>
            )}
          </div>

          <div className="flex justify-center gap-4 pt-4">
            <Button 
              variant="outline" 
              size="lg"
              onClick={onBack}
              disabled={isGenerating}
            >
              <i className="ri-arrow-left-line mr-2"></i>
              上一步
            </Button>
            <Button 
              size="lg"
              onClick={handleNext}
              disabled={isGenerating || frames.length < shotsData?.length}
            >
              生成视频
              <i className="ri-arrow-right-line ml-2"></i>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
