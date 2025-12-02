
import React, { useState } from 'react';
import { Copy, Check, FileText, Sparkles } from 'lucide-react';

interface BuildingDisplayProps {
  prompt: string | null;
}

const BuildingDisplay: React.FC<BuildingDisplayProps> = ({ prompt }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (prompt) {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!prompt) {
    return (
      <div className="w-full h-full min-h-[500px] bg-white/50 backdrop-blur-sm rounded-2xl border-2 border-dashed border-slate-300 flex flex-col items-center justify-center p-8 text-center shadow-inner">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-sm">
          <FileText className="w-10 h-10 text-slate-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-600 mb-2 font-serif">프롬프트 대기중</h3>
        <p className="text-slate-500 max-w-xs text-sm">왼쪽 패널에서 제품을 선택하고 생성 버튼을 눌러주세요.</p>
      </div>
    );
  }

  return (
    <div className="w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col h-full min-h-[500px]">
      <div className="bg-slate-50 p-4 border-b border-slate-200 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal-500 shadow-[0_0_8px_rgba(20,184,166,0.5)]"></span>
            <span className="text-slate-600 font-mono text-sm tracking-wide font-bold">GEMINI_MANUAL_PROMPT.txt</span>
        </div>
        <div className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Ready to Copy</div>
      </div>
      
      <div className="flex-grow p-6 md:p-8 overflow-auto bg-slate-50/30">
        <pre className="whitespace-pre-wrap font-mono text-slate-600 text-sm md:text-base leading-relaxed opacity-90">
            {prompt}
        </pre>
      </div>

      <div className="p-6 bg-white border-t border-slate-100 space-y-3">
        <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <h4 className="text-blue-800 font-bold text-sm mb-2 flex items-center gap-2">
                <SparklesIcon className="w-4 h-4" /> Gemini 이미지 생성 가이드
            </h4>
            <ul className="text-xs text-blue-700 space-y-1.5 list-disc pl-4">
                <li><strong>1단계:</strong> 위 프롬프트를 복사하여 Gemini 창에 붙여넣으세요.</li>
                <li><strong>2단계 (필수):</strong> <span className="underline font-bold">유사나 제품 설명서(PDF)</span> 전체를 Gemini에 함께 업로드하세요.</li>
                <li>AI가 PDF 내에서 선택한 제품({prompt.match(/'(.*?)'/)?.[1] || '제품'}) 페이지를 찾아 <strong>정확한 모양과 색상</strong>을 반영합니다.</li>
            </ul>
        </div>

        <button 
          onClick={handleCopy}
          className={`w-full py-4 rounded-xl font-bold text-lg tracking-wide shadow-lg transition-all transform flex items-center justify-center gap-3
            ${copied 
              ? 'bg-teal-600 text-white scale-[0.98]' 
              : 'bg-slate-800 text-white hover:bg-slate-700 hover:scale-[1.02] active:scale-[0.98]'
            }`}
        >
          {copied ? (
            <>
              <Check className="w-5 h-5" /> 복사 완료!
            </>
          ) : (
            <>
              <Copy className="w-5 h-5" /> 프롬프트 복사하기
            </>
          )}
        </button>
        <p className="text-center text-slate-400 text-xs mt-2">
            복사한 내용을 <a href="https://gemini.google.com" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline font-semibold">Google Gemini</a>에 PDF와 함께 붙여넣으세요.
        </p>
      </div>
    </div>
  );
};

const SparklesIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
);

export default BuildingDisplay;
