
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Textarea from '../../../components/base/Textarea';
import Card from '../../../components/base/Card';
import { mockStoryline } from '../../../mocks/storyData';

interface StorylineGenerationProps {
  onNext: (data: any) => void;
}

export default function StorylineGeneration({ onNext }: StorylineGenerationProps) {
  const [userInput, setUserInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<any>(null);

  const handleGenerate = () => {
    if (!userInput.trim()) return;
    
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedStory(mockStoryline);
      setIsGenerating(false);
    }, 2000);
  };

  const handleRegenerate = () => {
    setGeneratedStory(null);
    setUserInput('');
  };

  const handleNext = () => {
    onNext(generatedStory);
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          故事线生成
        </h2>
        <p className="text-lg text-gray-600">
          输入你的故事创意，让AI为你创建包含章节的完整故事线
        </p>
      </div>

      {!generatedStory ? (
        <div className="space-y-6">
          <Textarea
            label="你的故事创意"
            placeholder="例如：一个小女孩发现了一片神奇的森林，和会说话的动物们一起展开冒险..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            rows={6}
            className="text-base"
          />
          
          <div className="flex justify-center">
            <Button 
              size="lg" 
              onClick={handleGenerate}
              disabled={!userInput.trim() || isGenerating}
            >
              {isGenerating ? (
                <>
                  <i className="ri-loader-4-line animate-spin mr-2"></i>
                  正在生成故事...
                </>
              ) : (
                <>
                  <i className="ri-magic-line mr-2"></i>
                  生成故事线
                </>
              )}
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <Card className="bg-gradient-to-br from-pink-50 to-purple-50">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {generatedStory.title}
            </h3>
            
            <div className="space-y-4">
              {generatedStory.chapters.map((chapter: any) => (
                <div key={chapter.id} className="bg-white rounded-lg p-4">
                  <h4 className="font-semibold text-primary mb-2">
                    {chapter.title}
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    {chapter.content}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div className="flex justify-center gap-4">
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
