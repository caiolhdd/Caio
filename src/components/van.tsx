import { motion, useTransform, type MotionValue } from "motion/react";

/** Van de serviço. As rodas giram conforme ela anda (`x` em pixels). */
export function Van({ x, className }: { x: MotionValue<number>; className?: string }) {
  const giro = useTransform(x, (v) => v * 1.6);
  return (
    <svg viewBox="0 0 320 170" className={className} aria-hidden="true">
      <ellipse cx="160" cy="160" rx="150" ry="7" fill="#0005" />
      <g fill="none" stroke="#a9b3bc" strokeWidth="5" strokeLinecap="round">
        <path d="M34 14h168M34 25h168" />
        <path d="M56 14v11M86 14v11M116 14v11M146 14v11M176 14v11" strokeWidth="4" />
        <path d="M54 26v10M184 26v10" />
      </g>
      <path fill="#fff" d="M22 36h196c22 0 34 8 46 26l22 32c18 4 24 12 24 28v22H10V48q0-12 12-12z" />
      <path fill="#dbe1e6" d="M10 124h300v20H10z" />
      <path fill="#ff5426" d="M10 100h280q8 3 12 8H10z" />
      <path fill="#1d2630" d="M208 50h12c14 0 23 6 32 19l16 24h-60z" />
      <path fill="#4a6078" d="M214 56h8c10 0 17 5 24 15l4 6h-36z" />
      <path fill="none" stroke="#b7c0c8" strokeWidth="2" d="M200 46v96M106 46v96" />
      <path stroke="#7c8893" strokeWidth="4" strokeLinecap="round" d="M184 84h9M212 104h9" />
      <path fill="#ffe28a" d="M296 104q10 4 13 13h-13z" />
      <path fill="#c8321a" d="M10 78h6v18h-6z" />
      {[70, 250].map((cx) => (
        <g key={cx} transform={`translate(${cx} 142)`}>
          <circle r="25" fill="#0d1218" />
          <motion.g style={{ rotate: giro, transformBox: "fill-box", transformOrigin: "center" }}>
            <circle r="13" fill="#cfd5db" />
            <path stroke="#4a5560" strokeWidth="3.5" d="M-13 0h26M0-13v26" />
          </motion.g>
        </g>
      ))}
    </svg>
  );
}
