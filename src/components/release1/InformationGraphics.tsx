import type { ReactNode } from 'react';

function GraphicFrame({ id, title, children, equivalent }: { id: string; title: string; children: ReactNode; equivalent: string }) {
  return (
    <figure className="pf-info-graphic" aria-labelledby={`${id}-title`}>
      <figcaption id={`${id}-title`}><span>EXPLANATORY · CANDIDATE</span>{title}</figcaption>
      {children}
      <p className="pf-text-equivalent"><strong>Text equivalent:</strong> {equivalent}</p>
    </figure>
  );
}

export function RelationshipMap() {
  return (
    <GraphicFrame id="relationship" title="Publication, play and governed system" equivalent="Principia provides the publication threshold. Ludus is the playable discipline. The Engine supports governed transformation. Human approval gates any public claim.">
      <div className="pf-relationship-map">
        <div className="pf-diagram-node"><strong>Principia</strong><span>publication</span></div>
        <span className="pf-connector" aria-hidden="true">→</span>
        <div className="pf-diagram-node"><strong>Ludus</strong><span>playable discipline</span></div>
        <span className="pf-connector" aria-hidden="true">↔</span>
        <div className="pf-diagram-node"><strong>Engine</strong><span>governed system</span></div>
      </div>
      <div className="pf-human-gate">HUMAN APPROVAL GATES PUBLIC CLAIMS</div>
    </GraphicFrame>
  );
}

export function EditionAnatomy() {
  const items = ['Recovered entrance', 'Narrative pressure', 'Playable field', 'Gate and transform', 'Return and trace'];
  return (
    <GraphicFrame id="anatomy" title="Edition 0 anatomy" equivalent={`A proposed five-part editorial sequence: ${items.join(', ')}. It describes composition, not approved story copy or mechanics.`}>
      <ol className="pf-anatomy-list">{items.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}</li>)}</ol>
    </GraphicFrame>
  );
}

export function ReaderLoop() {
  const items = ['Read', 'Encounter', 'Decide', 'Transform', 'Return'];
  return (
    <GraphicFrame id="reader-loop" title="Reader / player loop" equivalent={`A candidate high-level loop moves through ${items.join(', ')}, then returns to reading. No detailed Ludus mechanic is asserted.`}>
      <ol className="pf-loop">{items.map((item) => <li key={item}>{item}</li>)}</ol>
    </GraphicFrame>
  );
}

export function EngineLayers() {
  const layers = [
    ['Stewardship', 'human authority'], ['Interface', 'bounded public surface'], ['Execution', 'Brane · authorised operations'],
    ['Logic', 'rules and transformations'], ['Knowledge', 'Brain · governed corpus'], ['Evidence', 'Lab · tests and prototypes'],
  ];
  return (
    <GraphicFrame id="engine-layers" title="Engine layers and human gate" equivalent="The Engine is wider than Brain, Brane or Lab. Stewardship holds human approval above interface, execution, logic, knowledge and evidence layers.">
      <ol className="pf-layer-stack">{layers.map(([name, note]) => <li key={name}><strong>{name}</strong><span>{note}</span></li>)}</ol>
    </GraphicFrame>
  );
}

export function EvidenceStructure() {
  const items = [
    ['Demonstrated fact', 'verified'], ['Candidate material', 'not approved'], ['Patrick review', 'decision gate'],
    ['Published claim', 'public only after approval'], ['Private annex', 'outside the public tree'],
  ];
  return (
    <GraphicFrame id="evidence-structure" title="Current state and evidence" equivalent="Demonstrated facts, candidates, Patrick review, published claims and private annexes are separate states. Private annex material does not enter the public tree.">
      <ul className="pf-state-list">{items.map(([name, note], index) => <li key={name} data-state={index}><strong>{name}</strong><span>{note}</span></li>)}</ul>
    </GraphicFrame>
  );
}

export function LudusPlaceholder() {
  return (
    <GraphicFrame id="ludus-placeholder" title="Neutral playable-field slot" equivalent="A neutral square field reserves space for a verified Ludus example. It encodes no rules, game state or playable claim.">
      <div className="pf-board-placeholder" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>
      <p className="pf-placeholder-label">PLACEHOLDER ONLY · NO RULES ENCODED</p>
    </GraphicFrame>
  );
}
