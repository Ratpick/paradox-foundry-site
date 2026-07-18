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
  | 'surface-hero'
  | 'surface-editorial'
  | 'surface-instructional'
  | 'surface-systems'
  | 'surface-footer'
  | 'reduced-texture fallback'
  | 'solid-colour fallback';

export const SURFACE_CLASSES: readonly SurfaceClass[] = [
  'surface-base',
  'surface-reading',
  'surface-panel',
  'surface-elevated',
  'surface-hero',
  'surface-editorial',
  'surface-instructional',
  'surface-systems',
  'surface-footer',
  'reduced-texture fallback',
  'solid-colour fallback',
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

// Release 1 remains visually neutral until Patrick approves a Claude Design direction.
export const ACTIVE_DIRECTION_PROFILE: DirectionProfileId = 'neutral';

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
        title: 'One front door; four public areas',
        summary: 'This neutral shell establishes the approved route hierarchy while public positioning copy remains under review.',
        status: 'proposed',
        evidenceNote: 'Structure is fixed by the Release 1 objective. Public positioning wording requires Patrick approval.',
        visualSlot: 'masthead',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'relationships',
        eyebrow: 'Relationships',
        title: 'The publication, game and engine stay distinct',
        summary: 'The relationship model is reserved for a factual, source-backed diagram or an accessible text substitute.',
        status: 'hold',
        evidenceNote: 'Do not publish a relationship claim until labels and evidence are approved.',
        visualSlot: 'relationship-map',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'release-status',
        eyebrow: 'Release status',
        title: 'Evidence appears where the claim appears',
        summary: 'Release 1 keeps status and limitations inside the relevant page rather than creating a separate evidence route.',
        status: 'verified-internal',
        evidenceNote: 'The fixed route contract explicitly prohibits a public /evidence route.',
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
        title: 'A controlled public description is pending',
        summary: 'Working description (approval required): Principia Paradoxica is a print-led episodic publication combining narrative, puzzle, artefact and strategic play. Its story-world includes forbidden or lost codices also titled Principia Paradoxica.',
        status: 'approved',
        evidenceNote: 'Terminology is approved; extended positioning and canon claims remain candidate wording.',
        visualSlot: 'anatomy',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'edition-0',
        eyebrow: 'Edition 0',
        title: 'A bounded release surface',
        summary: 'The final synopsis, sample materials, availability and call to action remain held until evidence and wording are approved.',
        status: 'hold',
        evidenceNote: 'No release, availability or audience-testing claim is authorised by this shell.',
        visualSlot: 'edition-zero-hero',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'sample',
        eyebrow: 'Sample',
        title: 'Sample material needs provenance',
        summary: 'A sample spread may occupy this slot only after its source, status and permissions are recorded.',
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
        title: 'The name is confirmed; the public proposition is not',
        summary: 'Ludus Paradoxica is the approved game name. Mechanics, format, readiness and participation claims remain controlled.',
        status: 'approved',
        evidenceNote: 'Do not restore HexaGo as the public product name.',
        visualSlot: 'ludus-graphic',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'checks',
        eyebrow: 'Technical status',
        title: 'Automated checks are not human validation',
        summary: 'The current runner completed 12 named checks on 18 July 2026; this does not close accessibility, device, narrative or publication review.',
        status: 'verified-internal',
        evidenceNote: 'Internal technical fact. Public use remains held pending revision identity, provenance and Patrick approval.',
        visualSlot: 'evidence-status',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'demonstration',
        eyebrow: 'Demonstration',
        title: 'No mandatory C1 board state',
        summary: 'A static, approved example may replace an interactive or algorithmic demonstration for Release 1.',
        status: 'proposed',
        evidenceNote: 'C1 is not a release blocker. Any example must carry source and status.',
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
        title: 'Capability wording is held',
        summary: 'Release 1 may explain relationships and verified workflow boundaries, but not claim advanced AI, consciousness or production readiness without evidence.',
        status: 'hold',
        evidenceNote: 'Claims require an identified source, limitation, version and Patrick approval.',
        visualSlot: 'engine-map',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'governance',
        eyebrow: 'Governance',
        title: 'Current terminology is the Stewardship Model',
        summary: 'Reverse Agrippa is deprecated. DAO IZM is paused as a public crypto or DAO vehicle.',
        status: 'approved',
        evidenceNote: 'Useful governance logic may survive only through the Stewardship Model.',
        visualSlot: 'relationship-map',
        requirementClass: 'REQUIRED BUT SUBSTITUTABLE',
      },
      {
        id: 'evidence',
        eyebrow: 'Evidence',
        title: 'Evidence stays beside each claim',
        summary: 'A visible source and limitation treatment replaces a separate public evidence route.',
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
        title: 'Legal and public wording need one approved source',
        summary: 'The final company description, registered details and public contact surface remain held for legal and Patrick approval.',
        status: 'hold',
        evidenceNote: 'Do not infer a public proposition from historical business cards or candidate copy.',
        visualSlot: 'masthead',
        requirementClass: 'RELEASE BLOCKER',
      },
      {
        id: 'founder',
        eyebrow: 'Founder',
        title: 'Founder copy remains candidate material',
        summary: 'A portrait or biography may be inserted only with approval, provenance and an accessible text alternative.',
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
        title: 'Theme preference only',
        summary: 'This preview stores the selected light or dark theme in browser local storage. It contains no analytics, forms or newsletter integration.',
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
