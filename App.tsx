
import React, { useState } from 'react';
import InputForm from './components/InputForm';
import BuildingDisplay from './components/BuildingDisplay';
import { BrandParams, GenerationState } from './types';
import { constructCrystalPrompt } from './services/geminiService';
import { Building2, Sparkles, ChevronRight } from 'lucide-react';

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

      <main className="relative z-10 max-w-5xl mx-auto px-4 py-6 md:py-8 flex flex-col gap-6">
        
        {/* Compact User Guide Section */}
        <section className="bg-white/90 backdrop-blur-sm rounded-xl border border-slate-200 shadow-sm py-3 px-4 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                 <div className="p-1.5 bg-slate-100 rounded-full">
                    <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                 </div>
                 <h2 className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                    사용 가이드
                 </h2>
            </div>
            
            <div className="w-full flex items-center justify-between sm:justify-end gap-2 text-xs font-medium text-slate-500">
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex-1 sm:flex-none justify-center">
                    <span className="w-4 h-4 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full font-bold text-[10px]">1</span>
                    제품 선택
                </div>
                <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex-1 sm:flex-none justify-center">
                    <span className="w-4 h-4 flex items-center justify-center bg-teal-100 text-teal-600 rounded-full font-bold text-[10px]">2</span>
                    설계 생성
                </div>
                <ChevronRight className="w-3 h-3 text-slate-300 shrink-0" />
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-lg border border-slate-100 flex-1 sm:flex-none justify-center">
                    <span className="w-4 h-4 flex items-center justify-center bg-rose-100 text-rose-600 rounded-full font-bold text-[10px]">3</span>
                    복사 & Gemini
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