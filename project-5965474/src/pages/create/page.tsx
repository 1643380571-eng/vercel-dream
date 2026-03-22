
import { useState } from 'react';
import Header from '../../components/feature/Header';
import Footer from '../../components/feature/Footer';
import StorylineGeneration from './components/StorylineGeneration';
import ChapterSelection from './components/ChapterSelection';
import ShotDivision from './components/ShotDivision';
import FrameDescription from './components/FrameDescription';
import PictureBookCreation from './components/PictureBookCreation';
import VideoProduction from './components/VideoProduction';

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [storyData, setStoryData] = useState<any>(null);
  const [shotsData, setShotsData] = useState<any>(null);
  const [framesData, setFramesData] = useState<any>(null);

  const steps = [
    { number: 1, title: '故事线', icon: 'ri-quill-pen-line' },
    { number: 2, title: '章节', icon: 'ri-book-open-line' },
    { number: 3, title: '分镜', icon: 'ri-film-line' },
    { number: 4, title: '画面', icon: 'ri-image-2-line' },
    { number: 5, title: '绘本', icon: 'ri-gallery-line' },
    { number: 6, title: '视频', icon: 'ri-video-line' }
  ];

  const handleNext = (data?: any) => {
    if (currentStep === 1 && data) setStoryData(data);
    if (currentStep === 3 && data) setShotsData(data);
    if (currentStep === 5 && data) setFramesData(data);
    setCurrentStep(prev => Math.min(prev + 1, 6));
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 font-sans">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* Progress Steps */}
          <div className="mb-12">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 flex items-center justify-center rounded-full transition-all duration-300 ${
                      currentStep >= step.number 
                        ? 'bg-gradient-to-br from-primary to-secondary text-white shadow-lg' 
                        : 'bg-white text-gray-400 border-2 border-gray-200'
                    }`}>
                      <i className={`${step.icon} text-xl`}></i>
                    </div>
                    <span className={`mt-2 text-sm font-medium ${
                      currentStep >= step.number ? 'text-primary' : 'text-gray-400'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-1 mx-2 transition-all duration-300 ${
                      currentStep > step.number ? 'bg-gradient-to-r from-primary to-secondary' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content Area */}
          <div className="bg-white rounded-2xl shadow-xl p-8 min-h-[600px]">
            {currentStep === 1 && <StorylineGeneration onNext={handleNext} />}
            {currentStep === 2 && <ChapterSelection storyData={storyData} onNext={handleNext} onBack={handleBack} />}
            {currentStep === 3 && <ShotDivision storyData={storyData} onNext={handleNext} onBack={handleBack} />}
            {currentStep === 4 && <FrameDescription shotsData={shotsData} onNext={handleNext} onBack={handleBack} />}
            {currentStep === 5 && <PictureBookCreation shotsData={shotsData} onNext={handleNext} onBack={handleBack} />}
            {currentStep === 6 && <VideoProduction framesData={framesData} onBack={handleBack} />}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
