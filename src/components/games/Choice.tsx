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
            className={`px-4 py-2 rounded-full border text-sm font-semibold ${value === o.value ? 'bg-calm-600 border-calm-600 text-white' : 'bg-white border-[#dcebe2] text-ocean-700'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
