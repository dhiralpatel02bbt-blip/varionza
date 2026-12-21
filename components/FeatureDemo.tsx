"use client";

import { Check, ChevronDown, FileImage, Shirt, Upload } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Small illustrations of each option type in use. Every demo is a pure function of `step`, and CSS transitions
 * do the movement between steps. The last step is the resting state, so it is also what is server-rendered and
 * what visitors with reduced motion see.
 */
type Demo = { steps: number; interval: number; render: (step: number) => ReactNode };

const field = "rounded-lg border bg-white px-3 py-2 text-xs transition-colors duration-300";
const on = "border-[#ED801D]";
const off = "border-[#E0E0E0]";
const row = "flex items-center justify-between gap-3 text-xs";

const sizes = ["Small", "Medium", "Large"];
const swatches = [["Blue", "#6688A9"], ["Black", "#222222"], ["Green", "#5E8C6A"], ["Orange", "#ED801D"]];
const materials = [
  ["Oak", "repeating-linear-gradient(95deg,#C89B6A 0 5px,#B98955 5px 8px,#D2A878 8px 14px)"],
  ["Marble", "linear-gradient(125deg,#E6E6E3 20%,#B4B7BA 24%,#E6E6E3 30%,#E6E6E3 60%,#C2C5C8 64%,#E6E6E3 72%)"],
  ["Linen", "repeating-linear-gradient(0deg,rgba(255,255,255,.35) 0 2px,transparent 2px 4px),repeating-linear-gradient(90deg,#CDBFA6 0 2px,#BFB093 2px 4px)"],
];
const name = "Olivia";
const note = "Please wrap it and add a card: Happy birthday!";
const lengths = [20, 30, 40, 50, 60, 45];
const tabs = [["Size", "Medium"], ["Color", "Orange"], ["Text", "Olivia"]];
const charges = [["Small", 0], ["Medium", 3], ["Large", 6]] as const;

