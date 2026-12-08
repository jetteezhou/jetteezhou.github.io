/* Writing pages: math, chapter rail, reading progress, figure lightbox, citation copy. */

// 1. Math. kramdown emits \( ... \) inline and \[ ... \] display for $$ ... $$.
if (window.renderMathInElement) {
  renderMathInElement(document.getElementById('post-body') || document.body, {
    delimiters: [
      { left: '\\(', right: '\\)', display: false },
      { left: '\\[', right: '\\]', display: true },
      { left: '$$', right: '$$', display: false }
    ],
    throwOnError: false,
    strict: false,
    trust: false
  });
}

// 1b. Style figure/video caption prefixes ("图 N｜", "视频 N｜") as crisp pill badges.
document.querySelectorAll('.post-body figure figcaption').forEach((cap) => {
  cap.innerHTML = cap.innerHTML.replace(
    /^(\s*(?:图|视频)\s*\d+)\s*[｜|]\s*/,
    '<span class="fig-badge">$1</span>'
  );
});

// 1c. Wrap article tables in a horizontally scrollable container so narrow viewports never overflow.
document.querySelectorAll('.post-body > table').forEach((table) => {
  const wrap = document.createElement('div');
  wrap.className = 'table-wrap';
  table.parentNode.insertBefore(wrap, table);
  wrap.appendChild(table);
});

// 2. Chapter rail: mark the chapter whose heading is currently near the top.
const tocLinks = [...document.querySelectorAll('.post-toc a')];
if (tocLinks.length) {
  const targets = tocLinks
    .map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))))
    .filter(Boolean);

  const setCurrent = (id) => {
    tocLinks.forEach((a) => {
      const on = decodeURIComponent(a.hash.slice(1)) === id;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  if (targets.length) {
    setCurrent(targets[0].id);
    const io = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting);
      if (!visible.length) return;
      const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      setCurrent(top.target.id);
    }, { rootMargin: '-84px 0px -62% 0px', threshold: 0 });
    targets.forEach((t) => io.observe(t));
  }
}

