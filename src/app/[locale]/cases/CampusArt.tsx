// A decorative campus skyline in the atlas palette, drawn entirely on the server.
export function CampusArt() {
  return <svg viewBox="0 0 480 220" fill="none" aria-hidden="true" focusable="false">
    <circle cx="327" cy="78" r="51" fill="#dd855b" />
    <path d="M3 168 80 119l35 11 59-46 35 23 33-17 66 43 66-50 95 72v43H3Z" fill="var(--atlas-jade)" opacity=".12" />
    <path d="M36 185 101 130l43 28 81-37 72 42 64-32 29 8 59-25 27 78H36Z" fill="var(--atlas-jade)" opacity=".2" />
    <g stroke="var(--atlas-jade-dark)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
      <path d="M80 73q12 0 16 8 2-9 15-12m8-18q8 0 12 7 1-8 12-9m242 20q8 0 12 7 1-8 12-9" />
      <path d="M80 195v-49h310v49" fill="var(--atlas-paper-bright)" />
      <path d="M52 141q38 0 58-18h249q24 18 58 18l-17 9H67Z" fill="var(--atlas-jade)" />
      {[87,112,137,302,327,352].map(x => <g key={x} transform={`translate(${x} 0)`}>
        <path d="M6 194v-28a7 7 0 0 1 14 0v28" fill="var(--atlas-jade-pale)" />
        <path d="M13 161v33m-7-21h14" strokeWidth="1" />
      </g>)}
      <path d="M171 196V107h127v89" fill="var(--atlas-paper-bright)" />
      <path d="M174 114h121m-121 10h121m-121 14h121" />
      <path d="M195 99V77h78v22" fill="var(--atlas-paper-bright)" />
      <path d="M164 70q39 6 70-32 30 38 70 32l-14 10H178Zm-20 28q50 7 70-7h41q21 14 70 7l-15 12H159Z" fill="var(--atlas-jade)" />
      <path d="M234 38v-9m-52 96v70m105-70v70" strokeWidth="4" />
      <path d="M210 195v-27a24 24 0 1 1 48 0v27Z" fill="var(--atlas-jade)" />
      <path d="M234 148v47m-17-28h34" stroke="var(--atlas-paper)" strokeWidth="1.4" />
      {[46,69,404,430].map((x, i) => <g key={x} transform={`translate(${x} 195) scale(${i % 2 ? .78 : 1})`}>
        <path d="M0-10c-37-15-14-70 0-81 14 10 37 66 0 81Z" fill="var(--atlas-jade-pale)" />
        <path d="M0 0v-65m0 38-10-13m10 1 8-12" />
      </g>)}
      <path d="M8 196h460m-304 6h141m-153 6h165m-177 6h189" />
    </g>
  </svg>
}
