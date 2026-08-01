/* eslint-disable @next/next/no-img-element */

import Head from 'next/head';
import { ReactElement } from 'react';
import FoundryComparison from '../components/foundry/FoundryComparison';
import FoundryMechanism from '../components/foundry/FoundryMechanism';
import FoundryTabs from '../components/foundry/FoundryTabs';
import styles from '../styles/FoundryHome.module.css';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const assetPath = (path: string) => `${basePath}${path}`;
const isDevelopment = process.env.NODE_ENV === 'development';

export default function Home() {
  return (
    <>
      <Head>
        <title>Paradox Foundry — Parable &amp; Proof</title>
        <meta name="description" content="The doorway to Paradox Foundry: fiction on one side, what a stranger can check on the other." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={assetPath('/favicon.ico')} />
      </Head>

      <a className={styles.skipLink} href="#main-content">Skip to the main content</a>

      <div className={styles.page}>
        <div className={styles.stage}>
          <img
            className={styles.canonicalBackground}
            src={assetPath('/foundry/foundry-background-canonical.jpg')}
            alt=""
            aria-hidden="true"
          />

          <main id="main-content" className={styles.main}>
          <header className={styles.hero}>
            <img className={`${styles.registerArtwork} ${styles.titleBackground}`} src={assetPath('/foundry/title-background-register.png')} alt="" aria-hidden="true" />
            <img className={`${styles.registerArtwork} ${styles.flaskRegister}`} src={assetPath('/foundry/flask-register.png')} alt="" aria-hidden="true" />
            <img className={styles.mobileFlask} src={assetPath('/foundry/foundry-flask.png')} alt="" aria-hidden="true" />
            <h1>Paradox<br />Foundry</h1>

            <img className={`${styles.registerArtwork} ${styles.largeDividerRegister}`} src={assetPath('/foundry/divider-large-register.png')} alt="" aria-hidden="true" />
            <img className={styles.mobileDivider} src={assetPath('/foundry/divider-large.png')} alt="" aria-hidden="true" />

            <blockquote className={styles.poem}>
              <p>A complement within thee, happier far,</p>
              <p>shall bloom amidst the wreckage of the rocks,</p>
              <p>its own place, and in itself, can make a paradise of heav’n,</p>
              <p>and thereby a heav’n born of paradox.</p>
            </blockquote>

            <img className={`${styles.registerArtwork} ${styles.smallDividerRegister}`} src={assetPath('/foundry/divider-small-register.png')} alt="" aria-hidden="true" />
            <img className={`${styles.mobileDivider} ${styles.mobileDividerSmall}`} src={assetPath('/foundry/divider-small.png')} alt="" aria-hidden="true" />

            <a className={styles.contactCta} href="mailto:uk@paradoxfoundry.com">Contact the Foundry</a>
          </header>

          <section className={styles.body} aria-label="Parable and Proof">
            <FoundryTabs
              eyebrow="The story, named as story"
              heading="Parable"
              side="parable"
              tabs={[
                {
                  label: 'Fiction',
                  content: (
                    <div className={styles.questionList}>
                      <p>What was the Transcendental Object at the End of Time, and why did its shattering set good and evil forever in opposition?</p>
                      <p>What was the music box found on the beach in the pirate haven of Marie St Claire, and why did its music open the portal to another dimension?</p>
                    </div>
                  ),
                },
                {
                  label: 'Function',
                  content: (
                    <div className={styles.panelCopy}>
                      <p>The Paradox Engine is the machine that runs the story: the digital, narrative and playable system being built behind Principia Paradoxica.</p>
                      <p>It is in development. The work will make its claims when they can be checked.</p>
                    </div>
                  ),
                },
              ]}
            />

            <FoundryMechanism assetPath={assetPath} />

            <FoundryTabs
              eyebrow="What a stranger can check"
              heading="Proof"
              side="proof"
              tabs={[
                {
                  label: 'Home / About',
                  content: (
                    <div className={styles.panelCopy}>
                      <p>Paradox Foundry is developing Principia Paradoxica: a print-led episodic publication combining narrative, puzzle, artefact and strategic play.</p>
                      <p>Its story-world includes forbidden or lost codices also titled <em>Principia Paradoxica</em>. On this side of the seam, the work is named plainly and its present state remains visible.</p>
                    </div>
                  ),
                },
                {
                  label: 'The Record',
                  content: (
                    <div className={styles.panelCopy} id="record">
                      <p><strong>31 July 2026.</strong> This is the first functional public doorway.</p>
                      <p>The four surfaces, responsive split and supplied artwork are live. Deeper product pages and an automated status record are not yet public.</p>
                    </div>
                  ),
                },
              ]}
            />
          </section>
          </main>

          <footer className={styles.footer}>
            <a href="#proof">Status</a>
            <span aria-label="Privacy page not yet published">Privacy</span>
            <span aria-label="Forbidden threshold not yet open">Forbidden</span>
          </footer>

          {isDevelopment && (
            <FoundryComparison referenceSrc={assetPath('/foundry/dev-reference-overlay.jpg')} />
          )}
        </div>
      </div>
    </>
  );
}

Home.getLayout = function getLayout(page: ReactElement) {
  return page;
};
