import { notFound } from "next/navigation";
import SectionPage from "@/components/SectionPage";
import { SECTIONS, type Section } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() {
  return SECTIONS.map((page) => ({ page }));
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!SECTIONS.includes(page as Section)) notFound();
  return <SectionPage id={page as Section} />;
}
