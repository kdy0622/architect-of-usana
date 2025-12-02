
import React, { useState } from 'react';
import InputForm from './components/InputForm';
import BuildingDisplay from './components/BuildingDisplay';
import { BrandParams, GenerationState } from './types';
import { constructCrystalPrompt } from './services/geminiService';
import { Building2, Sparkles, MousePointerClick, Cpu, Copy, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [params, setParams] = useState<BrandParams>({
    productName: '',
    productType: '',
    ingredients: '',
    healthBenefit: '',
    fileName: '',
    aspectRatio: '16:9' // Default ratio
  });

  const [state, setState] = useState<GenerationState>({
    generatedPrompt: null
  });

  const handleGenerate = () => {
    const prompt = constructCrystalPrompt(params);
    setState({ generatedPrompt: prompt });
    
    // On mobile, scroll to result
    const resultElement = document.getElementById('result-section');
    if (resultElement) {
      setTimeout(() => {
        resultElement.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 relative overflow-x-hidden font-sans selection:bg-teal-100 selection:text-teal-900 pb-20">
      {/* Background: Blueprint Grid & Ambient Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid-slate-200 [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-20%] w-[80%] h-[60%] bg-blue-100/40 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-[40%] right-[-10%] w-[60%] h-[60%] bg-teal-100/40 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <header className="relative z-20 bg-white/90 backdrop-blur-xl border-b border-slate-200 sticky top-0 shadow-sm transition-all duration-300">
        <div className="max-w-5xl mx-auto px-4 py-3 md:py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg shadow-lg text-white">
              <Building2 className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-slate-900 leading-tight">
                USANA <span className="text-teal-600">Architect</span>
              </h1>
              <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">Crystal Structure Generator</span>
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-6 md:py-10 flex flex-col gap-8">
        
        {/* User Guide Section */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
            <div className="mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-teal-500" />
                    USANA Architect 사용 가이드
                </h2>
                <p className="text-slate-500 text-sm mt-1">
                    이 웹앱은 유사나 제품의 특징을 기반으로 멋진 크리스탈 건축물을 만들어드립니다.
                </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 relative">
                {/* Connector Lines for Desktop */}
                <div className="hidden md:block absolute top-1/2 left-[20%] right-[20%] h-[2px] bg-slate-100 -translate-y-1/2 z-0"></div>

                {/* Step 1 */}
                <div className="relative z-10 bg-white flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 shadow-sm">
                        <MousePointerClick className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="block text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">STEP 1</span>
                        <h3 className="font-bold text-slate-700">제품 선택</h3>
                        <p className="text-xs text-slate-400 mt-1">원하는 유사나 제품을<br/>선택하세요.</p>
                    </div>
                </div>

                {/* Step 2 */}
                <div className="relative z-10 bg-white flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100 shadow-sm">
                        <Cpu className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="block text-xs font-bold text-teal-600 uppercase tracking-wider mb-1">STEP 2</span>
                        <h3 className="font-bold text-slate-700">설계 생성</h3>
                        <p className="text-xs text-slate-400 mt-1">건축 설계 버튼을 눌러<br/>프롬프트를 만듭니다.</p>
                    </div>
                </div>

                {/* Step 3 */}
                <div className="relative z-10 bg-white flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center border border-rose-100 shadow-sm">
                        <Copy className="w-6 h-6" />
                    </div>
                    <div>
                        <span className="block text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">STEP 3</span>
                        <h3 className="font-bold text-slate-700">복사 후 Gemini 붙여넣기</h3>
                        <p className="text-xs text-slate-400 mt-1">설계지시서를 복사하여<br/>Gemini에 붙여넣으세요.</p>
                    </div>
                </div>
            </div>
        </section>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Column: Input Form */}
            <div className="w-full lg:w-[480px] flex-shrink-0 flex flex-col gap-6">
            <InputForm 
                params={params} 
                setParams={setParams} 
                onSubmit={handleGenerate}
            />
            </div>

            {/* Right Column: Result Display */}
            <div id="result-section" className="w-full flex-grow min-h-[400px]">
                <div className="sticky top-24">
                    <BuildingDisplay prompt={state.generatedPrompt} />
                </div>
            </div>
        </div>

      </main>
    </div>
  );
};

export default App;
