/* eslint-disable @next/next/no-img-element */

import styles from '../../styles/FoundryHome.module.css';

interface FoundryMechanismProps {
  assetPath: (path: string) => string;
}

export default function FoundryMechanism({ assetPath }: FoundryMechanismProps) {
  return (
    <figure className={styles.mechanism} aria-label="The Foundry mechanism holding the Principia Paradoxica book">
      <img
        className={styles.outerGear}
        src={assetPath('/foundry/gear-outer.png')}
        alt=""
        aria-hidden="true"
      />
      <img
        className={styles.innerGear}
        src={assetPath('/foundry/gear-inner.png')}
        alt=""
        aria-hidden="true"
      />
      <img
        className={styles.book}
        src={assetPath('/foundry/principia-book.png')}
        alt="An open impossible book in gold and crimson"
      />
      <figcaption className={styles.srOnly}>Principia Paradoxica held inside the Paradox Foundry mechanism.</figcaption>
    </figure>
  );
}
