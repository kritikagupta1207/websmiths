import { useReveal } from '../hooks/useMotion';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  variant = 'up',
  as: Tag = 'div',
  ...props
}) {
  const [ref, isVisible] = useReveal();
  const baseClass = variant === 'scale' ? 'reveal-scale' : 'reveal';

  return (
    <Tag
      ref={ref}
      className={`${baseClass} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...props.style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
