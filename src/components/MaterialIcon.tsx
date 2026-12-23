interface MaterialIconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

export function MaterialIcon({ name, className = '', filled = false }: MaterialIconProps) {
  return (
    <span
      className={`material-symbols-outlined ${filled ? 'ms-filled' : ''} ${className}`}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
