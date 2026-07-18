import Head from 'next/head';
import Link from 'next/link';
import {
  ACTIVE_DIRECTION_PROFILE,
  DIRECTION_PROFILES,
  type RouteContract,
} from '../../contracts/release1';
import EvidenceStatus from './EvidenceStatus';
import VisualSlot from './VisualSlot';

interface ReleasePageProps {
  contract: RouteContract;
}

export default function ReleasePage({ contract }: ReleasePageProps) {
  const profile = DIRECTION_PROFILES[ACTIVE_DIRECTION_PROFILE];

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
        <header className="pf-hero">
          <div className="pf-reading-width" data-surface-class="surface-hero">
            <p className="pf-eyebrow">Release 1 semantic shell</p>
            <h1>{contract.title}</h1>
            <p className="pf-lede">{contract.purpose}</p>
            <dl className="pf-route-facts">
              <div>
                <dt>Audience</dt>
                <dd>{contract.audience}</dd>
              </div>
              <div>
                <dt>First screen</dt>
                <dd>{contract.firstScreen}</dd>
              </div>
            </dl>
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
        </header>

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
              {section.visualSlot ? (
                <VisualSlot
                  id={section.visualSlot}
                  requirementClass={section.requirementClass}
                  surfaceClass={section.surfaceClass ?? 'surface-panel'}
                />
              ) : null}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
