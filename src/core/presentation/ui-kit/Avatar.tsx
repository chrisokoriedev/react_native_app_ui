interface AvatarProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  online?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

export function Avatar({
  src,
  alt,
  size = 'md',
  online,
  className = '',
}: AvatarProps) {
  return (
    <div className={`relative shrink-0 ${SIZE_MAP[size]} ${className}`}>
      <img
        src={src}
        alt={alt}
        draggable={false}
        className="w-full h-full rounded-full object-cover ring-1 ring-black/10"
      />
      {online ? (
        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
      ) : null}
    </div>
  );
}
