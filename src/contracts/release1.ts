export type RequirementClass =
  | 'RELEASE BLOCKER'
  | 'REQUIRED BUT SUBSTITUTABLE'
  | 'DESIRABLE'
  | 'POST-R1';

export type EvidenceState = 'approved' | 'verified-internal' | 'proposed' | 'hold';

// Future tessellation surfaces are semantic interfaces only. They remain
// neutral until an approved vector source master exists.
export type SurfaceClass =
  | 'surface-base'
  | 'surface-reading'
  | 'surface-panel'
  | 'surface-elevated'
  | 'surface-divider'
  | 'surface-hero'
  | 'surface-editorial'
  | 'surface-instructional'
  | 'surface-systems'
  | 'surface-footer'
  | 'reduced-texture-fallback'
  | 'solid-colour-fallback';

export const SURFACE_CLASSES: readonly SurfaceClass[] = [
  'surface-base',
  'surface-reading',
  'surface-panel',
  'surface-elevated',
  'surface-divider',
  'surface-hero',
  'surface-editorial',
  'surface-instructional',
  'surface-systems',
  'surface-footer',
  'reduced-texture-fallback',
  'solid-colour-fallback',
];

export type DirectionProfileId =
  | 'neutral'
  | 'instrument'
  | 'editorial-threshold'
  | 'demonstration'
  | 'bounded-hybrid';

export type RouteId = 'home' | 'principia' | 'ludus' | 'engine' | 'about' | 'privacy';

export type VisualSlotId =
  | 'masthead'
  | 'edition-zero-hero'
  | 'tessellation'
  | 'relationship-map'
  | 'product-cards'
  | 'anatomy'
  | 'sample-spread'
  | 'ludus-graphic'
  | 'engine-map'
  | 'evidence-status'
  | 'founder-image'
  | 'footer';

export interface DirectionProfile {
  id: DirectionProfileId;
  sectionDensity: 'open' | 'balanced' | 'compressed';
  layout: 'single-axis' | 'editorial' | 'demonstration-led';
  imageCrop: 'contained' | 'threshold' | 'evidence-led';
  spatialTransition: 'rule' | 'field' | 'sequence';
  patternStrength: 'off' | 'low' | 'medium';
  informationGraphicProminence: 'supporting' | 'paired' | 'leading';
  editorialFraming: 'restrained' | 'chaptered' | 'captioned';
  componentTreatment: 'plain' | 'framed' | 'indexed';
}

export interface RouteAction {
  label: string;
  href: string;
  priority: 'primary' | 'secondary';
}

export interface RouteSection {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  status: EvidenceState;
  evidenceNote: string;
  visualSlot?: VisualSlotId;
  surfaceClass?: SurfaceClass;
  requirementClass?: RequirementClass;
}

export interface RouteContract {
  id: RouteId;
  path: '/' | '/principia' | '/ludus' | '/engine' | '/about' | '/privacy';
  navLabel?: 'Principia' | 'Ludus' | 'Engine' | 'About';
  title: string;
  purpose: string;
  audience: string;
  firstScreen: string;
  description: string;
  actions: RouteAction[];
  sections: RouteSection[];
}

export const DIRECTION_PROFILES: Record<DirectionProfileId, DirectionProfile> = {
  neutral: {
    id: 'neutral',
    sectionDensity: 'balanced',
    layout: 'single-axis',
    imageCrop: 'contained',
    spatialTransition: 'rule',
    patternStrength: 'low',
    informationGraphicProminence: 'supporting',
    editorialFraming: 'restrained',
    componentTreatment: 'plain',
  },
  instrument: {
    id: 'instrument',
    sectionDensity: 'compressed',
    layout: 'single-axis',
    imageCrop: 'contained',
    spatialTransition: 'sequence',
    patternStrength: 'low',
    informationGraphicProminence: 'leading',
    editorialFraming: 'captioned',
    componentTreatment: 'indexed',
  },
  'editorial-threshold': {
    id: 'editorial-threshold',
    sectionDensity: 'open',
    layout: 'editorial',
    imageCrop: 'threshold',
    spatialTransition: 'field',
    patternStrength: 'medium',
    informationGraphicProminence: 'supporting',
    editorialFraming: 'chaptered',
    componentTreatment: 'framed',
  },
  demonstration: {
    id: 'demonstration',
    sectionDensity: 'balanced',
    layout: 'demonstration-led',
    imageCrop: 'evidence-led',
    spatialTransition: 'sequence',
    patternStrength: 'off',
    informationGraphicProminence: 'leading',
    editorialFraming: 'captioned',
    componentTreatment: 'indexed',
  },
  'bounded-hybrid': {
    id: 'bounded-hybrid',
    sectionDensity: 'balanced',
    layout: 'editorial',
    imageCrop: 'contained',
    spatialTransition: 'rule',
    patternStrength: 'low',
    informationGraphicProminence: 'paired',
    editorialFraming: 'chaptered',
    componentTreatment: 'framed',
  },
};

