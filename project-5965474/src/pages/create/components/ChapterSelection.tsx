
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Card from '../../../components/base/Card';

interface ChapterSelectionProps {
  storyData: any;
  onNext: () => void;
  onBack: () => void;
}

export default function ChapterSelection({ storyData, onNext, onBack }: ChapterSelectionProps) {
  const [selectedChapters, setSelectedChapters] = useState<number[]>(
    storyData?.chapters?.map((c: any) => c.id) || []
  );

  const toggleChapter = (chapterId: number) => {
    setSelectedChapters(prev => 
      prev.includes(chapterId) 
        ? prev.filter(id => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          章节选择
        </h2>
        <p className="text-lg text-gray-600">
          审核并选择你想要包含在绘本中的章节
        </p>
      </div>

      <div className="space-y-4">
        {storyData?.chapters?.map((chapter: any) => (
          <Card 
            key={chapter.id}
            className={`cursor-pointer transition-all duration-300 ${
              selectedChapters.includes(chapter.id)
                ? 'border-2 border-primary bg-gradient-to-br from-pink-50 to-purple-50'
                : 'border-2 border-gray-200 hover:border-gray-300'
            }`}
            onClick={() => toggleChapter(chapter.id)}
          >
            <div className="flex items-start gap-4">
              <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full ${
                selectedChapters.includes(chapter.id)
                  ? 'bg-primary text-white'
                  : 'bg-gray-200 text-gray-500'
              }`}>
                {selectedChapters.includes(chapter.id) ? (
                  <i className="ri-check-line"></i>
                ) : (
                  <span className="text-sm">{chapter.id}</span>
                )}
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-gray-800 mb-2">
                  {chapter.title}
                </h4>
                <p className="text-gray-600 leading-relaxed">
                  {chapter.content}
                </p>
              </div>
            </div>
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
          size="lg"
          onClick={onNext}
          disabled={selectedChapters.length === 0}
        >
          下一步
          <i className="ri-arrow-right-line ml-2"></i>
        </Button>
      </div>
    </div>
  );
}
