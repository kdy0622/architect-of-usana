
import React from 'react';
import { BrandParams } from '../types';
import { 
  Leaf, Activity, ShoppingBag, FlaskConical, Sparkles, ChevronDown, 
  Monitor, Smartphone, Package, CheckCircle2 
} from 'lucide-react';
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

  // Helper to check if a step is filled
  const isFilled = (val?: string) => val && val.length > 0;

  return (
    <div className="flex flex-col gap-8">
      
      {/* 1. Configuration Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-6 h-[1px] bg-slate-300"></span>
            기본 설정
            <span className="flex-grow h-[1px] bg-slate-300"></span>
        </h3>

        {/* Aspect Ratio Cards */}
        <div className="grid grid-cols-2 gap-3">
            <button 
                onClick={() => handleRatioChange('16:9')}
                className={`relative overflow-hidden p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3
                    ${params.aspectRatio === '16:9' 
                    ? 'bg-white border-blue-600 shadow-md' 
                    : 'bg-slate-50 border-transparent text-slate-400 hover:bg-white hover:border-slate-200'
                }`}
            >
                <Monitor className={`w-8 h-8 ${params.aspectRatio === '16:9' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={`text-sm font-bold ${params.aspectRatio === '16:9' ? 'text-slate-800' : 'text-slate-500'}`}>가로형 (16:9)</span>
                {params.aspectRatio === '16:9' && <div className="absolute top-2 right-2 text-blue-600"><CheckCircle2 className="w-4 h-4" /></div>}
            </button>
            <button 
                onClick={() => handleRatioChange('9:16')}
                className={`relative overflow-hidden p-4 rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3
                    ${params.aspectRatio === '9:16' 
                    ? 'bg-white border-blue-600 shadow-md' 
                    : 'bg-slate-50 border-transparent text-slate-400 hover:bg-white hover:border-slate-200'
                }`}
            >
                <Smartphone className={`w-8 h-8 ${params.aspectRatio === '9:16' ? 'text-blue-600' : 'text-slate-400'}`} />
                <span className={`text-sm font-bold ${params.aspectRatio === '9:16' ? 'text-slate-800' : 'text-slate-500'}`}>세로형 (9:16)</span>
                {params.aspectRatio === '9:16' && <div className="absolute top-2 right-2 text-blue-600"><CheckCircle2 className="w-4 h-4" /></div>}
            </button>
        </div>

        {/* Product Dropdown */}
        <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Package className="h-5 w-5 text-slate-400" />
            </div>
            <select 
                onChange={handleProductSelect}
                className="w-full pl-12 pr-10 py-4 bg-white border border-slate-200 rounded-xl text-slate-800 font-bold shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none appearance-none transition-all cursor-pointer text-base"
            >
                <option value="">제품 선택 (자동 완성)</option>
                <optgroup label="Nutrition (영양제)">
                    {USANA_PRODUCTS.filter(p => p.category === 'nutrition').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </optgroup>
                <optgroup label="Diet & Macro (다이어트)">
                    {USANA_PRODUCTS.filter(p => p.category === 'diet').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </optgroup>
                <optgroup label="Energy & Hydration (음료)">
                    {USANA_PRODUCTS.filter(p => p.category === 'drink').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </optgroup>
                <optgroup label="Celavive & Body (화장품)">
                    {USANA_PRODUCTS.filter(p => p.category === 'cosmetic').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                </optgroup>
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
        </div>
      </section>

      {/* 2. Building Structure Section */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
            <span className="w-6 h-[1px] bg-slate-300"></span>
            건축 구조 (4층)
            <span className="flex-grow h-[1px] bg-slate-300"></span>
        </h3>

        <div className="relative pl-8 space-y-4">
            {/* Structural Line */}
            <div className="absolute left-3 top-2 bottom-2 w-0.5 bg-gradient-to-b from-green-300 via-blue-300 to-slate-300 rounded-full"></div>

            {/* Level 4: Ingredients */}
            <div className="relative group">
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-green-500 flex items-center justify-center z-10 shadow-sm">
                    <span className="text-[10px] font-bold text-green-600">4F</span>
                </span>
                <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-green-500 focus-within:border-green-500 transition-all">
                    <div className="flex items-center gap-2 px-3 pt-2">
                        <Leaf className="w-4 h-4 text-green-500" />
                        <label className="text-xs font-bold text-slate-500 uppercase">Nature (주요 성분)</label>
                        {isFilled(params.ingredients) && <Sparkles className="w-3 h-3 text-green-500 ml-auto animate-pulse" />}
                    </div>
                    <input
                        type="text"
                        name="ingredients"
                        value={params.ingredients || ''}
                        onChange={handleChange}
                        placeholder="성분 (제품 선택 시 자동)"
                        className="w-full px-3 py-2 bg-transparent text-slate-800 font-medium placeholder-slate-300 focus:outline-none"
                    />
                </div>
            </div>

            {/* Level 3: Science */}
            <div className="relative group opacity-80">
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-blue-400 flex items-center justify-center z-10 shadow-sm">
                    <span className="text-[10px] font-bold text-blue-500">3F</span>
                </span>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 border-dashed flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <FlaskConical className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-bold text-slate-500">Science & Lab (제조 공정)</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">STATIC</span>
                </div>
            </div>

            {/* Level 2: Benefit */}
            <div className="relative group">
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-rose-500 flex items-center justify-center z-10 shadow-sm">
                    <span className="text-[10px] font-bold text-rose-600">2F</span>
                </span>
                <div className="bg-white p-1 rounded-xl border border-slate-200 shadow-sm focus-within:ring-2 focus-within:ring-rose-500 focus-within:border-rose-500 transition-all">
                    <div className="flex items-center gap-2 px-3 pt-2">
                        <Activity className="w-4 h-4 text-rose-500" />
                        <label className="text-xs font-bold text-slate-500 uppercase">Efficacy (건강 효능)</label>
                         {isFilled(params.healthBenefit) && <Sparkles className="w-3 h-3 text-rose-500 ml-auto animate-pulse" />}
                    </div>
                    <input
                        type="text"
                        name="healthBenefit"
                        value={params.healthBenefit || ''}
                        onChange={handleChange}
                        placeholder="효능 (제품 선택 시 자동)"
                        className="w-full px-3 py-2 bg-transparent text-slate-800 font-medium placeholder-slate-300 focus:outline-none"
                    />
                </div>
            </div>

            {/* Level 1: Store */}
            <div className="relative group opacity-80">
                <span className="absolute -left-8 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-2 border-slate-400 flex items-center justify-center z-10 shadow-sm">
                    <span className="text-[10px] font-bold text-slate-500">1F</span>
                </span>
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 border-dashed flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-bold text-slate-500">Brand Flagship Store</span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">STATIC</span>
                </div>
            </div>
        </div>
      </section>

      {/* Generate Button */}
      <button
        onClick={onSubmit}
        disabled={!params.productName}
        className={`w-full py-4 rounded-xl font-bold text-lg tracking-wide shadow-xl transition-all transform flex items-center justify-center gap-2 mb-8
          ${(!params.productName)
            ? 'bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300' 
            : 'bg-slate-900 text-white hover:bg-teal-600 hover:shadow-teal-500/30 active:scale-[0.98]'
          }`}
      >
        <Sparkles className="w-5 h-5" /> 크리스탈 건축 설계 생성하기
      </button>

    </div>
  );
};

export default InputForm;
