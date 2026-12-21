"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus, RotateCcw, ShoppingBag } from "lucide-react";

const script = [
  { color: "Orange", text: "Good morning", engraving: false, gift: false },
  { color: "Black", text: "Best dad", engraving: true, gift: false },
  { color: "Blue", text: "Maya & Leo", engraving: true, gift: true },
];

/** With autoPlay, the demo runs the script once when it scrolls into view and stops at the first interaction. */
export default function ProductDemo({ autoPlay = false }: { autoPlay?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const finished = useRef(false);
  const [color, setColor] = useState("Orange");
  const [engraving, setEngraving] = useState(false);
  const [gift, setGift] = useState(false);
  const [text, setText] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const total = (48 + (engraving ? 8 : 0) + (gift ? 4 : 0)) * quantity;
  const mugColors: Record<string, string> = {
    Orange: "#ED801D",
    Black: "#111111",
    Cream: "#DCCCA9",
    Blue: "#6688A9",
  };

  const reset = () => {
    setColor("Orange");
    setEngraving(false);
    setGift(false);
    setText("");
    setQuantity(1);
    setAdded(false);
  };

  useEffect(() => {
    const element = root.current;
    if (!autoPlay || finished.current || !element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (time: number, run: () => void) => timers.push(setTimeout(run, time));
    const clearExtras = () => {
      setText("");
      setEngraving(false);
      setGift(false);
    };

    const play = () => {
      let time = 1400;
      for (const step of script) {
        at(time, () => {
          setColor(step.color);
          setText("");
          setEngraving(step.engraving);
          setGift(step.gift);
        });
        for (let length = 1; length <= step.text.length; length++) {
          at(time + 350 + length * 70, () => setText(step.text.slice(0, length)));
        }
        time += 350 + step.text.length * 70 + 1300;
      }
      at(time, () => {
        finished.current = true;
        setColor("Orange");
        clearExtras();
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      play();
    }, { threshold: 0.35 });
    observer.observe(element);

    const stop = () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
    // Hand the controls over with a clean slate rather than half-typed sample text.
    const takeOver = () => {
      if (finished.current) return;
      finished.current = true;
      stop();
      clearExtras();
    };
    element.addEventListener("pointerdown", takeOver);
    element.addEventListener("focusin", takeOver);
    return () => {
      stop();
      element.removeEventListener("pointerdown", takeOver);
      element.removeEventListener("focusin", takeOver);
    };
  }, [autoPlay]);

  const addToCart = () => {
    setAdded(true);
  };

  return (
    <div ref={root} className="@container overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white">
    <div className="grid @xl:grid-cols-[.8fr_1.2fr] @4xl:grid-cols-[1.05fr_.95fr]">
      <div className="grid place-items-center bg-[#F5F2EE] p-8 @xl:min-h-[420px]">
        <div className="relative grid aspect-[13/15] w-full max-w-[200px] place-items-center overflow-hidden rounded-[48%_48%_20px_20px] shadow-[0_24px_60px_rgba(0,0,0,.12)] transition-colors duration-500 @xl:max-w-[260px]" style={{ backgroundColor: mugColors[color] }}>
          <div className="absolute bottom-[21%] h-[32%] w-[62%] rounded-full border-[12px] border-white/35 @xl:border-[16px]" />
          <span key={color} aria-hidden="true" className="mug-sheen" />
          <span className="absolute top-[30%] max-w-[90%] text-center text-sm font-bold text-white/90">{text || "YOUR TEXT"}</span>
        </div>
      </div>
      <div className="min-w-0 p-5 @sm:p-6 @3xl:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ED801D]">Custom mug</p>
        <div className="mt-2 flex items-start justify-between gap-4"><h3 className="text-xl font-bold @sm:text-2xl">Personalized Ceramic Mug</h3><strong key={total} className="value-tick text-xl">${total}</strong></div>
        <div className="mt-7 space-y-5">
          <fieldset>
            <legend className="mb-3 text-sm font-bold">Color: {color}</legend>
            <div className="flex gap-3">{[["Orange","#ED801D"],["Black","#111"],["Cream","#F4E8D5"],["Blue","#6688A9"]].map(([name,hex]) => <button key={name} type="button" onClick={() => { setColor(name); setAdded(false); }} aria-label={name} aria-pressed={color === name} className={`h-10 w-10 rounded-full border-4 border-white shadow transition duration-300 hover:scale-110 ${color === name ? "scale-105 ring-2 ring-[#ED801D]" : ""}`} style={{background:hex}} />)}</div>
          </fieldset>
          <label className="block"><span className="mb-2 block text-sm font-bold">Custom text</span><input value={text} onChange={(e) => { setText(e.target.value); setAdded(false); }} maxLength={18} placeholder="Enter your text" className="w-full rounded-lg border border-[#E8E8E8] px-4 py-3 text-base transition-colors focus:border-[#ED801D] sm:text-sm" /></label>
          <label className="flex items-center justify-between gap-4 border-y border-[#E8E8E8] py-3 text-sm"><span>Custom engraving <b className="text-[#ED801D]">+${8}</b></span><input type="checkbox" className="h-5 w-5 shrink-0 accent-[#ED801D]" checked={engraving} onChange={(e) => { setEngraving(e.target.checked); setAdded(false); }} /></label>
          <label className="flex items-center justify-between gap-4 text-sm"><span>Gift packaging <b className="text-[#ED801D]">+${4}</b></span><input type="checkbox" className="h-5 w-5 shrink-0 accent-[#ED801D]" checked={gift} onChange={(e) => { setGift(e.target.checked); setAdded(false); }} /></label>
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-2 @sm:gap-3">
          <div className="flex h-12 shrink-0 items-center overflow-hidden rounded-lg border border-[#E8E8E8]">
            <button type="button" aria-label="Decrease quantity" onClick={() => { setQuantity(Math.max(1, quantity-1)); setAdded(false); }} className="btn-fx btn-flat grid h-full w-10 place-items-center"><Minus size={15}/></button>
            <span key={quantity} className="value-tick w-8 text-center text-sm font-bold">{quantity}</span>
            <button type="button" aria-label="Increase quantity" onClick={() => { setQuantity(quantity+1); setAdded(false); }} className="btn-fx btn-flat grid h-full w-10 place-items-center"><Plus size={15}/></button>
          </div>
          <button type="button" onClick={addToCart} className="btn btn-primary order-last basis-full px-3 whitespace-nowrap @sm:order-none @sm:min-w-[142px] @sm:flex-1 @sm:basis-0" aria-label={`Add ${quantity} personalized mug${quantity === 1 ? "" : "s"} to cart`}>
            {added ? <Check size={17} className="value-tick mr-2"/> : <ShoppingBag size={17} className="mr-2"/>}
            {added ? "Added to Cart" : "Add to Cart"}
          </button>
          <button type="button" onClick={reset} aria-label="Reset selections" className="icon-btn group ml-auto grid shrink-0 place-items-center @sm:ml-0"><RotateCcw size={17} className="transition-transform duration-500 group-hover:-rotate-180"/></button>
        </div>
        {added && <p role="status" className="menu-in mt-3 text-sm font-semibold text-green-700">{quantity} item{quantity === 1 ? "" : "s"} added to the demo cart.</p>}
      </div>
    </div>
    </div>
  );
}
