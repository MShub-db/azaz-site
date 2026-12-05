interface AzazGroupLogoProps {
  className?: string;
}

export function AzazGroupLogo({ className = '' }: AzazGroupLogoProps) {
  return (
    <img
      src="/assets/aistudio/Azaz_b4afb96d.png"
      alt="Azaz Group — The Name of Trust"
      referrerPolicy="no-referrer"
      className={`object-contain select-none ${className}`}
    />
  );
}
