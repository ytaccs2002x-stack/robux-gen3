export function RobuxIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <img 
      src="/robux-icon.png" 
      alt="Robux" 
      className={className} 
      style={{ objectFit: 'contain' }}
    />
  );
}

export function PlusIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <img 
      src="/plus-icon.png" 
      alt="Plus" 
      className={className} 
      style={{ objectFit: 'contain' }}
    />
  );
}