import styles from "./Wavv.module.css";

function Face() {
  return (
    <g strokeWidth="3.6">
      <path d="M12 62C8 1 101 1 98 62" strokeWidth="12" />
      <path d="M12 62C8 1 101 1 98 62" stroke="var(--leaf)" strokeWidth="5" />
      <path d="M42 25C28 19 34 4 45 12C48-1 64 1 64 14C76 5 86 20 70 29Z" fill="#f46d50" />
      <path d="M14 65C14 37 30 23 55 23S96 39 96 65C101 85 83 97 55 97S9 85 14 65Z" fill="#ffefc9" />
      <path d="M18 73Q28 91 55 90T92 73Q92 94 55 95T18 73" stroke="none" fill="#f2cb88" />
      <g fill="var(--gold)">
        <rect x="3" y="48" width="17" height="32" rx="8" />
        <rect x="90" y="48" width="17" height="32" rx="8" />
      </g>
      <path d="M12 56v15m86-15v15" strokeWidth="4" />
      <g stroke="none">
        <g className={styles.eyes} fill="var(--ground)">
          <ellipse cx="38" cy="57" rx="5.5" ry="8" />
          <ellipse cx="72" cy="57" rx="5.5" ry="8" />
          <path d="M37 54h.1m34 0h.1" stroke="white" />
        </g>
        <path d="M30 71h6m38 0h6" stroke="var(--coral)" strokeWidth="6" />
      </g>
      <path d="M44 71Q55 91 66 71" fill="#f46d50" />
      <path d="M42 69Q55 54 68 69Q57 76 42 69Z" fill="var(--gold)" strokeWidth="3" />
    </g>
  );
}

export function Wavv({ surfing = false, className }: { surfing?: boolean; className?: string }) {
  return (
    <svg className={className} viewBox={surfing ? "0 0 168 164" : "0 0 110 102"} aria-hidden="true"
      fill="none" stroke="var(--ground)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      {!surfing ? <Face /> : <>
        <g className={styles.surfer}>
          <path d="M25 133Q65 126 116 126Q138 126 158 116Q150 143 57 145Q34 145 25 133Z" fill="var(--coral)" />
          <path d="M43 136Q93 139 143 128" stroke="#ffefc9" />
          <path d="M72 111L62 129H76M102 111L114 125H126" strokeWidth="9" />
          <path d="M72 111L62 129H76M102 111L114 125H126" stroke="var(--gold)" strokeWidth="4" />
          <path d="M69 100Q40 105 31 80Q23 63 28 57Q36 55 37 70Q42 58 49 64L57 80L85 82" fill="#ffefc9" />
          <path d="M55 80Q36 105 56 116Q81 131 111 111Q126 100 109 73Z" fill="var(--leaf)" />
          <path d="M61 94Q75 109 102 96" stroke="var(--ground)" strokeWidth="7" />
          <path d="M61 94Q75 109 102 96" stroke="var(--gold)" />
          <g className={styles.wing}>
            <path d="M108 85Q127 87 135 66Q143 49 147 57Q151 61 144 71Q157 62 159 71Q159 75 149 82Q161 80 155 89Q136 108 107 101" fill="#ffefc9" />
          </g>
          <g transform="translate(37 1) scale(.94)" className={styles.head}><Face /></g>
        </g>
        <path d="M6 137Q26 126 48 139T98 140T161 134L153 145Q134 139 111 150T62 152T13 148Z" fill="#55af9f" />
        <path d="M36 148q12-3 25 2t30 2" stroke="var(--cream)" />
        <g className={styles.splash} stroke="#287369" strokeWidth="4">
          <path d="M23 124l-9-5m20 0-4-8M15 131H7" />
        </g>
        <path className={styles.note} d="M12 40q-9 0-9 6t8 5q7-1 7-8V28l10-2v-7l-16 4Z" stroke="none" fill="#b9543f" />
      </>}
    </svg>
  );
}
