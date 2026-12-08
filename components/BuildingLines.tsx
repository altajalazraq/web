/** Line drawing of a building, used as a quiet illustration. */
export default function BuildingLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 360" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 330h380v14H20z" />
      <path d="M50 330V150l90-40v220" />
      <path d="M140 330V60l70-30 70 30v270" />
      <path d="M280 330V120l90 30v180" />
      <path d="M210 30v300" />
      {/* windows, left block */}
      <path d="M72 175h20v26H72zM106 165h20v26h-20zM72 225h20v26H72zM106 215h20v26h-20zM72 275h20v26H72zM106 265h20v26h-20z" />
      {/* windows, tower */}
      <path d="M160 90h28v34h-28zM232 90h28v34h-28zM160 150h28v34h-28zM232 150h28v34h-28zM160 210h28v34h-28zM232 210h28v34h-28z" />
      {/* entrance */}
      <path d="M178 330v-56h64v56M168 274h84" />
      {/* right block */}
      <path d="M302 165h18v80h-18zM336 172h18v80h-18zM302 270h52v40h-52z" />
    </svg>
  );
}
