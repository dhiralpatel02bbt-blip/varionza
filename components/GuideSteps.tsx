"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { useSeen } from "@/lib/useSeen";
import GuideScene from "./GuideScene";

/** Step-by-step setup guide. The step list is a row of numbers on small screens and a labelled column on desktop.
 *  Heights shrink on short screens so the numbers, content and buttons stay in view together. */
export default function GuideSteps({ steps }: { steps: [title: string, text: string][] }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [{ step, direction }, setPosition] = useState({ step: 0, direction: 1 });
  const go = (next: number) => setPosition({ step: next, direction: next < step ? -1 : 1 });
  const progress = step / (steps.length - 1);
  const [title, text] = steps[step];

  return (
    <div ref={ref} data-seen={seen || undefined} className="guide grid gap-4 small-phone:gap-3 sm:gap-6 short:gap-3 lg:grid-cols-[270px_minmax(0,1fr)] lg:gap-10">
      <nav aria-label="Setup steps" className="hero-in relative self-start" style={{ animationDelay: "500ms" }}>
        {/* Track and fill run between the centres of the first and last number: across on small screens, down on desktop. */}
        <span aria-hidden="true" className="absolute inset-x-[7.143%] top-[21px] h-0.5 bg-[#E8E8E8] lg:hidden"><span className="block h-full origin-left bg-[#ED801D] transition-transform duration-500 ease-out" style={{ transform: `scaleX(${progress})` }} /></span>
        <span aria-hidden="true" className="absolute inset-y-[26px] left-[27px] hidden w-0.5 bg-[#E8E8E8] lg:block"><span className="block h-full origin-top bg-[#ED801D] transition-transform duration-500 ease-out" style={{ transform: `scaleY(${progress})` }} /></span>
        <ol className="grid grid-cols-7 lg:grid-cols-1">
          {steps.map(([name], i) => {
            const done = i < step, current = i === step;
            return (
              <li key={name}>
                <button type="button" aria-current={current ? "step" : undefined} onClick={() => go(i)} className={`btn-fx btn-flat flex h-11 w-full items-center justify-center rounded-lg text-left text-sm lg:h-[52px] lg:justify-start lg:gap-3 lg:px-3 ${current ? "font-bold text-[#B65D12]" : "text-[#666]"}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition-[background-color,border-color,color,scale,box-shadow] duration-300 ${done ? "border-[#ED801D] bg-[#ED801D] text-white" : current ? "scale-110 border-[#ED801D] bg-white text-[#B65D12] shadow-[0_0_0_4px_rgba(237,128,29,.16)]" : "border-[#DDD] bg-white text-[#666]"}`}>
                    {done ? <Check size={15} strokeWidth={3} className="value-tick" /> : i + 1}
                  </span>
                  <span className="max-lg:sr-only">{name}{done && <span className="sr-only"> (done)</span>}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
      <div className="hero-in grid min-w-0 overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white sm:grid-cols-2" style={{ animationDelay: "620ms" }}>
        <div className="grid h-60 items-center overflow-hidden bg-[#F7F5F2] px-5 max-sm:[@media(max-height:740px)]:h-50 small-phone:h-47! sm:order-2 sm:h-auto sm:min-h-[360px] md:min-h-[380px] sm:short:min-h-[230px]">
          <GuideScene key={step} step={step} />
        </div>
        <div className="flex min-w-0 flex-col p-5 small-phone:p-4 md:p-8 short:p-5">
          <div aria-live="polite" className="min-h-[150px] max-[399px]:min-h-[168px] max-[359px]:min-h-[190px] max-[299px]:min-h-[225px] small-phone:min-h-[168px] sm:min-h-[230px] sm:short:min-h-[134px]">
            <div key={step} className="guide-text" style={{ "--dir": direction } as CSSProperties}>
              <p className="text-sm font-bold text-[#B65D12]">STEP {step + 1} OF {steps.length}</p>
              <h2 className="mt-3 small-phone:mt-2 short:mt-2 text-2xl font-bold leading-tight md:text-3xl short:text-xl">{title}</h2>
              <p className="mt-4 leading-7 text-[#666] sm:leading-8 small-phone:mt-2 small-phone:leading-6 short:mt-2 short:leading-6">{text}</p>
            </div>
          </div>
          <div className="mt-auto flex gap-3 pt-4 small-phone:pt-2 max-[339px]:gap-2">
            <button type="button" disabled={step === 0} onClick={() => go(step - 1)} className="btn btn-outline group flex-1 px-3 whitespace-nowrap max-[339px]:px-1 disabled:opacity-40 xl:flex-none xl:px-5"><ArrowLeft size={16} className="mr-2 transition-transform duration-300 group-enabled:group-hover:-translate-x-1 shrink-0 max-[339px]:hidden sm:max-md:hidden" />Previous</button>
            <button type="button" disabled={step === steps.length - 1} onClick={() => go(step + 1)} className="btn btn-primary group flex-1 px-3 whitespace-nowrap max-[339px]:px-1 disabled:opacity-40 xl:flex-none xl:px-5">Next step<ArrowRight size={16} className="ml-2 transition-transform duration-300 group-enabled:group-hover:translate-x-1 shrink-0 max-[339px]:hidden sm:max-md:hidden" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}
