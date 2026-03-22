
import Button from '../../../components/base/Button';
import Card from '../../../components/base/Card';

interface FrameDescriptionProps {
  shotsData: any;
  onNext: () => void;
  onBack: () => void;
}

export default function FrameDescription({ shotsData, onNext, onBack }: FrameDescriptionProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-800 mb-3">
          画面描述
        </h2>
        <p className="text-lg text-gray-600">
          查看每个镜头的详细画面描述
        </p>
      </div>

      <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
        {shotsData?.map((shot: any) => (
          <Card key={shot.id} className="bg-white border-l-4 border-primary">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{shot.shotNumber}</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-medium text-gray-500">
                    第{shot.chapterId}章
                  </span>
                  <span className="text-sm text-gray-400">•</span>
                  <span className="text-sm font-medium text-gray-500">
                    {shot.duration}秒
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  {shot.description}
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
        >
          下一步
          <i className="ri-arrow-right-line ml-2"></i>
        </Button>
      </div>
    </div>
  );
}
