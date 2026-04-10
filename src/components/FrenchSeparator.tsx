interface FrenchSeparatorProps {
  className?: string;
}

const FrenchSeparator = ({ className = "" }: FrenchSeparatorProps) => {
  return (
    <div className={`flex items-center justify-start gap-0 ${className}`}>
      <div className="w-3 h-[2px] bg-[hsl(220,80%,45%)]" />
      <div className="w-4 h-[2px] bg-white" />
      <div className="w-3 h-[2px] bg-[hsl(0,70%,45%)]" />
    </div>
  );
};

export default FrenchSeparator;
