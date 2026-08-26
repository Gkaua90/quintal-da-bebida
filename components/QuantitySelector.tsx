type QuantitySelectorProps = {
  value: number;
  onChange: (nextValue: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10
}: QuantitySelectorProps) {
  const handleDecrease = () => onChange(Math.max(min, value - 1));
  const handleIncrease = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[#e5d9cd] bg-[#f8f5f2] px-2 py-2">
      <button
        type="button"
        aria-label="Diminuir quantidade"
        onClick={handleDecrease}
        className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#1d1a17] transition hover:bg-[#eadcc9]"
      >
        −
      </button>
      <span className="min-w-7 text-center text-sm font-medium text-[#201c1a]">
        {value}
      </span>
      <button
        type="button"
        aria-label="Aumentar quantidade"
        onClick={handleIncrease}
        className="flex h-8 w-8 items-center justify-center rounded-full text-lg text-[#1d1a17] transition hover:bg-[#eadcc9]"
      >
        +
      </button>
    </div>
  );
}
