/**
 * The price on a pink pay button: a small white tag beside the words, or under
 * them when a long name or a narrow phone leaves no room (it used to wrap to a
 * line ending in "·"). The button around it needs `flex-wrap gap-x-2.5 gap-y-1`.
 */
export default function PriceTag({ children }: { children: string }) {
  return <span className="whitespace-nowrap rounded-lg border-2 border-[#1A1033] bg-white px-2 py-0.5 text-[17px] font-black leading-tight text-[#1A1033]">{children}</span>;
}
