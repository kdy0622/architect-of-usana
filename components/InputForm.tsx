
import React, { useRef } from 'react';
import { BrandParams } from '../types';
import { FileText, Leaf, Activity, Package, ShoppingBag, FlaskConical, Sparkles, ChevronDown, Monitor, Smartphone } from 'lucide-react';
import { USANA_PRODUCTS } from '../products';

interface InputFormProps {
  params: BrandParams;
  setParams: React.Dispatch<React.SetStateAction<BrandParams>>;
  onSubmit: () => void;
}

const InputForm: React.FC<InputFormProps> = ({ params, setParams, onSubmit }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: value }));
  };

  const handleProductSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    if (selectedId === "") {
        setParams(prev => ({ ...prev, productName: "", ingredients: "", healthBenefit: "", colorTheme: "" }));
        return;
    }

    const product = USANA_PRODUCTS.find(p => p.id === selectedId);
    if (product) {
        setParams(prev => ({
            ...prev,
            productName: product.name,
            ingredients: product.ingredients,
            healthBenefit: product.benefit,
            colorTheme: product.colorTheme
        }));
    }
  };

  const handleRatioChange = (ratio: '16:9' | '9:16') => {
    setParams(prev => ({ ...prev, aspectRatio: ratio }));
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-slate-200 p-6 md:p-8 rounded-2xl shadow-xl w-full flex flex-col gap-6">
      <div className="space-y-2 mb-2 border-b border-slate-100 pb-4">
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">제품 설계도 설정</h2>
        <p className="text-slate-500 text-sm">유사나 제품 설명서(PDF) 내용을 기반으로 자동으로 분석합니다.</p>
      </div>

      <div className="space-y-6">
        
        {/* Aspect Ratio Selector */}
        <div className="relative group">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                화면 비율 선택
            </label>
            <div className="flex gap-4">
                <button 
                    onClick={() => handleRatioChange('16:9')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${
                        params.aspectRatio === '16:9' 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-200' 
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                >
                    <Monitor className="w-5 h-5" />
                    <span className="text-sm font-bold">가로형 (16:9)</span>
                </button>
                <button 
                    onClick={() => handleRatioChange('9:16')}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${
                        params.aspectRatio === '9:16' 
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md ring-2 ring-blue-200' 
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                >
                    <Smartphone className="w-5 h-5" />
                    <span className="text-sm font-bold">세로형 (9:16)</span>
                </button>
            </div>
        </div>

        {/* Product Selector */}
        <div className="relative group">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-blue-600" /> 제품 선택 (자동 입력)
            </label>
            <div className="relative">
                <select 
                    onChange={handleProductSelect}
                    className="w-full bg-blue-50/50 border border-blue-200 text-slate-800 rounded-lg px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium cursor-pointer"
                >
                    <option value="">-- 직접 입력 또는 파일 분석 --</option>
                    <optgroup label="Nutrition (영양제)">
                        {USANA_PRODUCTS.filter(p => p.category === 'nutrition').map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </optgroup>
                    <optgroup label="Diet & Macro (다이어트/단백질)">
                        {USANA_PRODUCTS.filter(p => p.category === 'diet').map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </optgroup>
                    <optgroup label="Energy & Hydration (음료)">
                        {USANA_PRODUCTS.filter(p => p.category === 'drink').map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </optgroup>
                    <optgroup label="Celavive & Body (화장품/바디)">
                        {USANA_PRODUCTS.filter(p => p.category === 'cosmetic').map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                        ))}
                    </optgroup>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
        </div>

        {/* Product Name (Required) */}
        <div className="relative group">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                 제품명 (직접 수정 가능)
            </label>
            <input
                type="text"
                name="productName"
                value={params.productName}
                onChange={handleChange}
                placeholder="예: 헬스팩, 헤파실"
                className="w-full bg-white border border-slate-300 text-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder-slate-400 font-medium"
            />
        </div>

        {/* Level 4: Ingredients (Optional) */}
        <div className="relative group">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-green-600" /> 4층: 주요 성분
            </div>
            <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> 자동 분석 가능
            </span>
          </label>
          <input
            type="text"
            name="ingredients"
            value={params.ingredients || ''}
            onChange={handleChange}
            placeholder="제품 선택 시 자동 입력됨"
            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white transition-all placeholder-slate-400"
          />
        </div>

        {/* Level 3: Manufacturing (Static) */}
        <div className="relative group">
            <div className="flex items-center gap-2 text-slate-400 mb-2 px-1">
                <FlaskConical className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">3층: 제조 공정 (USANA InCelligence)</span>
            </div>
            <div className="w-full bg-slate-100/50 border border-slate-200 text-slate-400 rounded-lg px-4 py-2 text-sm italic">
                자동 설정: 첨단 과학 연구소 및 제조 시설
            </div>
        </div>

        {/* Level 2: Benefits (Optional) */}
        <div className="relative group">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2 justify-between">
            <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-rose-500" /> 2층: 건강 효능
            </div>
            <span className="text-[10px] bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> 자동 분석 가능
            </span>
          </label>
          <input
            type="text"
            name="healthBenefit"
            value={params.healthBenefit || ''}
            onChange={handleChange}
            placeholder="제품 선택 시 자동 입력됨"
            className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all placeholder-slate-400"
          />
        </div>
        
        {/* Level 1: Store (Static) */}
         <div className="relative group">
            <div className="flex items-center gap-2 text-slate-400 mb-2 px-1">
                <ShoppingBag className="w-4 h-4" />
                <span className="text-xs font-bold uppercase">1층: USANA 플래그십 스토어</span>
            </div>
            <div className="w-full bg-slate-100/50 border border-slate-200 text-slate-400 rounded-lg px-4 py-2 text-sm italic">
                자동 설정: 상담 센터 및 제품 체험 매장
            </div>
        </div>

      </div>

      <button
        onClick={onSubmit}
        disabled={!params.productName}
        className={`mt-4 w-full py-4 px-6 rounded-xl font-bold text-lg tracking-wide shadow-lg transition-all transform flex items-center justify-center gap-2
          ${(!params.productName)
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-500 hover:to-teal-400 text-white hover:scale-[1.02] active:scale-[0.98] shadow-blue-500/20'
          }`}
      >
        <FileText className="w-5 h-5" /> 프롬프트 생성하기
      </button>
    </div>
  );
};

export default InputForm;
