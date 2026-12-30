import { SECTION_COUNT, TOPIC_COUNT } from '@/lib/lab';
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'PhysicsLab UZ — Interaktiv fizika va matematika simulyatsiyalari',
    short_name: 'PhysicsLab',
    description:
      `O'zbek tilidagi interaktiv 3D fizika va matematika simulyatsiyalari: ${SECTION_COUNT} bo'lim, ${TOPIC_COUNT} mavzu.`,
    lang: 'uz',
    start_url: '/',
    display: 'standalone',
    orientation: 'any',
    background_color: '#f8fafc',
    theme_color: '#3b82f6',
    categories: ['education', 'science'],
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  };
}
