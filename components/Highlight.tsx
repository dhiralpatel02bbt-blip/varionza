/** Marks the first part of the text that matches the search. */
export default function Highlight({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1;
  if (at < 0) return text;
  const end = at + query.length;
  return <>{text.slice(0, at)}<mark className="rounded-sm bg-[#FECFA5] text-[#111]">{text.slice(at, end)}</mark>{text.slice(end)}</>;
}
