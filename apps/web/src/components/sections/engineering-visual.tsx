export function EngineeringVisual() {
  return (
    <div className="engineering-visual" aria-hidden="true">
      <div className="visual-top"><span className="visual-label">DIL / ENGINEERING STUDIO</span><span className="visual-symbol">+</span></div>
      <svg className="engineering-svg" viewBox="0 0 560 460" xmlns="http://www.w3.org/2000/svg" fill="none">
        <defs>
          <linearGradient id="plane" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#03B1E3" stopOpacity=".70"/><stop offset="1" stopColor="#03B1E3" stopOpacity=".08"/></linearGradient>
          <linearGradient id="silk" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#E6FAFF" stopOpacity=".94"/><stop offset="1" stopColor="#03B1E3" stopOpacity=".35"/></linearGradient>
          <pattern id="dots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.3" fill="#93E8F7" opacity=".20"/></pattern>
          <radialGradient id="halo"><stop stopColor="#03B1E3" stopOpacity=".23"/><stop offset="1" stopColor="#03B1E3" stopOpacity="0"/></radialGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="6"/></filter>
        </defs>
        <rect x="10" y="10" width="540" height="440" fill="url(#dots)" opacity=".75"/>
        <ellipse cx="280" cy="222" rx="240" ry="210" fill="url(#halo)"/>
        <g stroke="#2D5366" strokeWidth="1">
          <circle cx="280" cy="223" r="169" strokeDasharray="5 8"/><circle cx="280" cy="223" r="198" opacity=".45"/>
          <path d="M52 223H508M280 28V432M89 383 472 73" strokeDasharray="3 7" opacity=".6"/>
          <path d="M44 79H128V128M428 344V396H518M58 344H109V310M450 113H510V70"/>
        </g>
        <g fill="#03B1E3">
          <circle cx="128" cy="128" r="4"/><circle cx="428" cy="344" r="4"/><circle cx="109" cy="310" r="3"/><circle cx="450" cy="113" r="3"/>
          <circle cx="280" cy="25" r="3"/><circle cx="478" cy="223" r="3"/><circle cx="82" cy="223" r="3"/>
        </g>
        <g className="plane-glow">
          <path d="M106 286 280 195 454 286 280 378Z" fill="#03B1E3" opacity=".18" filter="url(#glow)"/>
          <path d="M106 286 280 195 454 286 280 378Z" fill="#102D40" stroke="#1B9FC8" strokeWidth="1.4"/>
          <path d="M106 286V306L280 398 454 306V286L280 378Z" fill="#071620" stroke="#1B9FC8" strokeOpacity=".65"/>
          <path d="M153 292 280 225 407 292 280 359Z" fill="url(#plane)" stroke="#03B1E3" strokeOpacity=".52"/>
          <path d="M106 223 280 132 454 223 280 315Z" fill="#0D2030" fillOpacity=".94" stroke="#65DFFF" strokeWidth="1.4"/>
          <path d="M106 223V239L280 331 454 239V223L280 315Z" fill="#173D50" stroke="#03B1E3" strokeOpacity=".5"/>
          <path d="M137 223 280 148 423 223 280 299Z" stroke="#03B1E3" strokeOpacity=".5" strokeDasharray="5 6"/>
          <path d="M143 223 280 152 417 223 280 295Z" fill="url(#plane)" opacity=".36"/>
          <path d="M106 157 280 66 454 157 280 249Z" fill="#174456" fillOpacity=".87" stroke="#AAF0FF" strokeWidth="1.5"/>
          <path d="M106 157V168L280 260 454 168V157L280 249Z" fill="#123140" stroke="#19B7E3"/>
          <path d="M142 157 280 85 418 157 280 230Z" fill="url(#silk)" fillOpacity=".21" stroke="#7DE6FF" strokeOpacity=".6"/>
          <path d="M142 157 280 230 418 157M280 85V230M210 122 350 194M350 122 210 194" stroke="#A9EFFF" strokeOpacity=".3"/>
          <path d="M250 149 234 157 250 165M310 149 326 157 310 165M291 138 269 178" stroke="#E7FCFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M106 157V286M454 157V286M280 249V378" stroke="#26C9F3" strokeOpacity=".7" strokeDasharray="4 8"/>
        </g>
        <g fontFamily="monospace" fontSize="10" fill="#9CB8C8" letterSpacing="2"><text x="38" y="58">IDEA</text><text x="448" y="429">PRODUCT</text><text x="27" y="410">01 / 04</text></g>
        <path d="M55 90h29M55 94h14M488 384h29M503 388h14" stroke="#75DDF2" opacity=".7"/>
      </svg>
      <div className="visual-bottom"><span>FROM CONCEPT TO CREATION</span><span><i /> DESIGN · CODE · DELIVER</span></div>
    </div>
  );
}
