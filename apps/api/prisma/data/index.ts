import { kinematika } from './01-kinematika';
import { dinamika } from './02-dinamika';
import { energiya } from './03-energiya';
import { impuls } from './04-impuls';
import { aylanmaHarakat } from './05-aylanma-harakat';
import { tebranish } from './06-tebranish';
import { gravitatsiya } from './07-gravitatsiya';
import { statika } from './08-statika';
import { suyuqlik } from './09-suyuqlik';
import { termodinamika } from './10-termodinamika';
import { elektr } from './11-elektr';
import { optika } from './12-optika';
import { atomFizikasi } from './13-atom-fizikasi';
import { nisbiylik } from './14-nisbiylik';
import { algebraBoshlangich } from './15-algebra-boshlangich';
import { algebraOrta } from './16-algebra-orta';
import { algebraYuqori } from './17-algebra-yuqori';
import { geometriyaBoshlangich } from './18-geometriya-boshlangich';
import { geometriyaOrta } from './19-geometriya-orta';
import { geometriyaYuqori } from './20-geometriya-yuqori';
import type { SectionSeed, TopicSeed } from './types';

export const sections: SectionSeed[] = [
  kinematika,
  dinamika,
  energiya,
  impuls,
  aylanmaHarakat,
  tebranish,
  gravitatsiya,
  statika,
  suyuqlik,
  termodinamika,
  elektr,
  optika,
  atomFizikasi,
  nisbiylik,
  algebraBoshlangich,
  algebraOrta,
  algebraYuqori,
  geometriyaBoshlangich,
  geometriyaOrta,
  geometriyaYuqori,
];

/** Barcha mavzular bitta tekis ro'yxatda (bo'lim slug'i bilan birga). */
export const allTopics: Array<TopicSeed & { sectionSlug: string }> = sections.flatMap((section) =>
  section.topics.map((topic) => ({ ...topic, sectionSlug: section.slug })),
);

export const SECTION_COUNT = sections.length;
export const TOPIC_COUNT = allTopics.length;

export * from './types';
