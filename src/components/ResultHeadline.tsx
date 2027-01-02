/** Keep the full, qualified metric together in the heading and in accessible text. */
export default function ResultHeadline({ title, dark = false }: { title: string; dark?: boolean }) {
  const match = /^(\d+%) (.+)$/.exec(title);
  if (!match) return <>{title}</>;
  return <>
    <span className={dark
      ? "mb-2 block text-[1.45em] font-extrabold leading-none tracking-tight text-[#f0cb79]"
      : "mb-2 block text-[1.55em] font-extrabold leading-none tracking-tight text-[#195538]"}>{match[1]}</span>{" "}
    {match[2]}
  </>;
}
