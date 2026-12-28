import topics from './lab-index.json';

/**
 * 3D laboratoriyadagi mavzu va bo'limlar soni. Ro'yxatni tools/build-labs.mjs
 * yozadi, shuning uchun sahifalardagi sonlar mavzu qo'shilganda ham to'g'ri qoladi.
 */
export const TOPIC_COUNT = topics.length;
export const SECTION_COUNT = new Set(topics.map((topic) => topic.section)).size;
