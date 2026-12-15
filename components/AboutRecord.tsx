import { PalmCrown } from "./Island";

function Record() {
  return (
    <svg viewBox="0 0 360 360" className="record-disc" fill="none" aria-hidden="true">
      <circle cx="180" cy="180" r="178" fill="#091e22" stroke="#102f32" strokeWidth="3" />
      {Array.from({ length: 23 }, (_, i) => (
        <circle key={i} cx="180" cy="180" r={74 + i * 4.35} stroke="#35605b" strokeWidth={i % 6 ? 0.85 : 2} opacity={i % 6 ? .55 : .9} />
      ))}
      <path fill="#b3d6b8" opacity=".17" d="M220 12A172 172 0 0 1 313 71L232 137A68 68 0 0 0 196 114ZM140 348A172 172 0 0 1 47 289L128 223A68 68 0 0 0 164 246Z" />
      <path d="M245 22 206 116M255 26 211 118M115 338 154 244M105 334 149 242" stroke="#b3d6b8" strokeWidth="2" opacity=".25" />
      <circle cx="180" cy="180" r="64" fill="var(--gold)" />
      <path fill="var(--coral)" d="M120 158a64 64 0 0 1 120 0Z" />
      <path fill="var(--leaf)" d="M120 202a64 64 0 0 0 120 0Z" />
      <circle cx="180" cy="180" r="51" stroke="var(--ground)" />
      <circle cx="180" cy="180" r="9" fill="var(--cream)" stroke="var(--ground)" strokeWidth="4" />
      <path d="M145 192q9-6 18 0t18 0 18 0 18 0" stroke="var(--ground)" strokeWidth="3" />
    </svg>
  );
}

function Sleeve() {
  return (
    <div className="record-sleeve">
      <svg viewBox="0 0 360 360" aria-hidden="true" fill="var(--ground)">
        <path fill="#ffda8a" d="M0 0h360v360H0z" />
        <circle cx="213" cy="197" r="79" fill="#ee7458" />
        <g fill="none" stroke="#ffda8a">
          <path strokeWidth="3" d="M120 171h188m-188 11h188" />
          <path strokeWidth="5" d="M120 195h188m-188 13h188" />
        </g>
        <path fill="#4c9681" d="m0 157 35 12 23-4 28 25 19-5 41 17 40 14 57 3 45-29 46-3 26-29v88H0Z" />
        <path fill="#216867" d="M0 184Q49 173 106 213Q131 217 166 226H0ZM227 224L282 207L304 195L339 190L360 171V233Z" />
        <path fill="#26837e" d="M0 220h360v140H0z" />
        <path fill="#f5b856" d="M142 220h140l-38 5 12 4-25 3 17 4-21 3 11 3-44 10 6-8-32-1 30-5-15-5 10-4Z" />
        <g className="record-glints" fill="none" stroke="#ffe09e" strokeLinecap="round" strokeWidth="3">
          <path d="M90 235h18m45-2h41m-8 16h46m-10-23h52m-7 16h22M61 260h68m25 6h47m-134 10h17" />
        </g>
        <g className="record-boat">
          <path d="M90 240Q107 225 119 198L117 238Z" fill="#fff1c9" />
          <path d="M123 206L137 236L122 238Z" fill="#ee7458" />
          <path d="M85 242H145L134 249H95Z" />
          <path stroke="var(--ground)" strokeWidth="2" d="M120 196v49" />
        </g>
        <path fill="#12494c" d="M0 282Q44 242 111 277T217 277T360 268V360H0Z" />
        <path d="M0 305Q38 286 97 299T236 293T360 300V360H0Z" />
        <path d="M340 315Q356 185 305 112Q370 173 360 311Z" />
        <g transform="translate(310 117) scale(.82) rotate(10)"><PalmCrown /></g>
        <path d="M0 238Q24 213 27 175Q32 221 10 256Z" />
        <g transform="translate(26 180) scale(.56) rotate(-8)"><PalmCrown /></g>
        <g className="record-gulls" stroke="var(--ground)" strokeWidth="3.2" strokeLinecap="round" fill="none">
          <path d="M181 148q11-6 20 2 6-12 19-10M217 160q8-4 13 2 3-7 11-6" />
        </g>
        <g fill="none" strokeWidth="4">
          {["#74c493","#f5bc52","#ee7458"].map((stroke, index) => (
            <path key={stroke} stroke={stroke} transform={`translate(0 ${index * 8})`} d="M-5 308Q40 291 90 306T206 310T330 304L365 308" />
          ))}
        </g>
        <text x="180" y="347" fill="#fff1c9" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="4">CEBU • PHILIPPINES</text>
      </svg>
      <p className="about-tagline">Vintage soul.<br /> Ocean heart.<br /> Curious mind.</p>
    </div>
  );
}

export function AboutRecord() {
  return (
    <div className="about-record" data-scroll-reveal="record" data-ambient="">
      <div className="record-pocket"><Record /></div>
      <Sleeve />
    </div>
  );
}

export function SoundWave() {
  return (
    <div className="sound-wave" aria-hidden="true">
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" fill="none" strokeWidth="2.5">
        {["#267765", "#e79b36", "#db6046"].map((stroke, i) => (
          <path key={stroke} stroke={stroke} vectorEffect="non-scaling-stroke"
            d={`M0 ${13 + 7 * i} ` + "q25 -16 50 0t50 0 ".repeat(12)} />
        ))}
      </svg>
    </div>
  );
}
