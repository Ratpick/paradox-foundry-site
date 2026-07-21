import Head from 'next/head';
import Link from 'next/link';
import {
  ACTIVE_DIRECTION_PROFILE,
  DIRECTION_PROFILES,
  type RouteContract,
  type VisualSlotId,
} from '../../contracts/release1';
import EvidenceStatus from './EvidenceStatus';
import VisualSlot from './VisualSlot';
import BrandAsset from './BrandAsset';
import Tessellation from './Tessellation';
import { EditionAnatomy, EngineLayers, EvidenceStructure, LudusPlaceholder, ReaderLoop, RelationshipMap } from './InformationGraphics';
import { VISUAL_PAGE_COPY } from '../../content/release1Visual';

interface ReleasePageProps {
  contract: RouteContract;
}

export default function ReleasePage({ contract }: ReleasePageProps) {
  const profile = DIRECTION_PROFILES[ACTIVE_DIRECTION_PROFILE];
  const pageCopy = VISUAL_PAGE_COPY[contract.id];

  const renderVisual = (slot?: VisualSlotId) => {
    if (slot === 'relationship-map') return <RelationshipMap />;
    if (slot === 'anatomy') return <EditionAnatomy />;
    if (slot === 'ludus-graphic' || slot === 'product-cards') return <LudusPlaceholder />;
    if (slot === 'engine-map') return <EngineLayers />;
    if (slot === 'evidence-status') return <EvidenceStructure />;
    if (slot === 'edition-zero-hero') return <BrandAsset kind="edition0" />;
    if (slot === 'sample-spread') return <ReaderLoop />;
    if (slot === 'masthead' && contract.id === 'about') return <BrandAsset kind="foundry" />;
    return slot ? <VisualSlot id={slot} requirementClass="REQUIRED BUT SUBSTITUTABLE" surfaceClass="surface-panel" /> : null;
  };

  return (
    <>
      <Head>
        <title>{contract.path === '/' ? contract.title : `${contract.title} | Paradox Foundry`}</title>
        <meta name="description" content={contract.description} />
      </Head>

      <article
        className="pf-release-page"
        data-surface-class="surface-base"
        data-direction-profile={profile.id}
        data-section-density={profile.sectionDensity}
        data-layout={profile.layout}
      >
        <header className="pf-hero" data-surface-class={pageCopy.surface}>
          {contract.id !== 'privacy' ? <Tessellation id={`hero-${contract.id}`} /> : null}
          <div className="pf-hero-inner">
            <div className="pf-hero-copy">
              <p className="pf-eyebrow">{pageCopy.label}</p>
              <h1>{contract.title}</h1>
              <p className="pf-lede">{pageCopy.intro}</p>
              <div className="pf-actions" aria-label="Page actions">
              {contract.actions.map((action) => (
                <Link
                  key={`${action.label}-${action.href}`}
                  href={action.href}
                  className={action.priority === 'primary' ? 'pf-button pf-button--primary' : 'pf-button'}
                >
                  {action.label}
                </Link>
              ))}
              </div>
            </div>
            {pageCopy.heroAsset ? <BrandAsset kind={pageCopy.heroAsset} /> : null}
          </div>
        </header>

        {contract.id === 'home' ? <section className="pf-feature-graphic" aria-label="Core relationship"><RelationshipMap /></section> : null}

        <div className="pf-section-list">
          {contract.sections.map((section, index) => (
            <section
              key={section.id}
              id={section.id}
              className="pf-content-section"
              data-surface-class={section.surfaceClass ?? 'surface-reading'}
              aria-labelledby={`${contract.id}-${section.id}-title`}
            >
              <div className="pf-section-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="pf-section-copy">
                <p className="pf-eyebrow">{section.eyebrow}</p>
                <h2 id={`${contract.id}-${section.id}-title`}>{section.title}</h2>
                <p>{section.summary}</p>
                <EvidenceStatus status={section.status} note={section.evidenceNote} />
              </div>
              {section.visualSlot && !(contract.id === 'home' && section.visualSlot === 'relationship-map') ? renderVisual(section.visualSlot) : null}
            </section>
          ))}
          {contract.id === 'principia' ? <section className="pf-feature-graphic"><ReaderLoop /></section> : null}
        </div>
      </article>
    </>
  );
}
