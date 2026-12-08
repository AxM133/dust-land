export default function Chevron({ className }: { className: string }) {
  return (
    <svg
      width="25"
      height="50"
      viewBox="0 0 25 50"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M25 0.5L0.7 25L25 49.5" className={className} />
    </svg>
  );
}
