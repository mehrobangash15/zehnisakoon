'use client';

/** A row of pill buttons for picking one option (difficulty, length, theme...). */
export default function Choice<T extends string | number>({ label, options, value, onChange }: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="mb-4" role="group" aria-label={label}>
      <p className="text-sm font-semibold text-gray-600 mb-2">{label}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button
            key={String(o.value)}
            onClick={() => onChange(o.value)}
            aria-pressed={value === o.value}
            className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all duration-300 ${value === o.value ? 'bg-ocean-700 border-ocean-700 text-white shadow-[0_6px_14px_-8px_rgba(36,92,72,.8)]' : 'bg-white border-[#d2d9cd] text-ocean-700 hover:bg-lavender-100'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
