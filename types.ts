export type ProductCategoryId = 'nutrition' | 'diet' | 'drink' | 'cosmetic';

export interface ProductPreset {
  id: string;
  category: ProductCategoryId;
  name: string;
  ingredients: string;
  benefit: string;
  colorTheme: string; // 제품 고유의 은은한 색상 테마
}

export interface BrandParams {
  productName: string;      // 제품명
  productType: string;      // 제품 종류 (영양제, 화장품 등)
  ingredients?: string;     // 4층: 성분 (옵션 - 비워두면 자동 분석)
  healthBenefit?: string;   // 2층: 효능/신체부위 (옵션 - 비워두면 자동 분석)
  fileName?: string;        // 업로드된 파일명 (참조용)
  aspectRatio: '16:9' | '9:16'; // 화면 비율
  colorTheme?: string;      // 은은한 틴트 색상
}

export interface GenerationState {
  generatedPrompt: string | null;
}