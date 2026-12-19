BTFW.define("feature:playlistPerformance", [], function() {
  const $ = s => document.querySelector(s);
  
  let isOptimized = false;
  let originalDisplay = new Map();
  let currentVisibleCount = Infinity;
  let scrollHandler = null;
  let revealObserver = null;
  let revealSentinel = null;

  const INITIAL_BATCH = 120;
  const BATCH_SIZE = 80;

  function buildPerfIcon() {
    const span = document.createElement('span');
    span.dataset.btfwIconSlot = 'perf-rocket';
    span.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.className = 'fa fa-rocket';
    span.appendChild(icon);
    return span;
  }

  function setPerfButtonLabel(btn, suffix) {
    btn.replaceChildren(buildPerfIcon(), document.createTextNode(' ' + suffix));
  }

  function getQueue() {
    return $('#queue');
  }

  function getPlaylistItems() {
    const queue = getQueue();
    if (!queue) return [];

    return Array.from(queue.children).filter(item => item.id !== 'btfw-playlist-performance-indicator');
  }

  function ensurePollButtonForItem(item) {
    if (!item) return;

    const group = item.querySelector('.btn-group');
    if (!group || group.querySelector('.btfw-qbtn-pollcopy')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-xs btn-default qbtn-pollcopy btfw-qbtn-pollcopy';
    btn.title = 'Add this title to the poll';
    btn.textContent = 'Poll';

    const queueNext = group.querySelector('.qbtn-next');
    if (queueNext && queueNext.nextSibling) {
      group.insertBefore(btn, queueNext.nextSibling);
    } else {
      group.appendChild(btn);
    }
  }

  function ensurePollButtonsForVisibleItems(children) {
    const items = Array.isArray(children) ? children : getPlaylistItems();
    if (!items.length) return;

    const limit = Number.isFinite(currentVisibleCount)
      ? Math.min(items.length, currentVisibleCount)
      : items.length;

    for (let index = 0; index < limit; index += 1) {
      const item = items[index];
      if (!item || item.style.display === 'none' || item.hidden) continue;

      ensurePollButtonForItem(item);
    }
  }

  function applyVisibility(children) {
    children.forEach((item, index) => {
      if (!originalDisplay.has(item)) {
        originalDisplay.set(item, item.style.display || '');
      }

      if (index < currentVisibleCount) {
        const display = originalDisplay.get(item);
        item.style.display = display === undefined ? '' : display;
      } else {
        item.style.display = 'none';
      }
    });

    ensurePollButtonsForVisibleItems(children);
  }

  function detachRevealWatcher(queue) {
    if (queue && scrollHandler) {
      queue.removeEventListener('scroll', scrollHandler);
    }
    scrollHandler = null;

    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }
    if (revealSentinel && revealSentinel.parentNode) {
      revealSentinel.remove();
    }
    revealSentinel = null;
  }

  function ensureRevealSentinel(queue) {
    if (!queue) return null;
    if (revealSentinel && revealSentinel.isConnected) {
      return revealSentinel;
    }
    const sentinel = document.createElement('div');
    sentinel.id = 'btfw-playlist-reveal-sentinel';
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'height:1px;width:100%;pointer-events:none;';
    const indicator = $('#btfw-playlist-performance-indicator');
    if (indicator && indicator.parentNode === queue) {
      queue.insertBefore(sentinel, indicator);
    } else {
      queue.appendChild(sentinel);
    }
    revealSentinel = sentinel;
    return sentinel;
  }

  function attachRevealWatcher(queue) {
    detachRevealWatcher(queue);
    if (!queue || typeof IntersectionObserver !== 'function') {
      // Fallback for very old browsers: near-bottom scroll reveal
      scrollHandler = () => {
        if (!isOptimized) return;
        if (queue.scrollTop + queue.clientHeight >= queue.scrollHeight - 300) {
          revealNextBatch();
        }
      };
      queue.addEventListener('scroll', scrollHandler, { passive: true });
      return;
    }

    const sentinel = ensureRevealSentinel(queue);
    if (!sentinel) return;

    revealObserver = new IntersectionObserver(
      (entries) => {
        if (!isOptimized) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealNextBatch();
            break;
          }
        }
      },
      {
        root: queue,
        rootMargin: '0px 0px 300px 0px',
        threshold: 0
      }
    );
    revealObserver.observe(sentinel);
  }

  function updatePerformanceIndicator(totalCount) {
    const indicator = $('#btfw-playlist-performance-indicator');
    if (!indicator) return;

    indicator.dataset.totalCount = totalCount;

    const status = indicator.querySelector('.btfw-perf-status');
    if (!status) return;

    const hiddenCount = Math.max(totalCount - Math.min(currentVisibleCount, totalCount), 0);
    const shownCount = totalCount - hiddenCount;

    if (hiddenCount > 0) {
      status.textContent = `Showing ${shownCount} of ${totalCount} items (${hiddenCount} hidden for performance)`;
    } else {
      status.textContent = `Showing all ${totalCount} items`;
    }

    const showMoreBtn = indicator.querySelector('#btfw-show-more-items');
    if (showMoreBtn) {
      showMoreBtn.disabled = hiddenCount === 0;
      showMoreBtn.style.opacity = hiddenCount === 0 ? '0.5' : '1';
    }

    const showAllBtn = indicator.querySelector('#btfw-show-all-items');
    if (showAllBtn) {
      showAllBtn.disabled = hiddenCount === 0;
      showAllBtn.style.opacity = hiddenCount === 0 ? '0.5' : '1';
    }
  }

  function optimizePlaylist() {
    const queue = getQueue();
    if (!queue) return;

    const children = getPlaylistItems();
    if (!children.length) return;

    const hadOptimization = isOptimized;

    if (!hadOptimization || !Number.isFinite(currentVisibleCount)) {
      currentVisibleCount = INITIAL_BATCH;
    }

    currentVisibleCount = Math.min(children.length, Math.max(currentVisibleCount, INITIAL_BATCH));

    applyVisibility(children);

    isOptimized = true;

    // Add indicator
    addPerformanceIndicator(children.length);
    updatePerformanceIndicator(children.length);

    // Progressive reveal via IntersectionObserver sentinel (#197)
    attachRevealWatcher(queue);
  }

  function restorePlaylist() {
    const queue = getQueue();
    const children = getPlaylistItems();

    children.forEach(item => {
      const display = originalDisplay.get(item);
      item.style.display = display === undefined ? '' : display;
    });
    originalDisplay.clear();
    currentVisibleCount = Infinity;
    ensurePollButtonsForVisibleItems(children);
    isOptimized = false;

    if (queue) {
      detachRevealWatcher(queue);
    }

    removePerformanceIndicator();
  }

  function addPerformanceIndicator(totalCount) {
    removePerformanceIndicator(); // Remove existing if any

    const queue = getQueue();
    if (!queue) return;

    const indicator = document.createElement('div');
    indicator.id = 'btfw-playlist-performance-indicator';
    indicator.className = 'playlist-performance-indicator';
    indicator.style.cssText = `
      padding: 10px;
      margin: 10px 0;
      background: rgba(0, 150, 0, 0.1);
      border: 1px solid rgba(0, 150, 0, 0.3);
      border-radius: 4px;
      text-align: center;
      color: #0f0;
      font-size: 12px;
    `;
    const indicatorIcon = document.createElement('i');
    indicatorIcon.className = 'fa fa-rocket';
    const indicatorStatus = document.createElement('small');
    indicatorStatus.className = 'btfw-perf-status';
    const indicatorControls = document.createElement('div');
    indicatorControls.className = 'btfw-perf-controls';
    indicatorControls.style.cssText = 'margin-top: 5px; display: flex; gap: 6px; justify-content: center; flex-wrap: wrap;';
    const showMoreBtn = document.createElement('button');
    showMoreBtn.id = 'btfw-show-more-items';
    showMoreBtn.className = 'btn btn-xs btn-default';
    showMoreBtn.textContent = 'Show More';
    const showAllBtn = document.createElement('button');
    showAllBtn.id = 'btfw-show-all-items';
    showAllBtn.className = 'btn btn-xs btn-default';
    showAllBtn.textContent = 'Show All (May Lag)';
    indicatorControls.append(showMoreBtn, showAllBtn);
    indicator.append(
      indicatorIcon,
      document.createTextNode(' Performance Mode Active'),
      document.createElement('br'),
      indicatorStatus,
      document.createElement('br'),
      indicatorControls
    );

    queue.appendChild(indicator);

    showMoreBtn.addEventListener('click', () => {
      revealNextBatch();
    });

    showAllBtn.addEventListener('click', () => {
      restorePlaylist();
    });

    updatePerformanceIndicator(totalCount);
  }

  function removePerformanceIndicator() {
    const indicator = $('#btfw-playlist-performance-indicator');
    if (indicator) indicator.remove();
  }

  function revealNextBatch() {
    const queue = getQueue();
    const children = getPlaylistItems();
    if (!queue || !children.length) return;

    const previousVisible = currentVisibleCount;
    currentVisibleCount = Math.min(children.length, currentVisibleCount + BATCH_SIZE);

    if (currentVisibleCount === previousVisible) return;

    applyVisibility(children);
    updatePerformanceIndicator(children.length);

    // Keep sentinel just before the indicator so IO can fire for the next batch
    if (revealObserver && isOptimized && currentVisibleCount < children.length) {
      ensureRevealSentinel(queue);
    }
  }

  // Auto-optimize when scrolling to current item
  function scrollToCurrentOptimized() {
    const queue = getQueue();
    if (!queue) return;

    const active = queue.querySelector('.queue_active');
    if (!active) return;

    const children = getPlaylistItems();
    const activeIndex = children.indexOf(active);

    if (activeIndex > -1) {
      // Show items around active item
      const BUFFER = 25; // Show 25 items before and after

      if (isOptimized) {
        const targetVisible = Math.min(children.length, Math.max(currentVisibleCount, activeIndex + BUFFER + 1));
        currentVisibleCount = Math.max(targetVisible, BUFFER * 2);
        currentVisibleCount = Math.min(children.length, currentVisibleCount);
        applyVisibility(children);
        updatePerformanceIndicator(children.length);
      }

      // Scroll to active
      active.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  
  // Add toggle button to playlist toolbar
  function addToggleButton() {
    const toolbar = $('.btfw-pl-toolbar');
    if (!toolbar || toolbar.querySelector('#btfw-perf-toggle')) return;
    
    const btn = document.createElement('button');
    btn.id = 'btfw-perf-toggle';
    btn.className = 'btn btn-xs btn-default';
    setPerfButtonLabel(btn, 'Performance');
    btn.title = 'Toggle performance mode for smooth scrolling';
    btn.style.marginLeft = '5px';

    btn.addEventListener('click', () => {
      if (isOptimized) {
        restorePlaylist();
        btn.classList.remove('btn-success');
        setPerfButtonLabel(btn, 'Performance');
      } else {
        optimizePlaylist();
        btn.classList.add('btn-success');
        setPerfButtonLabel(btn, 'Performance ON');
      }
    });

    toolbar.appendChild(btn);
  }
  
  // Adds the ⚡ toggle to the merged playlist toolbar (#269: the stack no
  // longer renders a header for the playlist, so the bar is the home for it).
  function addToolbarToggle() {
    const bar = document.getElementById('btfw-plbar');
    if (!bar || bar.querySelector('#btfw-stack-perf-toggle')) return;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'btfw-stack-perf-toggle';
    btn.className = 'btfw-stack-perf-btn btfw-plbar__action-btn';
    btn.textContent = '\u26a1';
    btn.title = 'Performance mode - hide excess items';
    btn.setAttribute('aria-pressed', isOptimized ? 'true' : 'false');

    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      if (isOptimized) {
        restorePlaylist();
        btn.setAttribute('aria-pressed', 'false');
        btn.textContent = '\u26a1';
        btn.title = 'Performance mode - hide excess items';
      } else {
        optimizePlaylist();
        btn.setAttribute('aria-pressed', 'true');
        btn.textContent = '\u26a1 ON';
        btn.title = 'Performance mode on - show full playlist';
      }
    });

    (bar.querySelector('.btfw-plbar__actions') || bar).appendChild(btn);
  }

  // Hook into scroll to current functionality
  function enhanceScrollButton() {
    const scrollBtn = $('#btfw-pl-scroll');
    if (scrollBtn && !scrollBtn._perfEnhanced) {
      scrollBtn._perfEnhanced = true;
      
      scrollBtn.addEventListener('click', (e) => {
        if (isOptimized) {
          e.preventDefault();
          e.stopPropagation();
          scrollToCurrentOptimized();
        }
      });
    }
  }
  
  // Auto-enable for large playlists
  function checkAutoEnable() {
    const queue = getQueue();
    if (!queue) return;

    const itemCount = getPlaylistItems().length;

    // Auto-enable if more than 100 items
    if (itemCount > 100 && !isOptimized) {
      optimizePlaylist();

      // Update button state if it exists
      const btn = $('#btfw-perf-toggle');
      if (btn) {
        btn.classList.add('btn-success');
        setPerfButtonLabel(btn, 'Performance ON');
      }
    }
  }
  
  // Monitor for playlist changes
  function watchPlaylist() {
    const queue = getQueue();
    if (!queue || queue._perfWatched) return;

    queue._perfWatched = true;

    const observer = new MutationObserver((mutations) => {
      const hasRelevantChange = mutations.some(mutation => {
        const added = Array.from(mutation.addedNodes || []);
        const removed = Array.from(mutation.removedNodes || []);

        const touchesQueueEntry = node => {
          if (!(node instanceof HTMLElement)) return false;
          if (node.id === 'btfw-playlist-performance-indicator') return false;
          return node.classList.contains('queue_entry') || !!node.querySelector?.('.queue_entry');
        };

        return added.some(touchesQueueEntry) || removed.some(touchesQueueEntry);
      });

      if (!hasRelevantChange) {
        return;
      }

      if (isOptimized) {
        // Re-apply optimization after playlist change
        setTimeout(() => {
          optimizePlaylist();
        }, 100);
      }

      // Check if we should auto-enable
      checkAutoEnable();
    });
    
    observer.observe(queue, {
      childList: true,
      subtree: false
    });
  }
  
  // The merged toolbar is built by the stack after boot, so keep watching for
  // it instead of racing it once (#269).
  function watchToolbar() {
    if (document.documentElement.dataset.btfwPerfToolbarWired) return;
    document.documentElement.dataset.btfwPerfToolbarWired = '1';
    // The toolbar is built by the stack module after boot and lives outside
    // #btfw-stack, so watch the left column and retry on the stack event.
    const leftpad = document.getElementById('btfw-leftpad') || document.body;
    const observer = new MutationObserver(() => addToolbarToggle());
    observer.observe(leftpad, { childList: true, subtree: true });
    document.addEventListener('btfw:layout:stackVisibility', () => addToolbarToggle());
    setTimeout(addToolbarToggle, 800);
    setTimeout(addToolbarToggle, 2500);
  }

  // Initialize
  function boot() {
    addToggleButton();
    addToolbarToggle();
    watchToolbar();
    enhanceScrollButton();
    watchPlaylist();
    checkAutoEnable();
    
  }
  
  // Start
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  
  document.addEventListener('btfw:layoutReady', boot);
  
  // Public API
  window.BTFW_PlaylistPerformance = {
    optimize: optimizePlaylist,
    restore: restorePlaylist,
    toggle: () => isOptimized ? restorePlaylist() : optimizePlaylist(),
    isOptimized: () => isOptimized
  };
  
  return {
    name: 'feature:playlistPerformance'
  };
});