// 3. Reading progress.
const bar = document.getElementById('read-progress-bar');
if (bar) {
  let queued = false;
  const paint = () => {
    queued = false;
    const body = document.getElementById('post-body');
    if (!body) return;
    const start = body.offsetTop;
    const end = start + body.offsetHeight - window.innerHeight * 0.6;
    const p = end <= start ? 0 : (window.scrollY - start) / (end - start);
    bar.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`;
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(paint);
  };
  paint();
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
}

// 4. Figure lightbox on the native <dialog>.
const dialog = document.getElementById('fig-lightbox');
const stage = document.getElementById('fig-dialog-stage');
const dialogTitle = document.getElementById('fig-dialog-title');
const dialogCaption = document.getElementById('fig-dialog-caption');

if (dialog && stage) {
  const open = (img) => {
    const big = document.createElement('img');
    big.src = img.currentSrc || img.src;
    big.alt = img.alt || 'Article figure';
    stage.replaceChildren(big);
    const figure = img.closest('figure');
    const cap = figure && figure.querySelector('figcaption');
    dialogTitle.textContent = img.alt || 'Figure';
    dialogCaption.textContent = cap ? cap.textContent.trim() : '';
    dialog.showModal();
  };

  document.querySelectorAll('.post-body figure img').forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', `Enlarge figure: ${img.alt || 'figure'}`);
    img.addEventListener('click', () => open(img));
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(img);
      }
    });
  });

  dialog.addEventListener('close', () => stage.replaceChildren());
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside = rect.top <= event.clientY && event.clientY <= rect.top + rect.height
        && rect.left <= event.clientX && event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    });
  }
}

// 5. Citation copy: Invoker Commands with a click fallback and live-region feedback.
const copyButtons = [...document.querySelectorAll('button[command="--copy"]')];
if (copyButtons.length) {
  let lastMessage = '';
  const report = (button, ok) => {
    const tip = button.parentElement.querySelector('.copy-tip');
    const label = button.querySelector('.copy-label');
    let message = ok ? 'Copied' : 'Copy failed';
    if (message === lastMessage) message += '\u00A0';
    lastMessage = message;
    button.toggleAttribute('data-copied', ok);
    button.toggleAttribute('data-failed', !ok);
    if (label) label.textContent = ok ? 'Copied' : 'Copy failed';
    if (tip) {
      tip.textContent = '';
      requestAnimationFrame(() => { tip.textContent = message; });
    }
    setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      if (label) label.textContent = 'Copy';
      if (tip) tip.textContent = '';
    }, 1800);
  };

  const copy = async (button, target) => {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      report(button, true);
    } catch {
      report(button, false);
    }
  };

  if ('CommandEvent' in window) {
    document.addEventListener('command', (e) => {
      if (e.command === '--copy') copy(e.source, e.target);
    }, true);
  } else {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented) return;
      const button = e.target.closest('button[command="--copy"]');
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor'));
      if (target) copy(button, target);
    });
  }
}

// 6. Lightweight per-post like button backed by Abacus counter API.
// ponytail: Abacus has no auth or decrement endpoint; localStorage prevents casual repeat clicks per browser.
// Upgrade to a Cloudflare Worker / Supabase table if authenticated toggles or anti-bot limits are ever needed.
const likeBtn = document.getElementById('like-button');
if (likeBtn) {
  const key = likeBtn.getAttribute('data-like-key');
  const countEl = document.getElementById('like-count');
  const promptEl = document.getElementById('like-prompt');
  const storageKey = `blog-liked:${key}`;
  const ns = 'jetteezhou-github-io';
  const apiBase = `https://abacus.jasoncameron.dev`;
  let count = null;
  let liked = false;
  try { liked = localStorage.getItem(storageKey) === '1'; } catch {}

  const render = () => {
    likeBtn.classList.toggle('is-liked', liked);
    likeBtn.setAttribute('aria-pressed', liked ? 'true' : 'false');
    const lbl = likeBtn.querySelector('.like-label');
    if (lbl) lbl.textContent = liked ? '已点赞' : '点赞';
    if (countEl) countEl.textContent = count === null ? '—' : String(count);
    if (liked && promptEl) {
      promptEl.textContent = '感谢你的认可';
    }
  };

  render();

  fetch(`${apiBase}/get/${ns}/${encodeURIComponent(key)}`)
    .then((r) => (r.ok ? r.json() : r.status === 404 ? { value: 0 } : null))
    .then((data) => {
      if (data && typeof data.value === 'number') {
        count = Math.max(data.value, liked ? 1 : 0);
        render();
      }
    })
    .catch(() => {
      if (count === null) { count = liked ? 1 : 0; render(); }
    });

  likeBtn.addEventListener('click', () => {
    if (liked) return;
    liked = true;
    count = (count === null ? 0 : count) + 1;
    likeBtn.classList.add('just-liked');
    try { localStorage.setItem(storageKey, '1'); } catch {}
    render();
    fetch(`${apiBase}/hit/${ns}/${encodeURIComponent(key)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.value === 'number') {
          count = data.value;
          render();
        }
      })
      .catch(() => {});
  });
}

// 7. Live GitHub star count badge on the Apexio Star pill (cached per session; degrades silently on rate limit).
const starBtn = document.getElementById('star-button');
if (starBtn) {
  const repo = starBtn.getAttribute('data-github-repo');
  const starCountEl = document.getElementById('star-count');
  const cacheKey = `gh-stars:${repo}`;
  const showStars = (n) => {
    if (!starCountEl || typeof n !== 'number' || Number.isNaN(n)) return;
    starCountEl.textContent = n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n);
    starCountEl.hidden = false;
  };
  let cached = null;
  try {
    const raw = sessionStorage.getItem(cacheKey);
    if (raw !== null) cached = Number(raw);
  } catch {}
  if (cached !== null && !Number.isNaN(cached)) {
    showStars(cached);
  } else if (repo) {
    fetch(`https://api.github.com/repos/${repo}`, { headers: { Accept: 'application/vnd.github+json' } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.stargazers_count === 'number') {
          try { sessionStorage.setItem(cacheKey, String(d.stargazers_count)); } catch {}
          showStars(d.stargazers_count);
        }
      })
      .catch(() => {});
  }
}
