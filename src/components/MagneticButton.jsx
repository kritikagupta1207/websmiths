import { useRef, useState } from 'react';
import { useMotionPreferences } from '../hooks/useMotion';

/**
 * Magnetic CTA button / anchor that subtly pulls toward the pointer on desktop.
 * Automatically disables magnet pull on coarse pointers or reduced-motion.
 */
export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  strength = 0.26,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { prefersReduced, isTouchOrSmall } = useMotionPreferences();

  const handleMouseMove = (e) => {
    if (prefersReduced || isTouchOrSmall || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform:
      offset.x !== 0 || offset.y !== 0
        ? `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`
        : undefined,
    transition:
      offset.x === 0 && offset.y === 0
        ? 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)'
        : 'transform 80ms linear',
  };

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
        style={style}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
