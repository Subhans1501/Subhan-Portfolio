import { useEffect, useState } from 'react';
import { HF_MODELS } from '../data/portfolioData';

/**
 * Non-blocking live enrichment hook:
 * - Fetches live Hugging Face Hub download counts for subhan1501 (CORS-friendly, no rate limit).
 * - Optionally fetches live GitHub public repo count (falls back silently to 62+ if rate-limited).
 * Never blocks initial render or shows ugly error banners.
 */
export default function usePortfolioLiveStats() {
  const [hfDownloads, setHfDownloads] = useState(() => {
    const initial = {};
    HF_MODELS.forEach((m) => {
      initial[m.id] = m.defaultDownloads || 0;
    });
    return initial;
  });
  const [hfCount, setHfCount] = useState(HF_MODELS.length);
  const [githubRepoCount, setGithubRepoCount] = useState(62);
  const [isLiveSynced, setIsLiveSynced] = useState(false);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const hfRes = await fetch('https://huggingface.co/api/models?author=subhan1501');
        if (hfRes.ok && active) {
          const models = await hfRes.json();
          if (Array.isArray(models) && models.length > 0) {
            const nextMap = {};
            models.forEach((m) => {
              if (m.id) nextMap[m.id] = typeof m.downloads === 'number' ? m.downloads : 0;
            });
            setHfDownloads((prev) => ({ ...prev, ...nextMap }));
            setHfCount(models.length);
            setIsLiveSynced(true);
          }
        }
      } catch {
        // Silent graceful fallback to static verified data
      }

      try {
        const ghRes = await fetch('https://api.github.com/users/Subhans1501');
        if (ghRes.ok && active) {
          const user = await ghRes.json();
          if (typeof user.public_repos === 'number' && user.public_repos > 0) {
            setGithubRepoCount(user.public_repos);
            setIsLiveSynced(true);
          }
        }
      } catch {
        // Silent graceful fallback to verified 62+ repos
      }
    }

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const totalHfDownloads = Object.values(hfDownloads).reduce((acc, n) => acc + (n || 0), 0);

  return {
    hfDownloads,
    hfCount,
    totalHfDownloads,
    githubRepoCount,
    isLiveSynced,
  };
}
