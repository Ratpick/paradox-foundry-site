import { KeyboardEvent, ReactNode, useId, useRef, useState } from 'react';
import styles from '../../styles/FoundryHome.module.css';

interface TabDefinition {
  label: string;
  content: ReactNode;
}

interface FoundryTabsProps {
  eyebrow: string;
  heading: string;
  side: 'parable' | 'proof';
  tabs: TabDefinition[];
}

export default function FoundryTabs({ eyebrow, heading, side, tabs }: FoundryTabsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const instanceId = useId().replace(/:/g, '');

  const selectTab = (index: number) => {
    setActiveTab(index);
    tabRefs.current[index]?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(nextIndex);
    }
  };

  return (
    <section id={side} className={`${styles.tabSurface} ${styles[side]}`} aria-labelledby={`${instanceId}-heading`}>
      <header className={styles.surfaceHeader}>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h2 id={`${instanceId}-heading`}>{heading}</h2>
      </header>

      <div className={styles.tabList} role="tablist" aria-label={`${heading} sections`}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            ref={(element) => { tabRefs.current[index] = element; }}
            id={`${instanceId}-tab-${index}`}
            className={styles.tabButton}
            type="button"
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`${instanceId}-panel-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          id={`${instanceId}-panel-${index}`}
          className={styles.tabPanel}
          role="tabpanel"
          aria-labelledby={`${instanceId}-tab-${index}`}
          hidden={activeTab !== index}
          tabIndex={0}
        >
          {tab.content}
        </div>
      ))}
    </section>
  );
}
