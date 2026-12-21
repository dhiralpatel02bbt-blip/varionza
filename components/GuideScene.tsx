import { Check, Coffee, Download, Gem, Layers, Palette, Plus, Shirt, Target, Type } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

/**
 * One small illustration per setup step. Parts are laid out in their finished state and animate towards it
 * (.scene-* in globals.css), so reduced motion simply shows the result. `--d` is when each part starts.
 */
const at = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;
const card = "rounded-lg border border-[#E0E0E0] bg-white";

const Tick = ({ delay, className = "" }: { delay: number; className?: string }) => (
  <span className={`scene-pop grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#ED801D] text-white ${className}`} style={at(delay)}><Check size={12} strokeWidth={3.5} /></span>
);
const Row = ({ delay, icon, children, end }: { delay: number; icon?: ReactNode; children: ReactNode; end?: ReactNode }) => (
  <div className={`scene-in ${card} flex items-center gap-2.5 px-3 py-2.5 text-xs font-semibold`} style={at(delay)}>{icon}<span className="flex-1">{children}</span>{end}</div>
);
const Swatches = ({ delay, size }: { delay: number; size: string }) => (
  <div className="flex gap-1.5">{["#ED801D", "#222222", "#6688A9"].map((colour, i) => <span key={colour} className={`scene-pop rounded-full ${size}`} style={{ ...at(delay + i * 0.12), background: colour }} />)}</div>
);

const scenes = [
  // Welcome
  <div key="welcome" className="text-center">
    <span className="scene-pop mx-auto grid h-16 w-16 max-[339px]:h-12 max-[339px]:w-12 place-items-center rounded-full bg-white text-[#ED801D] shadow-[0_12px_28px_-12px_rgba(237,128,29,.6)]" style={at(0.15)}><Target size={32} /></span>
    <div className="mt-5 flex flex-wrap justify-center gap-2 max-[339px]:mt-3">{["Product options", "Custom text", "Swatches", "Add-on pricing"].map((goal, i) => <span key={goal} className={`scene-pop ${card} rounded-full px-3 py-1.5 text-xs font-semibold`} style={at(0.45 + i * 0.14)}>{goal}</span>)}</div>
  </div>,
  // Installation
  <div key="install" className={`scene-in ${card} p-4`} style={at(0.1)}>
    <div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]"><Download size={21} className="scene-drop" style={at(0.4)} /></span><div><p className="text-sm font-bold">VARIONZA</p><p className="text-[11px] text-[#666]">Shopify App Store</p></div></div>
    <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#EEE]"><div className="scene-fill h-full origin-left rounded-full bg-[#ED801D]" style={at(0.5)} /></div>
    <div className="scene-in mt-3 flex items-center gap-2 text-xs font-semibold" style={at(1.6)}><Tick delay={1.7} />Installed</div>
  </div>,
  // First option set
  <div key="set" className="space-y-2">
    <Row delay={0.2} icon={<Palette size={16} className="text-[#ED801D]" />} end={<Swatches delay={0.5} size="h-3.5 w-3.5" />}>Color</Row>
    <Row delay={0.6} icon={<Layers size={16} className="text-[#ED801D]" />} end={<span className="font-normal text-[#666]">S, M, L</span>}>Size</Row>
    <Row delay={1} icon={<Type size={16} className="text-[#ED801D]" />} end={<span className="font-normal text-[#666]">Text</span>}>Engraving</Row>
    <div className="scene-in flex items-center justify-center gap-1.5 rounded-lg border border-dashed border-[#ED801D] py-2 text-xs font-semibold text-[#B65D12]" style={at(1.35)}><Plus size={14} />Add option</div>
  </div>,
  // Assign products
  <div key="assign" className="grid grid-cols-3 gap-2.5">{[[Shirt, "T-shirt"], [Coffee, "Mug"], [Gem, "Ring"]].map(([Icon, label], i) => { const I = Icon as typeof Shirt; return <div key={label as string} className={`scene-in ${card} relative py-5 text-center`} style={at(0.15 + i * 0.12)}><I size={30} strokeWidth={1.5} className="mx-auto text-[#555]" /><p className="mt-2 text-[11px] font-semibold">{label as string}</p><Tick delay={0.8 + i * 0.3} className="absolute -right-1.5 -top-1.5" /></div>; })}</div>,
  // Enable storefront display
  <div key="enable" className={`scene-in ${card} overflow-hidden`} style={at(0.1)}>
    <div className="flex gap-1 border-b border-[#E0E0E0] px-3 py-2">{[0, 1, 2].map((dot) => <span key={dot} className="h-1.5 w-1.5 rounded-full bg-[#D5D5D5]" />)}</div>
    <div className="p-3.5">
      <div className="flex items-center justify-between text-xs font-semibold">App embed<span className="scene-track h-6 w-11 rounded-full bg-[#ED801D] p-0.5" style={at(0.7)}><span className="scene-knob block h-5 w-5 translate-x-5 rounded-full bg-white shadow" style={at(0.7)} /></span></div>
      <div className="scene-in mt-3 flex items-center justify-between gap-3 rounded-md bg-[#FFF1E5] p-2.5 text-[11px] font-semibold text-[#B65D12]" style={at(1.15)}>Options on product page<Swatches delay={1.35} size="h-3 w-3" /></div>
    </div>
  </div>,
  // Test on desktop and mobile
  <div key="test" className="relative h-36">
    <div className={`scene-in ${card} absolute left-0 top-0 w-[82%] p-3`} style={at(0.1)}><div className="flex gap-3"><span className="grid h-20 w-20 shrink-0 place-items-center rounded-md bg-[#F3EFEA] text-[#ED801D]"><Coffee size={34} strokeWidth={1.5} /></span><div className="flex-1 space-y-2 pt-1"><span className="block h-2 rounded-full bg-[#DDD]" /><span className="block h-2 w-2/3 rounded-full bg-[#EAEAEA]" /><Swatches delay={0.4} size="h-3.5 w-3.5" /></div></div></div>
    <div className={`scene-in ${card} absolute bottom-0 right-0 w-[32%] border-2 border-[#333] p-2 shadow-lg`} style={at(0.7)}><span className="grid h-12 place-items-center rounded bg-[#F3EFEA] text-[#ED801D]"><Coffee size={22} strokeWidth={1.5} /></span><div className="mt-2 flex justify-center"><Swatches delay={1} size="h-2.5 w-2.5" /></div><span className="mt-2 block h-2 rounded-full bg-[#ED801D]" /></div>
  </div>,
  // Common problems
  <div key="problems" className="space-y-2">{["Products assigned", "App embed active", "Options saved"].map((label, i) => <Row key={label} delay={0.15 + i * 0.15} end={<Tick delay={0.75 + i * 0.35} />}>{label}</Row>)}</div>,
];

export default function GuideScene({ step }: { step: number }) {
  return <div aria-hidden="true" className="mx-auto w-full max-w-64 select-none text-[#111]">{scenes[step]}</div>;
}
