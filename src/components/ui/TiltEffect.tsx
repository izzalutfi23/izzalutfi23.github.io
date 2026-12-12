import { useRef, type ReactNode } from "react";

interface TiltEffectProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

/**
 * Efek tilt 3D ringan pengganti plugin jQuery .tilt().
 * Hanya aktif untuk perangkat dengan mouse & tanpa prefers-reduced-motion.
 */
const TiltEffect = ({ children, className = "", maxTilt = 6 }: TiltEffectProps) => {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 2 * maxTilt;
    const rotateX = (0.5 - y) * 2 * maxTilt;

    el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const reset = () => {
    const el = ref.current;
    if (el) el.style.transform = "";
  };

  return (
    <div
      ref={ref}
      className={`tilt-effect ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </div>
  );
};

export default TiltEffect;
