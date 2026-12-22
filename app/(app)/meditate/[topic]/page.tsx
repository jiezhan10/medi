import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROGRAMS, program } from "@/lib/programs";
import ProgramScreen from "@/components/ProgramScreen";

export const dynamicParams = false;

// Every guided program has its own page: /meditate/body/, /meditate/sleep/ (Falling asleep) and so on. The silent timer is /meditate/timer/.
export function generateStaticParams() {
  return PROGRAMS.filter((p) => p.topic).map((p) => ({ topic: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }): Promise<Metadata> {
  const p = program((await params).topic);
  return { title: p ? `${p.name} | Fieldnote` : "Fieldnote", description: p?.intro };
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const p = program((await params).topic);
  if (!p || !p.topic) notFound();
  return <ProgramScreen programId={p.id} />;
}
