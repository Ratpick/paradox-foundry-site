import type { EvidenceState } from '../../contracts/release1';

const STATUS_LABELS: Record<EvidenceState, string> = {
  approved: 'Approved term',
  'verified-internal': 'Verified internally',
  proposed: 'Proposed wording',
  hold: 'Publication hold',
};

interface EvidenceStatusProps {
  status: EvidenceState;
  note: string;
}

export default function EvidenceStatus({ status, note }: EvidenceStatusProps) {
  return (
    <aside className="pf-evidence-status" aria-label={`Evidence status: ${STATUS_LABELS[status]}`}>
      <span className={`pf-status pf-status--${status}`}>{STATUS_LABELS[status]}</span>
      <p>{note}</p>
    </aside>
  );
}

