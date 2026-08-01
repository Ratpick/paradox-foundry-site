/* eslint-disable @next/next/no-img-element */

import { CSSProperties, useEffect, useState } from 'react';
import styles from '../../styles/FoundryHome.module.css';

interface FoundryComparisonProps {
  referenceSrc: string;
}

export default function FoundryComparison({ referenceSrc }: FoundryComparisonProps) {
  const [enabled, setEnabled] = useState(false);
  const [opacity, setOpacity] = useState(48);

  useEffect(() => {
    setEnabled(new URLSearchParams(window.location.search).get('compare') === '1');
  }, []);

  if (!enabled) return null;

  return (
    <>
      <img
        className={styles.comparisonOverlay}
        src={referenceSrc}
        alt=""
        aria-hidden="true"
        style={{ '--comparison-opacity': opacity / 100 } as CSSProperties}
      />
      <label className={styles.comparisonControl}>
        Reference opacity
        <input
          type="range"
          min="0"
          max="100"
          value={opacity}
          onChange={(event) => setOpacity(Number(event.target.value))}
        />
        <output>{opacity}%</output>
      </label>
    </>
  );
}
