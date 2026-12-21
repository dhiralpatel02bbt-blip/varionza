import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export default function FeatureCard({ icon: Icon, title, description, href = "/features" }: { icon: LucideIcon; title: string; description: string; href?: string }) {
  return (
    <article className="group border-t-2 border-[#E8E8E8] pt-6 transition-colors hover:border-[#ED801D]">
      <div data-icon className="mb-5 grid h-11 w-11 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]"><Icon size={21} className="transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6" /></div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-3 sm:min-h-20 text-sm leading-7 text-[#666]">{description}</p>
      <Link href={href} className="mt-4 inline-block text-sm font-bold text-[#ED801D]">Learn more <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span></Link>
    </article>
  );
}
