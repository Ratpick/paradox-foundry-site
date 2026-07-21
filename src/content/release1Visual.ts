import type { RouteId, SurfaceClass } from '../contracts/release1';

export interface VisualPageCopy {
  label: string;
  intro: string;
  heroAsset?: 'foundry' | 'principia' | 'edition0';
  surface: SurfaceClass;
}

export const VISUAL_PAGE_COPY: Record<RouteId, VisualPageCopy> = {
  home: {
    label: 'Release 1 · visual implementation candidate',
    intro: 'Edition 0 is the current pilot at the centre of this Release 1 review surface. Publication wording, availability and public claims remain decision-gated.',
    heroAsset: 'principia',
    surface: 'surface-hero',
  },
  principia: {
    label: 'Publication · draft, not publication-approved',
    intro: 'A print-led episodic publication combining narrative, puzzle, artefact and strategic play. Its story-world includes forbidden or lost codices with the same title.',
    heroAsset: 'principia',
    surface: 'surface-editorial',
  },
  ludus: {
    label: 'Playable discipline · draft, not publication-approved',
    intro: 'Ludus Paradoxica is the confirmed game name. This page reserves an instructional surface without asserting unverified mechanics or readiness.',
    surface: 'surface-instructional',
  },
  engine: {
    label: 'Governed system · draft, not publication-approved',
    intro: 'The Engine is broader than Brain, Brane or Lab. This candidate view separates current evidence, proposed structure and human approval points.',
    surface: 'surface-systems',
  },
  about: {
    label: 'Institutional surface · draft, not publication-approved',
    intro: 'A bounded place for approved Foundry and founder information. Legal wording, biography, portrait and public contact details remain held.',
    heroAsset: 'foundry',
    surface: 'surface-hero',
  },
  privacy: {
    label: 'Privacy · implementation statement',
    intro: 'This review build stores theme and texture preferences in your browser. It has no analytics, forms or newsletter integration.',
    surface: 'solid-colour-fallback',
  },
};
