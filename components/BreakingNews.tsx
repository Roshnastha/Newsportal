'use client';

import styles from './BreakingNews.module.css';
import { useNews } from '@/context';

export default function BreakingNews() {
  const { dbArticles } = useNews();

  // Breaking news first, then the rest — no duplicates
  const breaking = dbArticles.filter(a => a.category === 'Breaking News');
  const rest = dbArticles.filter(a => a.category !== 'Breaking News');
  const allHeadlines = [
    ...breaking.map(a => ({ title: a.title, id: a.id })),
    ...rest.map(a => ({ title: a.title, id: a.id })),
  ];

  if (allHeadlines.length === 0) return null;

  const tickerContent = allHeadlines.map(a => a.title).join('   •   ');

  return (
    <div className={styles.breakingNews}>
      <span className={styles.breakingLabel}>🔴 Breaking News</span>
      <div className={styles.tickerWrapper}>
        <div className={styles.ticker}>
          <span className={styles.tickerContent}>
            {tickerContent}&nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp;{tickerContent}
          </span>
        </div>
      </div>
    </div>
  );
}