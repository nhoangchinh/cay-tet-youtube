/* Logic chính: Rạp Chiếu Xuân — Tổng hợp chương trình Tết trên YouTube */
(function () {
  'use strict';

  const STORAGE_KEY = 'cay_tet_youtube_2027_v1';
  const { CATEGORIES, OFFICIAL_PLAYLISTS, VIDEOS, extractYouTubeId, normalizeText, getThumbnail } =
    window.CayTetCatalog;

  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { watched: [], saved: [], custom: [] };
      const parsed = JSON.parse(raw);
      return {
        watched: Array.isArray(parsed.watched) ? parsed.watched : [],
        saved: Array.isArray(parsed.saved) ? parsed.saved : [],
        custom: Array.isArray(parsed.custom) ? parsed.custom : [],
      };
    } catch (e) {
      return { watched: [], saved: [], custom: [] };
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {}
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let store = loadStore();
  let activeCategory = 'all';
  let searchQuery = '';
  let unwatchedOnly = false;
  let activeVideoId = null;
  let lastOpener = null;
  let toastTimer = null;

  const els = {
    statTotalShows: document.getElementById('stat-total-shows'),
    statWatchedCount: document.getElementById('stat-watched-count'),
    statSavedCount: document.getElementById('stat-saved-count'),
    btnHeroPlayP1: document.getElementById('btn-hero-play-p1'),
    btnHeroPlayP5: document.getElementById('btn-hero-play-p5'),
    categoryTabs: document.getElementById('category-tabs'),
    searchInput: document.getElementById('search-input'),
    btnUnwatchedOnly: document.getElementById('btn-unwatched-only'),
    btnRandomShow: document.getElementById('btn-random-show'),
    catalogHeading: document.getElementById('catalog-heading'),
    catalogCount: document.getElementById('catalog-count'),
    videoGrid: document.getElementById('video-grid'),
    emptyState: document.getElementById('empty-state'),
    btnResetFilters: document.getElementById('btn-reset-filters'),
    playlistGrid: document.getElementById('playlist-grid'),
    // Player modal
    playerDialog: document.getElementById('player-dialog'),
    btnClosePlayer: document.getElementById('btn-close-player'),
    playerChannel: document.getElementById('player-channel'),
    playerTitle: document.getElementById('player-title'),
    ytIframe: document.getElementById('yt-iframe'),
    seriesStrip: document.getElementById('series-strip'),
    seriesChips: document.getElementById('series-chips'),
    playerDesc: document.getElementById('player-desc'),
    btnPlayerWatched: document.getElementById('btn-player-watched'),
    playerWatchedLabel: document.getElementById('player-watched-label'),
    btnPlayerSave: document.getElementById('btn-player-save'),
    playerSaveLabel: document.getElementById('player-save-label'),
    btnPlayerNext: document.getElementById('btn-player-next'),
    btnOpenYt: document.getElementById('btn-open-yt'),
    // Add modal
    btnOpenAdd: document.getElementById('btn-open-add'),
    addDialog: document.getElementById('add-dialog'),
    addForm: document.getElementById('add-form'),
    btnCloseAdd: document.getElementById('btn-close-add'),
    btnCancelAdd: document.getElementById('btn-cancel-add'),
    addUrl: document.getElementById('add-url'),
    addName: document.getElementById('add-name'),
    addChannel: document.getElementById('add-channel'),
    addCategory: document.getElementById('add-category'),
    addError: document.getElementById('add-error'),
    toast: document.getElementById('toast'),
  };

  function getAllVideos() {
    return [...store.custom, ...VIDEOS];
  }

  function getFilteredVideos() {
    const q = normalizeText(searchQuery.trim());
    return getAllVideos().filter((v) => {
      if (activeCategory === 'saved') {
        if (!store.saved.includes(v.id)) return false;
      } else if (activeCategory !== 'all' && v.category !== activeCategory) {
        return false;
      }
      if (unwatchedOnly && store.watched.includes(v.id)) return false;
      if (q) {
        const hay = normalizeText(`${v.title} ${v.channel} ${v.subtitle || ''} ${v.badge || ''} ${v.year || ''}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function toggleInList(listName, id) {
    const list = store[listName];
    const idx = list.indexOf(id);
    if (idx >= 0) {
      list.splice(idx, 1);
      saveStore();
      return false;
    }
    list.push(id);
    saveStore();
    return true;
  }

  function renderStats() {
    const all = getAllVideos();
    const watchedCount = all.filter((v) => store.watched.includes(v.id)).length;
    const savedCount = all.filter((v) => store.saved.includes(v.id)).length;
    els.statTotalShows.textContent = `${all.length} chương trình`;
    els.statWatchedCount.textContent = `Đã cày ${watchedCount} / ${all.length}`;
    els.statSavedCount.textContent = `${savedCount} đã lưu`;
  }

  function renderCategoryTabs() {
    const all = getAllVideos();
    els.categoryTabs.innerHTML = CATEGORIES.map((c) => {
      let count = 0;
      if (c.id === 'all') count = all.length;
      else if (c.id === 'saved') count = all.filter((v) => store.saved.includes(v.id)).length;
      else count = all.filter((v) => v.category === c.id).length;

      const isActive = c.id === activeCategory;
      return `<button type="button" role="tab" class="tab-btn ${isActive ? 'is-active' : ''}" aria-selected="${isActive}" data-cat="${c.id}">
        <span>${escapeHtml(c.label)}</span>
        <span class="tab-count">${count}</span>
      </button>`;
    }).join('');
  }

  function renderGrid() {
    const items = getFilteredVideos();
    const catObj = CATEGORIES.find((c) => c.id === activeCategory);
    els.catalogHeading.textContent = catObj ? catObj.label : 'Tất cả chương trình';
    els.catalogCount.textContent = `${items.length} mục`;

    if (items.length === 0) {
      els.videoGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }
    els.emptyState.hidden = true;

    els.videoGrid.innerHTML = items
      .map((v) => {
        const isWatched = store.watched.includes(v.id);
        const isSaved = store.saved.includes(v.id);
        const isCustom = Boolean(v.isCustom);
        const thumbUrl = getThumbnail(v.id);
        return `<article class="video-card ${isWatched ? 'is-watched' : ''}" role="listitem">
          <button type="button" class="thumb-btn" data-play-id="${escapeHtml(v.id)}" aria-label="Xem ${escapeHtml(v.title)}">
            <img src="${thumbUrl}" alt="${escapeHtml(v.title)}" class="thumb-img" loading="lazy">
            <span class="thumb-shade" aria-hidden="true"></span>
            <span class="play-overlay" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            </span>
            ${v.badge ? `<span class="thumb-badge">${escapeHtml(v.badge)}</span>` : ''}
            ${isWatched ? `<span class="thumb-watched-flag">✓ Đã xem</span>` : ''}
            ${v.year ? `<span class="thumb-year">${escapeHtml(v.year)}</span>` : ''}
          </button>

          <div class="card-body">
            <div class="card-channel-row">
              <span class="card-channel">${escapeHtml(v.channel)}</span>
            </div>
            <button type="button" class="card-title-btn" data-play-id="${escapeHtml(v.id)}">${escapeHtml(v.title)}</button>
            ${v.subtitle ? `<p class="card-sub">${escapeHtml(v.subtitle)}</p>` : ''}

            <div class="card-footer">
              <div class="card-mini-group">
                <button type="button" class="card-mini-btn ${isWatched ? 'is-watched-active' : ''}" data-watch-id="${escapeHtml(v.id)}" aria-pressed="${isWatched}">
                  ${isWatched ? '✓ Đã xem' : 'Đánh dấu xem'}
                </button>
                <button type="button" class="card-mini-btn ${isSaved ? 'is-active' : ''}" data-save-id="${escapeHtml(v.id)}" aria-pressed="${isSaved}" title="Lưu vào danh sách cày sau">
                  ${isSaved ? '♥ Đã lưu' : '♡ Lưu'}
                </button>
              </div>
              ${isCustom ? `<button type="button" class="card-mini-btn is-delete" data-del-id="${escapeHtml(v.id)}" title="Xóa video tự thêm">Xóa</button>` : ''}
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderPlaylists() {
    els.playlistGrid.innerHTML = OFFICIAL_PLAYLISTS.map(
      (p) => `<a href="${escapeHtml(p.url)}" target="_blank" rel="noopener" class="playlist-card">
        <div>
          <strong>${escapeHtml(p.label)}</strong>
          <small>${escapeHtml(p.channel)} · YouTube Playlist</small>
        </div>
        <span class="playlist-arrow" aria-hidden="true">
          <svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </span>
      </a>`
    ).join('');
  }

  function renderAll() {
    renderStats();
    renderCategoryTabs();
    renderGrid();
  }

  // === Trình phát Rạp Chiếu ===
  function updatePlayerActionStates(videoId) {
    const isWatched = store.watched.includes(videoId);
    const isSaved = store.saved.includes(videoId);
    els.btnPlayerWatched.setAttribute('aria-pressed', String(isWatched));
    els.playerWatchedLabel.textContent = isWatched ? 'Đã xem rồi' : 'Đánh dấu đã xem';
    els.btnPlayerSave.setAttribute('aria-pressed', String(isSaved));
    els.playerSaveLabel.textContent = isSaved ? 'Đã lưu cày sau' : 'Lưu cày sau';
  }

  function openPlayer(videoId, openerEl) {
    const all = getAllVideos();
    const v = all.find((x) => x.id === videoId);
    if (!v) return;
    if (openerEl) lastOpener = openerEl;
    activeVideoId = v.id;

    els.playerChannel.textContent = v.channel;
    els.playerTitle.textContent = v.title;
    els.playerDesc.textContent = v.subtitle || 'Thưởng thức chương trình Tết vui vẻ cùng gia đình nhé!';
    els.btnOpenYt.href = `https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}`;
    els.ytIframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`;
    updatePlayerActionStates(v.id);

    // Nếu thuộc series (Cậu Út Cậu Con Cúc), hiện dải chọn tập P1..P5..NT ngay dưới video
    if (v.seriesId) {
      const episodes = all.filter((x) => x.seriesId === v.seriesId);
      els.seriesStrip.hidden = false;
      els.seriesChips.innerHTML = episodes
        .map(
          (ep) => `<button type="button" class="ep-chip ${ep.id === v.id ? 'is-active' : ''}" data-ep-id="${escapeHtml(ep.id)}">${escapeHtml(ep.episodeLabel || ep.title)}</button>`
        )
        .join('');
    } else {
      els.seriesStrip.hidden = true;
      els.seriesChips.innerHTML = '';
    }

    if (!els.playerDialog.open) {
      els.playerDialog.showModal();
    }
  }

  function closePlayer() {
    els.ytIframe.src = ''; // Dừng âm thanh ngay khi đóng
    activeVideoId = null;
    if (els.playerDialog.open) {
      els.playerDialog.close();
    }
  }

  function playNextVideo() {
    const list = getFilteredVideos();
    const pool = list.length ? list : getAllVideos();
    const idx = pool.findIndex((x) => x.id === activeVideoId);
    const next = pool[(idx + 1) % pool.length];
    if (next) openPlayer(next.id, lastOpener);
  }

  // === Gắn sự kiện ===
  function bindEvents() {
    els.btnHeroPlayP1.addEventListener('click', (e) => openPlayer('orvlp8ikMsA', e.currentTarget));
    els.btnHeroPlayP5.addEventListener('click', (e) => openPlayer('aw6rLeAo4gk', e.currentTarget));

    els.categoryTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-cat');
      renderCategoryTabs();
      renderGrid();
    });

    els.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderGrid();
    });

    els.btnUnwatchedOnly.addEventListener('click', () => {
      unwatchedOnly = !unwatchedOnly;
      els.btnUnwatchedOnly.setAttribute('aria-pressed', String(unwatchedOnly));
      renderGrid();
    });

    els.btnRandomShow.addEventListener('click', (e) => {
      const pool = getFilteredVideos();
      const target = pool.length ? pool : getAllVideos();
      if (!target.length) return;
      const pick = target[Math.floor(Math.random() * target.length)];
      showToast(`Gợi ý hôm nay: ${pick.title}`);
      openPlayer(pick.id, e.currentTarget);
    });

    els.btnResetFilters.addEventListener('click', () => {
      activeCategory = 'all';
      searchQuery = '';
      unwatchedOnly = false;
      els.searchInput.value = '';
      els.btnUnwatchedOnly.setAttribute('aria-pressed', 'false');
      renderAll();
    });

    els.videoGrid.addEventListener('click', (e) => {
      const playBtn = e.target.closest('[data-play-id]');
      if (playBtn) {
        openPlayer(playBtn.getAttribute('data-play-id'), playBtn);
        return;
      }
      const watchBtn = e.target.closest('[data-watch-id]');
      if (watchBtn) {
        const added = toggleInList('watched', watchBtn.getAttribute('data-watch-id'));
        renderAll();
        showToast(added ? 'Đã đánh dấu đã xem' : 'Đã bỏ đánh dấu đã xem');
        return;
      }
      const saveBtn = e.target.closest('[data-save-id]');
      if (saveBtn) {
        const added = toggleInList('saved', saveBtn.getAttribute('data-save-id'));
        renderAll();
        showToast(added ? 'Đã lưu vào mục “Đã lưu”' : 'Đã bỏ lưu');
        return;
      }
      const delBtn = e.target.closest('[data-del-id]');
      if (delBtn) {
        const delId = delBtn.getAttribute('data-del-id');
        store.custom = store.custom.filter((x) => x.id !== delId);
        store.watched = store.watched.filter((id) => id !== delId);
        store.saved = store.saved.filter((id) => id !== delId);
        saveStore();
        renderAll();
        showToast('Đã xóa video tự thêm');
      }
    });

    // Player modal events
    els.btnClosePlayer.addEventListener('click', closePlayer);
    els.playerDialog.addEventListener('click', (e) => {
      if (e.target === els.playerDialog) closePlayer();
    });
    els.playerDialog.addEventListener('close', () => {
      els.ytIframe.src = '';
      if (lastOpener && typeof lastOpener.focus === 'function' && document.contains(lastOpener)) {
        lastOpener.focus();
      }
    });

    els.seriesChips.addEventListener('click', (e) => {
      const epBtn = e.target.closest('[data-ep-id]');
      if (!epBtn) return;
      openPlayer(epBtn.getAttribute('data-ep-id'), lastOpener);
    });

    els.btnPlayerWatched.addEventListener('click', () => {
      if (!activeVideoId) return;
      const added = toggleInList('watched', activeVideoId);
      updatePlayerActionStates(activeVideoId);
      renderAll();
      showToast(added ? 'Đã đánh dấu đã xem' : 'Đã bỏ đánh dấu đã xem');
    });

    els.btnPlayerSave.addEventListener('click', () => {
      if (!activeVideoId) return;
      const added = toggleInList('saved', activeVideoId);
      updatePlayerActionStates(activeVideoId);
      renderAll();
      showToast(added ? 'Đã lưu cày sau' : 'Đã bỏ lưu');
    });

    els.btnPlayerNext.addEventListener('click', playNextVideo);

    // Add link modal
    els.btnOpenAdd.addEventListener('click', () => {
      lastOpener = document.activeElement;
      els.addError.hidden = true;
      els.addForm.reset();
      els.addDialog.showModal();
    });
    els.btnCloseAdd.addEventListener('click', () => els.addDialog.close());
    els.btnCancelAdd.addEventListener('click', () => els.addDialog.close());
    els.addDialog.addEventListener('click', (e) => {
      if (e.target === els.addDialog) els.addDialog.close();
    });
    els.addDialog.addEventListener('close', () => {
      if (lastOpener && typeof lastOpener.focus === 'function' && document.contains(lastOpener)) {
        lastOpener.focus();
      }
    });

    els.addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const ytId = extractYouTubeId(els.addUrl.value);
      if (!ytId) {
        els.addError.textContent = 'Đường dẫn YouTube chưa hợp lệ. Hãy dán link dạng youtube.com/watch?v=... hoặc youtu.be/...';
        els.addError.hidden = false;
        return;
      }
      if (getAllVideos().some((x) => x.id === ytId)) {
        els.addError.textContent = 'Video này đã có sẵn trong danh sách rồi nè!';
        els.addError.hidden = false;
        return;
      }
      const newVideo = {
        id: ytId,
        title: els.addName.value.trim(),
        subtitle: 'Chương trình bạn tự lưu vào Rạp Chiếu Xuân.',
        channel: els.addChannel.value.trim() || 'YouTube cá nhân',
        category: els.addCategory.value,
        year: 'Tự thêm',
        badge: 'Mới lưu',
        isCustom: true,
      };
      store.custom.unshift(newVideo);
      saveStore();
      els.addDialog.close();
      activeCategory = newVideo.category;
      renderAll();
      showToast('Đã thêm chương trình vào danh sách!');
    });
  }

  renderPlaylists();
  bindEvents();
  renderAll();
})();
