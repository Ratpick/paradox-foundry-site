interface TessellationProps {
  id: string;
}

/**
 * Neutral deterministic field. This is deliberately not derived from any logo.
 * It proves phase, density and fallback behaviour while the vector master is held.
 */
export default function Tessellation({ id }: TessellationProps) {
  const patternId = `pf-field-${id}`;

  return (
    <svg className="pf-tessellation" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={patternId} width="160" height="80" patternUnits="userSpaceOnUse">
          <path d="M0 40 40 0h40l40 40-40 40H40Z" fill="none" />
          <path d="M80 40 120 0h40l40 40-40 40h-40Z" fill="none" />
          <path d="M40 40h80" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
