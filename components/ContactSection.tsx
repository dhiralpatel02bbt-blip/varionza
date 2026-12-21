"use client";

import { Check, Handshake, LifeBuoy } from "lucide-react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import Seen from "./Seen";
import SubmissionForm, { type FormField } from "./SubmissionForm";

/** Envelope that mirrors the form: its letter rises and fills in line by line, and sending seals it (.envelope in globals.css). */
function Envelope({ done, sent }: { done: number; sent: boolean }) {
  return (
    <div aria-hidden="true" data-sent={sent || undefined} style={{ "--done": done } as CSSProperties} className="envelope">
      <span className="envelope-back" /><span className="envelope-flap" />
      <span className="envelope-letter space-y-3 p-4">
        {["w-1/2", "w-full", "w-11/12", "w-4/5"].map((width, i) => <span key={width} className={`block rounded-full bg-[#F1EDE9] ${width}`}><span className="envelope-line" style={{ "--fill": Math.min(1, Math.max(0, done * 4 - i)) } as CSSProperties} /></span>)}
      </span>
      <span className="envelope-front" />
      {sent && <span className="envelope-seal grid h-12 w-12 place-items-center rounded-full bg-white text-green-700 shadow-lg"><Check size={24} strokeWidth={3} /></span>}
    </div>
  );
}

export default function ContactSection({ fields }: { fields: FormField[] }) {
  const [done, setDone] = useState(0);
  const [sent, setSent] = useState(false);
  return (
    <div className="container-site grid gap-10 lg:grid-cols-[.65fr_1.35fr] lg:gap-12">
      <div className="min-w-0"><div className="lg:sticky lg:top-28">
        <Seen>
          <p className="text-sm font-bold text-[#ED801D]">CONTACT INFORMATION</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">How can we help?</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[#666] sm:mt-5 sm:leading-8">Use the form for general questions, technical support, billing questions, and partnership inquiries.</p>
        </Seen>
        <div className="mt-6 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
          <Seen order={1}><Link href="/support" className="topic group flex items-center gap-4 border-b border-[#E8E8E8] py-4 text-sm">
            <span data-motion="turn" className="doc-icon grid h-[44px] w-[44px] shrink-0 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]"><LifeBuoy size={21} aria-hidden="true" /></span>
            <span className="min-w-0 flex-1 wrap-anywhere"><b className="block">Support</b>Submit a support request</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link></Seen>
          <Seen order={2}><div className="flex items-center gap-4 border-b border-[#E8E8E8] py-4 text-sm">
            <span className="doc-icon grid h-[44px] w-[44px] shrink-0 place-items-center rounded-lg bg-[#FFF1E5] text-[#ED801D]"><Handshake size={21} aria-hidden="true" /></span>
            <span className="min-w-0 flex-1 wrap-anywhere"><b className="block">Business inquiries</b>Select Partnership in the form</span>
          </div></Seen>
        </div>
        <Seen order={3} className="mt-6 hidden justify-center lg:flex [@media(max-height:680px)]:hidden"><Envelope done={done} sent={sent} /></Seen>
      </div></div>
      <Seen order={1} className="min-w-0 rounded-2xl border border-[#E8E8E8] p-6 max-[339px]:p-4 md:p-8">
        <SubmissionForm
          type="contact" submitLabel="Send message" consent="I agree to the use of this information for responding to my inquiry." fields={fields}
          onEdit={(_name, _value, share) => { setSent(false); setDone(share); }}
          onSent={() => setSent(true)}
        />
      </Seen>
    </div>
  );
}
