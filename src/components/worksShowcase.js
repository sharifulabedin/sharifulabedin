/* ==========================================================================
   CATEGORIZED WORKS SHOWCASE — MULTI-TAG FILTERING, URL DEEP-LINKS & ACTIONS
   ========================================================================== */

import {
  WORK_CATEGORIES,
  WORK_CATEGORY_MAP,
  FLAGSHIP_WORKS,
} from '../data/projects.js';
import { prefersReducedMotion } from './microInteractions.js';

function getCategoryCount(catId) {
  if (catId === 'all') return FLAGSHIP_WORKS.length;
  return FLAGSHIP_WORKS.filter((w) => w.categories.includes(catId)).length;
}

function readInitialCategoryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = params.get('work') || params.get('cat');
  if (fromQuery && WORK_CATEGORY_MAP[fromQuery]) {
    return { catId: fromQuery, shouldScroll: true };
  }

  // Also support hash syntax like #works?cat=virtual-production
  const hash = window.location.hash || '';
  if (hash.includes('?')) {
    const [, hashQuery] = hash.split('?');
    const hashParams = new URLSearchParams(hashQuery);
    const fromHash = hashParams.get('work') || hashParams.get('cat');
    if (fromHash && WORK_CATEGORY_MAP[fromHash]) {
      return { catId: fromHash, shouldScroll: true };
    }
  }

  return { catId: 'all', shouldScroll: false };
}

function buildShareableUrl(catId) {
  const url = new URL(window.location.href);
  url.searchParams.delete('cat');
  if (catId === 'all') {
    url.searchParams.delete('work');
  } else {
    url.searchParams.set('work', catId);
  }
  url.hash = 'works';
  return url.toString();
}

