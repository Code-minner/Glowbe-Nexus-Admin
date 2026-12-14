export default function CountryFlag({ code, size = 20 }: { code: string; size?: number }) {
  const style = { width: size, height: size };

  if (code === "NG") {
    return (
      <span
        aria-hidden
        className="inline-block shrink-0 overflow-hidden rounded-full border border-black/5"
        style={{
          ...style,
          background: "linear-gradient(90deg,#008751 0 33.3%,#fff 33.3% 66.6%,#008751 66.6% 100%)",
        }}
      />
    );
  }

  if (code === "GH") {
    return (
      <span
        aria-hidden
        className="relative inline-block shrink-0 overflow-hidden rounded-full border border-black/5"
        style={{
          ...style,
          background: "linear-gradient(180deg,#CE1126 0 33.3%,#FCD116 33.3% 66.6%,#006B3F 66.6% 100%)",
        }}
      >
        <span
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 bg-black"
          style={{
            clipPath:
              "polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)",
          }}
        />
      </span>
    );
  }

  if (code === "GB") {
    return (
      <span
        aria-hidden
        className="relative inline-block shrink-0 overflow-hidden rounded-full border border-black/5 bg-[#012169]"
        style={style}
      >
        <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-white" />
        <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white" />
        <span className="absolute inset-y-0 left-1/2 w-[1.5px] -translate-x-1/2 bg-[#C8102E]" />
        <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#C8102E]" />
      </span>
    );
  }

  if (code === "PT") {
    return (
      <span
        aria-hidden
        className="relative inline-block shrink-0 overflow-hidden rounded-full border border-black/5"
        style={{
          ...style,
          background: "linear-gradient(90deg,#006600 0 40%,#FF0000 40% 100%)",
        }}
      >
        <span className="absolute left-[28%] top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[#FFCC00]" />
      </span>
    );
  }

  if (code === "US") {
    return (
      <span
        aria-hidden
        className="relative inline-block shrink-0 overflow-hidden rounded-full border border-black/5"
        style={{
          ...style,
          background: "repeating-linear-gradient(180deg,#B22234 0 2px,#fff 2px 4px)",
        }}
      >
        <span className="absolute left-0 top-0 h-1/2 w-[45%] bg-[#3C3B6E]" />
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-[#E4E7EC] bg-[#F2F4F7] text-[9px] font-semibold text-[#344054]"
      style={style}
    >
      {code.slice(0, 2)}
    </span>
  );
}
