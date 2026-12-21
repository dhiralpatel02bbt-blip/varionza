"use client";

import { Lightbulb } from "lucide-react";
import { useState, type ReactNode } from "react";
import Seen from "./Seen";
import SubmissionForm, { type FormField } from "./SubmissionForm";

/** A line of the idea card: a grey bar until there is text for it. */
function Line({ label, text, clamp, bar }: { label?: string; text?: string; clamp: string; bar: string }) {
  return (
    <div className="mt-4">
      {label && <p className="text-xs font-bold text-[#B65D12]">{label}</p>}
      {text ? <p className={`menu-in mt-1 text-sm leading-6 text-[#666] wrap-anywhere ${clamp}`}>{text}</p> : <span className={`mt-2 block h-2.5 rounded-full bg-[#F1EDE9] ${bar}`} />}
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return <span className="scene-pop inline-block rounded-full bg-[#FFF1E5] px-3 py-1 text-xs font-bold text-[#B65D12]">{children}</span>;
}

/**
 * Feature request form with, on desktop, a card beside it that writes itself as the visitor types. Its bulb gets
 * brighter with every required field, and sending stamps it. The card only mirrors the form, so it is hidden from screen readers.
 */
export default function FeatureRequestForm({ fields }: { fields: FormField[] }) {
  const [idea, setIdea] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<string | null>(null);
  const [light, setLight] = useState(0);
  const text = (name: string) => idea[name]?.trim();

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_340px] xl:gap-14">
      <Seen className="min-w-0 rounded-2xl border border-[#E8E8E8] p-6 max-[339px]:p-4 sm:p-8">
        <SubmissionForm
          type="feature" submitLabel="Submit feature request" fields={fields}
          onEdit={(name, value, done) => {
            // The first edit after sending starts a new idea.
            setIdea((current) => ({ ...(sent === null ? current : {}), [name]: value }));
            setSent(null);
            setLight(done);
          }}
          onSent={(requestId) => setSent(requestId ?? "")}
        />
      </Seen>
      <div aria-hidden="true" className="hidden lg:sticky lg:top-28 lg:block">
        <Seen order={3} className="relative rounded-2xl border border-[#FECFA5] bg-[#FFF9F4] p-6 shadow-[0_24px_48px_-32px_rgba(237,128,29,.5)]">
          <div className="flex items-center gap-4">
            <span className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#ED801D]">
              <span className="absolute inset-0 rounded-full bg-[#FFD9A8] shadow-[0_0_32px_8px_rgba(237,128,29,.45)] transition-opacity duration-500" style={{ opacity: light }} />
              <Lightbulb size={26} className={`relative ${light === 1 ? "bulb-on" : ""}`} />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-bold">Your idea</p>
              {text("category") ? <div key={text("category")} className="mt-1"><Tag>{text("category")}</Tag></div> : <span className="mt-2 block h-2.5 w-20 rounded-full bg-[#F1EDE9]" />}
            </div>
          </div>
          {text("featureTitle") ? <p className="menu-in mt-5 line-clamp-2 text-lg font-bold leading-snug wrap-anywhere">{text("featureTitle")}</p> : <span className="mt-6 block h-4 w-4/5 rounded-full bg-[#F1EDE9]" />}
          <Line text={text("description")} clamp="line-clamp-3" bar="w-full" />
          <Line label="Problem it solves" text={text("problem")} clamp="line-clamp-2" bar="w-11/12" />
          <Line label="Expected benefit" text={text("benefit")} clamp="line-clamp-2" bar="w-3/4" />
          {sent !== null && <p className="idea-stamp absolute -bottom-4 right-4 rounded-lg border-2 border-green-700 bg-green-50 px-3 py-1.5 text-xs font-bold text-green-700">Received{sent && ` · ${sent}`}</p>}
        </Seen>
      </div>
    </div>
  );
}
