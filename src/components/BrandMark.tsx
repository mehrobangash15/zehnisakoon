// The original ZehniSakoon logo mark (head, brain and leaf), cut from public/logo-clear.png.
// It breathes very gently so the brand feels alive; motion stops for reduced-motion users.
export default function BrandMark({ className = 'w-10 h-10', still = false }: { className?: string; still?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={192}
      height={192}
      decoding="async"
      className={`${className} object-contain ${still ? '' : 'brand-breathe'}`}
    />
  );
}
