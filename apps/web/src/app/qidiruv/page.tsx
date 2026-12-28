import { redirect } from 'next/navigation';
export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  redirect(`/lab3d/index.html?q=${encodeURIComponent(searchParams.q ?? '')}`);
}