// The visual foundation is an implementation candidate, not public identity approval.
export const ACTIVE_DIRECTION_PROFILE: DirectionProfileId = 'bounded-hybrid';

export const FIXED_PUBLIC_ROUTES = [
  '/',
  '/principia',
  '/ludus',
  '/engine',
  '/about',
  '/privacy',
] as const;

export const PRIMARY_NAV = [
  { label: 'Principia', href: '/principia' },
  { label: 'Ludus', href: '/ludus' },
  { label: 'Engine', href: '/engine' },
  { label: 'About', href: '/about' },
] as const;

export const EDITION_ZERO_ACTION = {
  label: 'Edition 0',
  href: '/principia#edition-0',
} as const;

export const ROUTE_CONTRACTS: Record<RouteId, RouteContract> = {
  home: {
    id: 'home',
    path: '/',
    title: 'Paradox Foundry',
    purpose: 'Orient a first-time visitor without making unapproved capability claims.',
    audience: 'Funders, partners, readers and collaborators arriving without prior context.',
    firstScreen: 'Identity, a controlled orientation statement and the Edition 0 action.',
    description: 'Release 1 preview structure for Paradox Foundry.',
    actions: [
      { label: 'Edition 0', href: '/principia#edition-0', priority: 'primary' },
      { label: 'Explore Ludus', href: '/ludus', priority: 'secondary' },
    ],
    sections: [
      {
        id: 'orientation',
        eyebrow: 'Orientation',
        title: 'Edition 0 is the current pilot',
        summary: 'The publication, playable discipline and governed system are presented as connected but distinct parts of the work.',
        status: 'proposed',
        evidenceNote: 'Interim orientation only. Exact public positioning requires Patrick approval.',
        visualSlot: 'masthead',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'relationships',
        eyebrow: 'Relationships',
        title: 'The publication, game and engine stay distinct',
        summary: 'A labelled map distinguishes Principia, Ludus and the Engine without collapsing them into one product claim.',
        status: 'proposed',
        evidenceNote: 'Explanatory structure; not an approved product or capability claim.',
        visualSlot: 'relationship-map',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'release-status',
        eyebrow: 'Release status',
        title: 'Status stays beside the claim',
        summary: 'Facts, candidates, approval gates and private annexes remain visibly separate.',
        status: 'verified-internal',
        evidenceNote: 'The public route set is fixed; private annex material is excluded.',
        visualSlot: 'evidence-status',
        requirementClass: 'RELEASE BLOCKER',
      },
    ],
  },
  principia: {
    id: 'principia',
    path: '/principia',
    navLabel: 'Principia',
    title: 'Principia Paradoxica',
    purpose: 'Present the publication and Edition 0 without turning candidate material into canon.',
    audience: 'Readers, funders, publishers and cultural partners.',
    firstScreen: 'Confirmed publication name, release status and Edition 0 anchor.',
    description: 'Principia Paradoxica and Edition 0 release preview.',
    actions: [
      { label: 'Edition 0', href: '#edition-0', priority: 'primary' },
      { label: 'About the Foundry', href: '/about', priority: 'secondary' },
    ],
    sections: [
      {
        id: 'publication',
        eyebrow: 'Publication',
        title: 'A publication with a story-world inside it',
        summary: 'Principia Paradoxica combines narrative, puzzle, artefact and strategic play. Exact public wording remains under review.',
        status: 'approved',
        evidenceNote: 'Governing distinction approved; this shorter public-facing phrasing is candidate copy.',
        visualSlot: 'anatomy',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'edition-0',
        eyebrow: 'Edition 0',
        title: 'The current pilot',
        summary: 'This threshold reserves the object, synopsis, sample and participation surfaces without implying availability.',
        status: 'hold',
        evidenceNote: 'No release, availability or audience-testing claim is authorised by this shell.',
        visualSlot: 'edition-zero-hero',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'sample',
        eyebrow: 'Sample',
        title: 'A sample belongs to a source',
        summary: 'The space remains intentionally bounded until a spoiler-safe, permissioned sample is selected.',
        status: 'hold',
        evidenceNote: 'Use an accessible text substitute until an approved sample is supplied.',
        visualSlot: 'sample-spread',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
    ],
  },
  ludus: {
    id: 'ludus',
    path: '/ludus',
    navLabel: 'Ludus',
    title: 'Ludus Paradoxica',
    purpose: 'Introduce the confirmed game name while containing prototype and play claims.',
    audience: 'Players, funders, designers and potential testing partners.',
    firstScreen: 'Confirmed name, clear status and no unverified gameplay promise.',
    description: 'Ludus Paradoxica release preview.',
    actions: [
      { label: 'Read Principia', href: '/principia', priority: 'primary' },
      { label: 'View Engine', href: '/engine', priority: 'secondary' },
    ],
    sections: [
      {
        id: 'game-status',
        eyebrow: 'Game',
        title: 'A confirmed name; a controlled proposition',
        summary: 'Ludus Paradoxica is the approved game name. Detailed mechanics, format and readiness remain outside this draft.',
        status: 'approved',
        evidenceNote: 'Confirmed name. All further public game claims remain decision-gated.',
        visualSlot: 'ludus-graphic',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'checks',
        eyebrow: 'Participation',
        title: 'The loop is explanatory, not a rules claim',
        summary: 'A high-level sequence can orient a reader without publishing unverified game rules.',
        status: 'verified-internal',
        evidenceNote: 'Candidate explanatory structure; detailed mechanics are withheld.',
        visualSlot: 'evidence-status',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'demonstration',
        eyebrow: 'Demonstration',
        title: 'A neutral field holds the demonstration space',
        summary: 'A future verified example can enter here without changing the page structure.',
        status: 'proposed',
        evidenceNote: 'Placeholder only. It encodes no game state or mechanics.',
        visualSlot: 'product-cards',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
    ],
  },
  engine: {
    id: 'engine',
    path: '/engine',
    navLabel: 'Engine',
    title: 'The Paradox Engine',
    purpose: 'Describe the system boundary without publishing unsupported AI or readiness claims.',
    audience: 'Technical partners, funders and collaborators.',
    firstScreen: 'System name, bounded role and explicit evidence status.',
    description: 'The Paradox Engine release preview.',
    actions: [
      { label: 'View Ludus', href: '/ludus', priority: 'primary' },
      { label: 'About the Foundry', href: '/about', priority: 'secondary' },
    ],
    sections: [
      {
        id: 'boundary',
        eyebrow: 'System boundary',
        title: 'The system boundary comes before capability claims',
        summary: 'This view explains governed layers and responsibilities without asserting readiness or autonomous capability.',
        status: 'hold',
        evidenceNote: 'Claims require an identified source, limitation, version and Patrick approval.',
        visualSlot: 'engine-map',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'governance',
        eyebrow: 'Governance',
        title: 'Human approval remains the governing gate',
        summary: 'The Stewardship Model places consequential public decisions under human authority.',
        status: 'approved',
        evidenceNote: 'Approved governance terminology; implementation detail remains bounded.',
        visualSlot: 'relationship-map',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'evidence',
        eyebrow: 'Evidence',
        title: 'Brain, Brane and Lab are foundations, not the whole',
        summary: 'Knowledge, execution and evidence sit inside a wider Engine boundary with visible human approval.',
        status: 'verified-internal',
        evidenceNote: 'Private technical annexes remain private.',
        visualSlot: 'evidence-status',
        requirementClass: 'RELEASE BLOCKER',
      },
    ],
  },
  about: {
    id: 'about',
    path: '/about',
    navLabel: 'About',
    title: 'About Paradox Foundry',
    purpose: 'Provide a restrained founder and organisation account with no speculative partnerships.',
    audience: 'Funders, partners, press and collaborators.',
    firstScreen: 'Plain organisation identity and controlled founder context.',
    description: 'About Paradox Foundry.',
    actions: [
      { label: 'Read Principia', href: '/principia', priority: 'primary' },
      { label: 'Privacy', href: '/privacy', priority: 'secondary' },
    ],
    sections: [
      {
        id: 'organisation',
        eyebrow: 'Organisation',
        title: 'Institutional wording remains deliberately spare',
        summary: 'This route holds the Foundry identity while legal description and public contact wording await approval.',
        status: 'hold',
        evidenceNote: 'Do not infer a public proposition from historical business cards or candidate copy.',
        visualSlot: 'masthead',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'founder',
        eyebrow: 'Founder',
        title: 'Founder material requires provenance and consent',
        summary: 'The biography and portrait slots remain empty until approved source material is supplied.',
        status: 'hold',
        evidenceNote: 'No portrait is required if a neutral text treatment is approved as the substitute.',
        visualSlot: 'founder-image',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
    ],
  },
  privacy: {
    id: 'privacy',
    path: '/privacy',
    title: 'Privacy',
    purpose: 'State what the Release 1 shell actually stores or transmits.',
    audience: 'Every visitor.',
    firstScreen: 'Short, plain-language data statement with revision date.',
    description: 'Privacy information for the Paradox Foundry Release 1 preview.',
    actions: [{ label: 'Return home', href: '/', priority: 'primary' }],
    sections: [
      {
        id: 'current-behaviour',
        eyebrow: 'Current preview',
        title: 'Display preferences only',
        summary: 'This preview stores selected theme and texture preferences in browser local storage. It contains no analytics, forms or newsletter integration.',
        status: 'verified-internal',
        evidenceNote: 'Verified against the current source on 18 July 2026. Recheck before release if the implementation changes.',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'change-control',
        eyebrow: 'Change control',
        title: 'New collection requires a new notice',
        summary: 'Analytics, forms, mailing lists or third-party embeds may not be added under this contract without privacy review and revised wording.',
        status: 'approved',
        evidenceNote: 'Release boundary; it does not claim future systems are absent forever.',
        visualSlot: 'footer',
        requirementClass: 'RELEASE BLOCKER',
      },
    ],
  },
};