export function initWorksShowcase({ sketchfabLabRef, showToast }) {
  const filterBarEl = document.getElementById('works-filter-bar');
  const summaryEl = document.getElementById('works-filter-summary');
  const copyLinkBtn = document.getElementById('works-copy-filter-btn');
  const gridEl = document.getElementById('flagship-works-grid');

  if (!gridEl) return null;

  const initial = readInitialCategoryFromUrl();
  let currentCategory = initial.catId;

  function renderFilterBar() {
    if (!filterBarEl) return;
    filterBarEl.innerHTML = WORK_CATEGORIES.map((cat) => {
      const count = getCategoryCount(cat.id);
      const isActive = cat.id === currentCategory;
      return `
        <button
          type="button"
          class="filter-tab works-filter-tab ${isActive ? 'is-active' : ''}"
          role="tab"
          aria-selected="${isActive ? 'true' : 'false'}"
          aria-controls="flagship-works-grid"
          data-work-filter="${cat.id}"
          id="work-filter-${cat.id}"
        >
          <span>${cat.shortLabel}</span>
          <span class="works-filter-tab__count">[${count}]</span>
        </button>
      `;
    }).join('');
  }

  function updateSummaryBar(visibleCount) {
    const meta = WORK_CATEGORY_MAP[currentCategory] || WORK_CATEGORIES[0];
    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="works-summary__badge">${meta.shortLabel} • ${visibleCount} ${visibleCount === 1 ? 'WORK' : 'WORKS'}</span>
        <span class="works-summary__desc">${meta.description}</span>
      `;
    }
    if (copyLinkBtn) {
      copyLinkBtn.textContent =
        currentCategory === 'all' ? 'COPY WORKS LINK' : `COPY ${meta.shortLabel} LINK`;
    }
  }

  function renderGrid(animateFilter = false) {
    const list =
      currentCategory === 'all'
        ? FLAGSHIP_WORKS
        : FLAGSHIP_WORKS.filter((w) => w.categories.includes(currentCategory));

    updateSummaryBar(list.length);

    gridEl.innerHTML = list
      .map((w, idx) => {
        const filterClass = animateFilter ? 'mi-filter-in' : '';
        const delayStyle = animateFilter
          ? `style="--stagger-delay:${Math.min(idx * 38, 220)}ms;"`
          : '';

        const catChips = w.categories
          .map((catId) => {
            const cat = WORK_CATEGORY_MAP[catId];
            if (!cat) return '';
            const isSelected = catId === currentCategory;
            return `
              <button
                type="button"
                class="work-cat-chip ${cat.tagVariant} ${isSelected ? 'is-active' : ''}"
                data-work-chip="${cat.id}"
                title="Filter portfolio by ${cat.label}"
              >${cat.label}</button>
            `;
          })
          .join('');

        let secondaryBtn = '';
        if (w.youtubeEmbedId) {
          secondaryBtn = `<button type="button" class="nb-btn nb-btn--sm nb-btn--yellow" data-play-showreel="${w.youtubeEmbedId}" id="play-showreel-btn-${w.id}">PLAY INLINE ▶</button>`;
        } else if (w.sketchfabUid) {
          secondaryBtn = `<button type="button" class="nb-btn nb-btn--sm nb-btn--mint" data-inspect-sketchfab="${w.sketchfabUid}" id="inspect-skf-btn-${w.id}">${w.sketchfabLabel || 'INSPECT 3D ↑'}</button>`;
        }

        return `
          <article class="work-card nb-slab--interactive ${filterClass}" id="work-${w.id}" ${delayStyle}>
            <div class="work-card__plate">
              <img src="${w.image}" alt="${w.imageAlt}" loading="lazy" decoding="async" />
              <div class="work-card__stamps">
                <span class="spec-tag" style="background:#0D0D0D;color:#F4F0EA;border-color:#F4F0EA;">${w.code}</span>
                <span class="spec-tag ${w.badgeVariant}">${w.badge}</span>
              </div>
            </div>
            <div class="work-card__content">
              <div>
                <div class="work-card__cats" aria-label="Project Categories">${catChips}</div>
                <div class="work-card__org">${w.org}</div>
                <h3 class="work-card__title">${w.title}</h3>
                <div class="work-card__subtitle">${w.subtitle}</div>
                <p class="work-card__desc">${w.description}</p>
                <div class="work-card__stack">
                  ${w.stack.map((s) => `<span class="spec-tag">${s}</span>`).join('')}
                </div>
              </div>
              <div class="work-card__foot">
                <a
                  href="${w.primaryUrl}"
                  target="_blank"
                  rel="noopener"
                  class="nb-btn nb-btn--sm nb-btn--primary"
                  id="work-link-${w.id}"
                >${w.primaryLabel}</a>
                ${secondaryBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
    gridEl.scrollLeft = 0;
    gridEl.dispatchEvent(new CustomEvent('works:updated', { detail: { count: list.length } }));
  }

  function setCategory(catId, { animate = true, syncUrl = true, scroll = false, announce = false } = {}) {
    const cleanId = WORK_CATEGORY_MAP[catId] ? catId : 'all';
    const changed = cleanId !== currentCategory;
    currentCategory = cleanId;

    if (filterBarEl) {
      filterBarEl.querySelectorAll('[data-work-filter]').forEach((btn) => {
        const active = btn.dataset.workFilter === cleanId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.setAttribute('tabindex', active ? '0' : '-1');
      });
    }

    if (changed || !gridEl.children.length) {
      renderGrid(animate);
    }

    if (syncUrl) {
      const nextUrl = buildShareableUrl(cleanId);
      window.history.replaceState(null, '', nextUrl);
    }

    if (scroll) {
      document
        .getElementById('works')
        ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }

    if (announce && showToast) {
      const meta = WORK_CATEGORY_MAP[cleanId];
      showToast(`WORKS FILTER // ${meta.shortLabel} [${getCategoryCount(cleanId)}]`);
    }
  }

  function focusWork(workId) {
    const targetWork = FLAGSHIP_WORKS.find((w) => w.id === workId);
    if (!targetWork) return;

    // Ensure card is visible if current filter excludes it
    if (currentCategory !== 'all' && !targetWork.categories.includes(currentCategory)) {
      setCategory('all', { animate: true, syncUrl: true, scroll: false });
    }

    requestAnimationFrame(() => {
      const card = document.getElementById(`work-${workId}`);
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
      if (card && gridEl.scrollWidth > gridEl.clientWidth + 4) {
        gridEl.scrollTo({
          left: Math.max(0, card.offsetLeft - gridEl.offsetLeft),
          behavior,
        });
      }
      card?.scrollIntoView({ behavior, block: 'center' });
    });
  }

  // Event delegation: filter bar tabs
  filterBarEl?.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-work-filter]');
    if (!tab) return;
    const nextCat = tab.dataset.workFilter;
    if (nextCat === currentCategory) return;
    setCategory(nextCat, { animate: true, syncUrl: true, scroll: false });
  });

  // Event delegation: card actions (category chip, YouTube showreel, Sketchfab 3D jump)
  gridEl.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-work-chip]');
    if (chip) {
      const nextCat = chip.dataset.workChip;
      if (nextCat !== currentCategory) {
        setCategory(nextCat, { animate: true, syncUrl: true, scroll: true, announce: true });
      }
      return;
    }

    const reelBtn = e.target.closest('[data-play-showreel]');
    if (reelBtn) {
      sketchfabLabRef.current?.openYoutubeShowreel(reelBtn.dataset.playShowreel);
      return;
    }

    const skfBtn = e.target.closest('[data-inspect-sketchfab]');
    if (skfBtn) {
      sketchfabLabRef.current?.selectSketchfabByUid(skfBtn.dataset.inspectSketchfab);
    }
  });

  // Copy direct filtered URL button
  copyLinkBtn?.addEventListener('click', async () => {
    const url = buildShareableUrl(currentCategory);
    try {
      await navigator.clipboard.writeText(url);
      copyLinkBtn.classList.add('is-success');
      const prevText = copyLinkBtn.textContent;
      copyLinkBtn.textContent = 'LINK COPIED ✓';
      setTimeout(() => {
        copyLinkBtn.classList.remove('is-success');
        copyLinkBtn.textContent = prevText;
      }, 1600);
      showToast?.(`COPIED // ${WORK_CATEGORY_MAP[currentCategory].shortLabel} LINK`);
    } catch {
      showToast?.('COPY FAILED — USE ADDRESS BAR URL');
    }
  });

  // Initial render
  renderFilterBar();
  renderGrid(false);

  if (initial.shouldScroll) {
    requestAnimationFrame(() => {
      document
        .getElementById('works')
        ?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  return {
    setCategory,
    focusWork,
    getCategory: () => currentCategory,
  };
}
