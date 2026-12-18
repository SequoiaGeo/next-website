export default function MarketFields({required=false}:{required?:boolean}) {
  return <fieldset className="min-w-0 space-y-3 text-left text-base text-[#0D2318]">
    <legend className="font-bold">Your market{!required && " (optional)"}</legend>
    {[
      ["businessWebsite","Business website (optional)","example.com"],
      ["snapshotTrade","Trade or service to review","HVAC replacement"],
      ["snapshotServiceArea","City and state","Fresno, CA"],
    ].map(([name,label,placeholder])=><label className="block" key={name}>{label}{required && name!=="businessWebsite" && " (required)"}
      <input name={name} type="text" inputMode={name==="businessWebsite"?"url":"text"} required={required && name!=="businessWebsite"} maxLength={name==="businessWebsite"?500:160} placeholder={placeholder} className="mt-1 block min-h-12 w-full rounded-lg border border-gray-400 bg-white px-3 text-base text-gray-900" />
    </label>)}
  </fieldset>;
}
