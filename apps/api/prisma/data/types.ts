export type Difficulty = 'OSON' | 'ORTA' | 'QIYIN';

/**
 * Demo shablon turi — bo'limga qarab tanlanadi, HTML generatori shuni o'qiydi.
 *
 * Ro'yxat `src/simulations/demoConfig.ts` dagi DEMO_TYPES bilan bir xil bo'lishi
 * shart. validate.ts ikkalasini solishtiradi va farq bo'lsa xato beradi.
 */
export type DemoType =
  | 'motion'
  | 'wave'
  | 'orbit'
  | 'vector'
  | 'fluid'
  | 'particles'
  | 'field'
  | 'ray';

// Quyidagi uchtasi Prisma Json ustunlariga yoziladi. Json turi indeks imzosini talab qiladi:
// u `type`da bor, `interface`da yo'q.
export type FormulaSeed = {
  latex: string;
  label: string;
};

export type ParamSeed = {
  key: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
};

export type SimConfigSeed = {
  demoType: DemoType;
  accent: string;
  formula: string;
  paramA: ParamSeed;
  paramB: ParamSeed;
};

export interface TopicSeed {
  code: string;
  slug: string;
  order: number;
  titleUz: string;
  titleEn: string;
  summary: string;
  theory: string;
  formulas: FormulaSeed[];
  keywords: string[];
  difficulty: Difficulty;
  sim: SimConfigSeed;
}

export interface SectionSeed {
  /** Fan. Yozilmagan bo'lsa — fizika. */
  subject?: 'matematika';
  code: string;
  slug: string;
  order: number;
  titleUz: string;
  titleEn: string;
  description: string;
  icon: string;
  color: string;
  topics: TopicSeed[];
}