const Price = ({ value }: { value: number }) => <strong key={value} className="value-tick text-sm">${value}</strong>;
const Caret = () => <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-[#ED801D]" />;
const Box = ({ checked }: { checked: boolean }) => (
  <span className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors duration-300 ${checked ? "border-[#ED801D] bg-[#ED801D]" : "border-[#C9C9C9] bg-white"}`}>
    <Check size={11} strokeWidth={3.5} className={`text-white transition-transform duration-300 ${checked ? "scale-100" : "scale-0"}`} />
  </span>
);
const Dot = ({ checked }: { checked: boolean }) => (
  <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-full border bg-white transition-colors duration-300 ${checked ? on : "border-[#C9C9C9]"}`}>
    <span className={`h-2 w-2 rounded-full bg-[#ED801D] transition-transform duration-300 ${checked ? "scale-100" : "scale-0"}`} />
  </span>
);
/** Opens and closes its content without a fixed height. */
const Reveal = ({ show, children }: { show: boolean; children: ReactNode }) => (
  <div className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${show ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
    <div className="overflow-hidden">{children}</div>
  </div>
);

const demos = {
  dropdown: {
    steps: 5, interval: 550,
    render: (step) => {
      const picked = step >= 4;
      const active = Math.min(step - 1, 2);
      return <div>
        <div className={`${field} ${step ? on : off} flex items-center justify-between`}>{picked ? "Large" : "Choose a size"}<ChevronDown size={14} className={`transition-transform duration-300 ${step ? "rotate-180" : ""}`} /></div>
        <div className={`mt-1.5 origin-top rounded-lg border border-[#E0E0E0] bg-white p-1 shadow-sm transition duration-300 ${step ? "scale-y-100 opacity-100" : "scale-y-75 opacity-0"}`}>
          {sizes.map((size, i) => <div key={size} className={`flex items-center justify-between rounded px-2 py-1 text-xs transition-colors duration-200 ${step && active === i ? "bg-[#FFF1E5] font-semibold text-[#B65D12]" : ""}`}>{size}<Check size={12} className={`transition-transform duration-300 ${picked && i === 2 ? "scale-100" : "scale-0"}`} /></div>)}
        </div>
      </div>;
    },
  },
  radio: {
    steps: 4, interval: 650,
    render: (step) => <div className="space-y-2">{["Matte", "Gloss", "Satin"].map((label, i) => { const checked = [-1, 0, 2, 1][step] === i; return <div key={label} className={`${field} ${checked ? on : off} flex items-center gap-2.5`}><Dot checked={checked} />{label}</div>; })}</div>,
  },
  checkbox: {
    steps: 4, interval: 550,
    render: (step) => <div className="space-y-2">{["Gift box", "Ribbon", "Greeting card"].map((label, i) => <div key={label} className={`${field} ${step > i ? on : off} flex items-center gap-2.5`}><Box checked={step > i} />{label}</div>)}</div>,
  },
  switch: {
    steps: 3, interval: 700,
    render: (step) => <div className="rounded-lg border border-[#E0E0E0] bg-white p-3">
      <div className={row}><span className="font-semibold">Gift wrapping</span><span className={`h-6 w-11 rounded-full p-0.5 transition-colors duration-300 ${step ? "bg-[#ED801D]" : "bg-[#CFCFCF]"}`}><span className={`block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${step ? "translate-x-5" : ""}`} /></span></div>
      <Reveal show={step > 1}><div className={`${row} pt-3 text-[#666]`}>Added to order<b className="text-[#B65D12]">+$4</b></div></Reveal>
    </div>,
  },
  swatches: {
    steps: 4, interval: 750,
    render: (step) => <div className="flex flex-col items-center gap-4">
      <Shirt size={76} strokeWidth={1} className="transition-colors duration-500" style={{ color: swatches[step][1], fill: "currentColor" }} />
      <div className="flex gap-3">{swatches.map(([label, colour], i) => <span key={label} className={`h-6 w-6 rounded-full border-2 border-white ring-2 transition duration-300 ${step === i ? "scale-115 ring-[#ED801D]" : "ring-[#E0E0E0]"}`} style={{ background: colour }} />)}</div>
    </div>,
  },
  images: {
    steps: 3, interval: 900,
    render: (step) => <div className="flex items-center gap-3">
      <div className="relative h-28 flex-1 overflow-hidden rounded-lg">{materials.map(([label, background], i) => <div key={label} className={`absolute inset-0 transition duration-500 ${step === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} style={{ background }}><span className="absolute bottom-2 left-2 rounded bg-white px-2 py-0.5 text-[11px] font-semibold">{label}</span></div>)}</div>
      <div className="space-y-2">{materials.map(([label, background], i) => <div key={label} className={`h-8 w-8 rounded-md ring-2 transition duration-300 ${step === i ? "scale-105 ring-[#ED801D]" : "ring-white"}`} style={{ background }} />)}</div>
    </div>,
  },
  text: {
    steps: name.length + 1, interval: 170,
    render: (step) => <div className="space-y-3">
      <div className="grid h-16 place-items-center rounded-lg bg-[#222] font-serif text-xl italic text-[#FECFA5]">{name.slice(0, step) || " "}</div>
      <div className={`${field} ${on}`}>{name.slice(0, step)}<Caret /></div>
    </div>,
  },
  textarea: {
    steps: note.length + 1, interval: 45,
    render: (step) => <div>
      <div className={`${field} ${on} h-20 leading-5`}>{note.slice(0, step)}<Caret /></div>
      <p className="mt-1.5 text-right text-[11px] tabular-nums text-[#666]">{step} / 120</p>
    </div>,
  },
  upload: {
    steps: 4, interval: 650,
    render: (step) => <div className="space-y-2">
      <div className={`grid h-16 place-items-center rounded-lg border-2 border-dashed transition-colors duration-300 ${step === 1 ? "border-[#ED801D] bg-[#FFF1E5]" : "border-[#D5D5D5] bg-white"}`}><Upload size={20} className={`text-[#ED801D] transition-transform duration-300 ${step === 1 ? "-translate-y-1" : ""}`} /></div>
      <div className={`flex items-center gap-2.5 rounded-lg border border-[#E0E0E0] bg-white p-2.5 transition duration-500 ${step ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"}`}>
        <FileImage size={18} className="shrink-0 text-[#ED801D]" />
        <div className="flex-1"><p className="text-[11px] font-semibold">logo.png</p><div className="mt-1 h-1 overflow-hidden rounded-full bg-[#EEE]"><div className={`h-full origin-left rounded-full bg-[#ED801D] transition-transform duration-1000 ${step > 1 ? "scale-x-100" : "scale-x-0"}`} /></div></div>
        <Check size={15} strokeWidth={3} className={`text-green-700 transition-transform duration-300 ${step > 2 ? "scale-100" : "scale-0"}`} />
      </div>
    </div>,
  },
  range: {
    steps: lengths.length, interval: 380,
    render: (step) => {
      const percent = ((lengths[step] - 20) / 40) * 100;
      return <div className="rounded-lg border border-[#E0E0E0] bg-white p-4">
        <div className={row}><span className="font-semibold">Chain length</span><b className="tabular-nums text-[#B65D12]">{lengths[step]} cm</b></div>
        <div className="relative mx-2 mt-5 h-1.5 rounded-full bg-[#EEE]"><div className="absolute inset-0 origin-left rounded-full bg-[#ED801D] transition-transform duration-500 ease-out" style={{ transform: `scaleX(${percent / 100})` }} /><span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-[#ED801D] shadow transition-[left] duration-500 ease-out" style={{ left: `${percent}%` }} /></div>
        <div className="mt-4 flex justify-between text-[11px] text-[#666]"><span>20</span><span>60</span></div>
      </div>;
    },
  },
  tabs: {
    steps: 4, interval: 800,
    render: (step) => {
      const active = step % 3;
      return <div className="overflow-hidden rounded-lg border border-[#E0E0E0] bg-white">
        <div className="relative grid grid-cols-3 border-b border-[#E0E0E0] text-center text-xs font-semibold">{tabs.map(([label], i) => <span key={label} className={`py-2.5 transition-colors duration-300 ${active === i ? "text-[#B65D12]" : "text-[#666]"}`}>{label}</span>)}<span className="absolute -bottom-px left-0 h-0.5 w-1/3 bg-[#ED801D] transition-transform duration-500 ease-out" style={{ transform: `translateX(${active * 100}%)` }} /></div>
        <div className="p-4"><div key={active} className="menu-in"><p className="text-[11px] text-[#666]">{tabs[active][0]}</p><div className={`${field} ${off} mt-1.5`}>{tabs[active][1]}</div></div></div>
      </div>;
    },
  },
  conditional: {
    steps: 3, interval: 850,
    render: (step) => <div>
      <p className="mb-2 text-xs font-semibold">Add engraving?</p>
      <div className="grid grid-cols-2 gap-2">{["No", "Yes"].map((label, i) => { const checked = (step ? 1 : 0) === i; return <div key={label} className={`${field} ${checked ? on : off} flex items-center gap-2`}><Dot checked={checked} />{label}</div>; })}</div>
      <Reveal show={step > 1}><div className="pt-3"><p className="text-[11px] text-[#666]">Engraving text</p><div className={`${field} ${off} mt-1`}>Forever yours</div></div></Reveal>
    </div>,
  },
  fixed: {
    steps: 3, interval: 800,
    render: (step) => <div className="rounded-lg border border-[#E0E0E0] bg-white p-4">
      <div className={row}><span>Ceramic mug</span><span>$48</span></div>
      <Reveal show={step > 0}><div className={`${row} pt-2.5 text-[#B65D12]`}><span>Engraving</span><b>+$8</b></div></Reveal>
      <div className={`${row} mt-3 border-t border-[#E0E0E0] pt-3`}><b>Total</b><Price value={step > 1 ? 56 : 48} /></div>
    </div>,
  },
  live: {
    steps: 4, interval: 700,
    render: (step) => <div className="rounded-lg border border-[#E0E0E0] bg-white p-4">
      <div className="space-y-2.5">{[["Engraving", 8], ["Gift box", 4], ["Express", 6]].map(([label, price], i) => <div key={label} className={row}><span className="flex items-center gap-2"><Box checked={step > i} />{label}</span><span className="text-[#666]">+${price}</span></div>)}</div>
      <div className={`${row} mt-3 border-t border-[#E0E0E0] pt-3`}><b>Total</b><Price value={[48, 56, 60, 66][step]} /></div>
    </div>,
  },
  charges: {
    steps: 3, interval: 800,
    render: (step) => <div>
      <div className="grid grid-cols-3 gap-2">{charges.map(([label, price], i) => <div key={label} className={`rounded-lg border bg-white py-2.5 text-center text-[11px] transition duration-300 ${step === i ? "-translate-y-1 border-[#ED801D] shadow-md" : off}`}><p className="font-semibold">{label}</p><p className="mt-0.5 text-[#666]">+${price}</p></div>)}</div>
      <div className={`${row} mt-4`}><b>Total</b><Price value={48 + charges[step][1]} /></div>
    </div>,
  },
} satisfies Record<string, Demo>;

export type DemoKind = keyof typeof demos;

/**
 * A feature card whose demo plays once when it scrolls into view, and again on hover or tap.
 * Demo and text sit side by side on large phones, and on tablets when `fillRow` stretches a leftover card
 * across the two-column grid.
 */
export default function FeatureDemo({ kind, order = 0, fillRow = false, children }: { kind: DemoKind; order?: number; fillRow?: boolean; children: ReactNode }) {
  const demo: Demo = demos[kind];
  const last = demo.steps - 1;
  const root = useRef<HTMLElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const [step, setStep] = useState(last);

  const stop = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  const play = useCallback((delay: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stop();
    setStep(0);
    for (let next = 1; next <= last; next++) {
      timers.current.push(setTimeout(() => setStep(next), delay + next * demo.interval));
    }
  }, [demo.interval, last, stop]);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play(300 + order * 250);
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [order, play, stop]);

  return (
    <article ref={root} onPointerEnter={(event) => { if (event.pointerType === "mouse") play(0); }} onClick={() => play(0)} className={`group flex flex-col overflow-hidden min-[480px]:max-sm:flex-row ${fillRow ? "sm:max-lg:col-span-2 sm:max-lg:flex-row" : ""} rounded-2xl border border-[#E8E8E8] bg-white transition-[border-color,box-shadow] duration-300 hover:border-[#FECFA5] hover:shadow-[0_18px_40px_-18px_rgba(237,128,29,.35)]`}>
      <div aria-hidden="true" className={`grid h-46 shrink-0 select-none items-center bg-[#F7F5F2] px-4 text-[#111] min-[480px]:max-sm:w-1/2 sm:h-52 sm:px-5 ${fillRow ? "sm:max-lg:w-1/2" : ""}`}><div className="mx-auto w-full max-w-60">{demo.render(step)}</div></div>
      <div className={`min-w-0 p-5 min-[480px]:max-sm:self-center sm:p-6 ${fillRow ? "sm:max-lg:self-center" : ""}`}>{children}</div>
    </article>
  );
}
