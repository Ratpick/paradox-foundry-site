import type { RequirementClass, SurfaceClass, VisualSlotId } from '../../contracts/release1';

const SLOT_LABELS: Record<VisualSlotId, string> = {
  masthead: 'Masthead identity slot',
  'edition-zero-hero': 'Edition 0 hero slot',
  tessellation: 'Neutral tessellation placeholder',
  'relationship-map': 'Relationship map slot',
  'product-cards': 'Product card slot',
  anatomy: 'Publication anatomy slot',
  'sample-spread': 'Sample spread slot',
  'ludus-graphic': 'Ludus graphic slot',
  'engine-map': 'Engine map slot',
  'evidence-status': 'Evidence and status slot',
  'founder-image': 'Founder image slot',
  footer: 'Footer treatment slot',
};

interface VisualSlotProps {
  id: VisualSlotId;
  requirementClass?: RequirementClass;
  surfaceClass?: SurfaceClass;
}

export default function VisualSlot({
  id,
  requirementClass = 'REQUIRED BUT SUBSTITUTABLE',
  surfaceClass = 'surface-panel',
}: VisualSlotProps) {
  return (
    <figure className="pf-visual-slot" data-surface-class={surfaceClass}>
      <div className="pf-neutral-pattern" aria-hidden="true" />
      <figcaption>
        <span>{SLOT_LABELS[id]}</span>
        <small>{requirementClass}</small>
      </figcaption>
      <p>
        Neutral placeholder. It does not reconstruct, trace or approximate a brand mark. Replace only through the
        visual insertion contract.
      </p>
    </figure>
  );
}
