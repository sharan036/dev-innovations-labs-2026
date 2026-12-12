/** Original DIL vector artwork: two dotted signal streams converge on the innovation core. */
export function HalftoneArt() {
  return (
    <svg className="dil-halftone" viewBox="0 0 760 560" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="dil-signal-dots" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r="1.55" fill="currentColor"/>
        </pattern>
        <linearGradient id="dil-signal-fade">
          <stop stopColor="white" stopOpacity="0"/>
          <stop offset=".37" stopColor="white" stopOpacity=".8"/>
          <stop offset=".64" stopColor="white"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id="dil-signal-mask">
          <rect width="760" height="560" fill="url(#dil-signal-fade)"/>
        </mask>
      </defs>
      <g fill="url(#dil-signal-dots)" mask="url(#dil-signal-mask)">
        <path d="M-45 144 C122 52 184 74 284 166 C350 227 376 245 458 239 C365 282 300 269 226 216 C119 140 53 184 -45 252Z"/>
        <path d="M805 386 C638 478 576 456 476 364 C410 303 384 285 302 291 C395 248 460 261 534 314 C641 390 707 346 805 278Z"/>
      </g>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".28">
        <circle cx="380" cy="265" r="224" strokeDasharray="1 9"/>
        <circle cx="380" cy="265" r="243" strokeDasharray="18 24"/>
      </g>
    </svg>
  );
}
