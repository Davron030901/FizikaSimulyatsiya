import { ApiStatus } from '@/components/system/ApiStatus';
import { SECTION_COUNT, TOPIC_COUNT } from '@/lib/lab';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Loyiha haqida',
  alternates: { canonical: "/haqida" },
  description: "PhysicsLab UZ — o'zbek tilidagi interaktiv fizika va matematika simulyatsiyalari platformasi.",
};

export default function AboutPage() {
  return (
    <div className="container-page py-10">
      <h1 className="text-2xl font-bold tracking-tight">Loyiha haqida</h1>

      <div className="mt-6 max-w-2xl space-y-4 text-[15px] leading-relaxed text-muted-foreground">
        <p>
          PhysicsLab UZ — o&apos;zbek tilidagi interaktiv fizika va matematika simulyatsiyalari platformasi.
          Maqsad oddiy: formulani yodlash o&apos;rniga uning ortidagi hodisani ko&apos;rish.
        </p>
        <p>
          Laboratoriyada {SECTION_COUNT} ta bo&apos;lim va {TOPIC_COUNT} ta mavzu bor:
          fizikada kinematikadan yadro fizikasigacha, matematikada vektordan giperkubgacha. Har bir mavzuda nazariya, formulalar va
          interaktiv 3D simulyatsiya bor.
        </p>
        <p>
          Simulyatsiyalar brauzerning o&apos;zida ishlaydi: kompyuterda, planshetda va telefonda.
          Parametrni o&apos;zgartirsangiz, 3D model, natijalar va grafik shu zahoti yangilanadi.
        </p>
      </div>

      <dl className="mt-8 grid max-w-2xl grid-cols-3 gap-3">
        <Stat label="Bo'limlar" value={SECTION_COUNT} />
        <Stat label="Mavzular" value={TOPIC_COUNT} />
        <Stat label="3D simulyatsiyalar" value={TOPIC_COUNT} />
      </dl>

      <div className="mt-10 max-w-2xl">
        <ApiStatus />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-mono text-xl font-semibold">{value}</dd>
    </div>
  );
}
