
import React, { useState } from 'react';
import InputForm from './components/InputForm';
import BuildingDisplay from './components/BuildingDisplay';
import { BrandParams, GenerationState } from './types';
import { constructCrystalPrompt } from './services/geminiService';
import { FlaskConical } from 'lucide-react';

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
  };

  // Main App Interface
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 relative overflow-x-hidden font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* Abstract Background - USANA Colors (White, Grey, Blue, Green) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-100/50 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-teal-100/50 rounded-full blur-[120px]"></div>
      </div>

      <header className="relative z-10 pt-6 pb-4 px-6 md:px-12 border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-teal-500 rounded-lg shadow-md">
              <FlaskConical className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-800">USANA Architect</h1>
              <p className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold">Product Visualization AI</p>
            </div>
          </div>
          <div className="hidden md:block">
             <span className="px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-500 text-xs font-semibold shadow-sm">
               USANA Health Sciences
             </span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
          
          {/* Left Column: Form */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="prose prose-slate">
               <h2 className="text-3xl text-slate-800 mb-2 font-bold tracking-tight">건강을 디자인하다.</h2>
               <p className="text-slate-600 leading-relaxed text-sm md:text-base">
                 제품 이미지, 성분, 효능 자료를 바탕으로 유사나 제품을 거대한 4층 구조의 크리스탈 랜드마크로 변환하는 AI 프롬프트를 생성하세요.
               </p>
            </div>
            <InputForm 
              params={params} 
              setParams={setParams} 
              onSubmit={handleGenerate}
            />
          </div>

          {/* Right Column: Visualization */}
          <div className="lg:col-span-7 w-full h-full">
            <BuildingDisplay prompt={state.generatedPrompt} />
          </div>

        </div>
      </main>
      
      <footer className="relative z-10 py-8 text-center text-slate-400 text-xs">
        <p>&copy; {new Date().getFullYear()} USANA Architect Tool. Built for Gemini.</p>
      </footer>
    </div>
  );
};

export default App;