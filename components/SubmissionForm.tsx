"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";
import Seen from "./Seen";

export type FormField = { name:string; label:string; type?:string; required?:boolean; options?:string[]; textarea?:boolean };
type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

/** Tick that draws itself. */
function Tick({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`form-tick shrink-0 ${className}`}><path pathLength={1} d="M5 12.5l4.5 4.5L19 7.5"/></svg>;
}

/**
 * Form that posts to /api/submissions. Fields rise in as they are reached, finished fields get a tick,
 * a bar counts the required ones, and a missed field shakes, takes focus and explains itself in place.
 * `consent` adds a checkbox that must be ticked. `onEdit` reports each change with the share (0 to 1) of required fields
 * complete; `onSent` a saved submission.
 */
export default function SubmissionForm({ type, fields, submitLabel, consent, onEdit, onSent }: { type:string; fields:FormField[]; submitLabel:string; consent?:string; onEdit?:(name:string,value:string,done:number)=>void; onSent?:(requestId?:string)=>void }) {
  const [values,setValues]=useState<Record<string,string>>({});
  const [status,setStatus]=useState<"idle"|"loading"|"success"|"error">("idle");
  const [message,setMessage]=useState("");
  const [agreed,setAgreed]=useState(false);
  const [invalid,setInvalid]=useState<string|null>(null);

  const isDone=(field:FormField,current=values)=>{
    const value=current[field.name]?.trim()||"";
    return field.type==="email"?isEmail(value):value!=="";
  };
  const required=fields.filter(field=>field.required);
  const total=required.length+(consent?1:0);
  const countDone=(current=values,consented=agreed)=>required.filter(field=>isDone(field,current)).length+(consent&&consented?1:0);
  const done=status==="success"?total:countDone();

  const change=(event:React.ChangeEvent<FieldElement>)=>{
    const {name,value}=event.target;
    setValues(current=>({...current,[name]:value}));
    onEdit?.(name,value,countDone({...values,[name]:value})/total);
    clearResult(name);
  };

  const agree=(event:React.ChangeEvent<HTMLInputElement>)=>{
    const {checked}=event.target;
    setAgreed(checked);
    onEdit?.("consent",checked?"yes":"",countDone(values,checked)/total);
    clearResult("consent");
  };

  const clearResult=(name:string)=>{
    if(status==="loading") return;
    // Clear the last result once the form is being edited again; a field's own error goes when that field changes.
    if(status==="success"||name===invalid||(status==="error"&&!invalid)){setStatus("idle");setMessage("");setInvalid(null);}
  };

  const pointOut=(form:HTMLFormElement,name:string,problem:string)=>{
    setStatus("error");
    setMessage(problem);
    setInvalid(name);
    const element=form.elements.namedItem(name) as FieldElement;
    // focus() alone does not scroll when the field already has focus.
    element.focus({preventScroll:true});
    element.scrollIntoView({block:"center"});
    if(window.matchMedia("(prefers-reduced-motion: no-preference)").matches)
      element.animate({transform:["none","translateX(-7px)","translateX(6px)","translateX(-4px)","translateX(2px)","none"]},{duration:420,easing:"ease-out"});
  };

  const submit=async(event:React.FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    const missing=required.find(field=>!isDone(field));
    if(missing){
      pointOut(event.currentTarget,missing.name,values[missing.name]?.trim()?"Please enter a valid email address.":`Please complete ${missing.label}.`);
      return;
    }
    if(consent&&!agreed){pointOut(event.currentTarget,"consent","Please tick this box so we can respond.");return;}
    setStatus("loading");
    setMessage("");
    setInvalid(null);
    try {
      const response=await fetch("/api/submissions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...values,type})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Submission failed.");
      setStatus("success");setMessage(data.requestId?`Request received. Your request ID is ${data.requestId}.`:"Thank you. Your submission was received.");
      setValues({});
      setAgreed(false);
      onSent?.(data.requestId);
    } catch(error){setStatus("error");setMessage(error instanceof Error?error.message:"We could not save your submission.");}
  };

  return <form onSubmit={submit} noValidate className="space-y-5">
    <div>
      <p className="text-sm text-[#666]">{done} of {total} required fields complete</p>
      <div aria-hidden="true" className="mt-2 h-1.5 overflow-hidden rounded-full bg-[#FFF1E5]"><div className="h-full origin-left rounded-full bg-[#ED801D] transition-transform duration-500 ease-out" style={{transform:`scaleX(${done/total})`}}/></div>
    </div>
    <div className="grid gap-5 md:grid-cols-2">{fields.map((field,i)=>{
      const wrong=invalid===field.name;
      const common={id:field.name,name:field.name,value:values[field.name]||"",onChange:change,"aria-invalid":wrong||undefined,"aria-describedby":wrong?`${field.name}-error`:undefined,className:`mt-2 w-full rounded-lg border px-4 py-3 text-sm outline-none focus:border-[#ED801D] scroll-mt-28 scroll-mb-8 transition-colors duration-200 hover:border-[#FECFA5] ${wrong?"border-red-600":"border-[#E8E8E8]"}`};
      return <Seen key={field.name} order={i%2+1} className={`group min-w-0 ${field.textarea?"md:col-span-2":""}`}><label htmlFor={field.name} className="text-sm font-bold transition-colors duration-200 group-focus-within:text-[#B65D12]">{field.label}{field.required&&" *"}{isDone(field)&&<Tick className="ml-1.5 inline-block h-4 w-4 align-[-3px] text-[#B65D12]"/>}</label>
        {field.textarea?<textarea {...common} rows={5}/>:field.options?<select {...common}><option value="">Select an option</option>{field.options.map(o=><option key={o}>{o}</option>)}</select>:<input {...common} type={field.type||"text"} />}
        {wrong&&<p id={`${field.name}-error`} role="alert" className="menu-in mt-2 text-sm text-red-700">{message}</p>}
      </Seen>;
    })}</div>
    {consent&&<Seen order={1}>
      <label className="flex cursor-pointer gap-3 py-2.5 text-sm leading-6 text-[#666]"><input id="consent" name="consent" type="checkbox" required checked={agreed} onChange={agree} aria-invalid={invalid==="consent"||undefined} aria-describedby={invalid==="consent"?"consent-error":undefined} className="mt-0.5 h-5 w-5 shrink-0 scroll-mt-28 scroll-mb-16 accent-[#ED801D]"/><span>{consent}</span></label>
      {invalid==="consent"&&<p id="consent-error" role="alert" className="menu-in text-sm text-red-700">{message}</p>}
    </Seen>}
    {message&&!invalid&&<p role="status" className={`rounded-lg px-4 py-3 text-sm menu-in flex items-start gap-2 ${status==="success"?"bg-green-50 text-green-700":"bg-red-50 text-red-700"}`}>{status==="success"&&<Tick className="h-5 w-5"/>}{message}</p>}
    <button disabled={status==="loading"} className="btn btn-primary gap-2 disabled:opacity-60">{status==="loading"&&<LoaderCircle size={17} aria-hidden="true" className="animate-spin"/>}{status==="loading"?"Submitting...":submitLabel}</button>
  </form>;
}
