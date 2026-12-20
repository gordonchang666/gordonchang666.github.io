/* 輕量網站程式：分類、文章檢視、回到首頁；不使用外部追蹤套件。 */
(() => {
  'use strict';
  const data = window.GORDON_SITE;
  if (!data) return;
  const $ = (selector) => document.querySelector(selector);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const categories = data.categories;
  let searchQuery = '';
  // Only pre-generated pages use individual URLs; future posts retain the legacy route.
  const permanentSlugs = new Set(["the-desire-to-be-needed-20261219", "the-time-of-a-dance-20261217", "denken-20261217", "scu-ai-university-20261216", "if-i-could-start-over-20261214", "afraid-of-becoming-raju-20261210", "ghost-tag-20261206", "twse-visit-20261202", "piano-dialogue-with-myself-20261201", "within-our-means-20261130", "no-wings-so-what", "fear-a-sign-of-being-alive", "qin-yuan-wei-liao", "stage-beyond-music-remains", "you-gotta-win-it", "old-fox-ice-water-and-razor", "believe-in-myself-once", "may-i-be-a-taiwan-flower", "let-the-music-flow", "our-life-lines-crossed", "hello-im-gordon", "we-were-together"]);
  const permanentPath = p => permanentSlugs.has(p.slug) ? 'article-' + p.slug + '.html' : '';
  const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase();
  const searchInput = $('#post-search');
  const categoryName = id => id === 'about' ? '認識我' : (categories.find(c => c.id === id)?.name || '文章');
  let activeCategory = 'all';

  $('.brand-title strong').textContent = data.site.title;
  $('.brand-title small').textContent = data.site.subtitle;
  $('#hero-description').textContent = data.site.heroDescription;
  $('#about-main').textContent = data.site.about;
  $('#current-year').textContent = String(new Date().getFullYear());

  const socialLinks = [];
  const instagramPattern = /^https:\/\/(?:www\.)?instagram\.com\/[A-Za-z0-9_.]+\/?$/;
  const linkedinPattern = /^https:\/\/(?:www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/;
  const addSocial = (url, pattern, label, secondary = false) => {
    if (typeof url === 'string' && pattern.test(url)) {
      socialLinks.push(`<a class="social-btn${secondary ? ' social-secondary' : ''}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`);
    }
  };
  addSocial(data.site.instagramPersonalUrl, instagramPattern, '個人 Instagram');
  addSocial(data.site.instagramCreativeUrl, instagramPattern, '知微創作 Instagram');
  addSocial(data.site.linkedinUrl, linkedinPattern, 'LinkedIn', true);
  if (data.site.email && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.site.email)) {
    socialLinks.push(`<a class="social-btn social-secondary" href="mailto:${encodeURIComponent(data.site.email)}">合作聯絡信箱 ↗</a>`);
  }
  $('#social-area').innerHTML = socialLinks.length ? socialLinks.join('') : '<p class="social-pending">社群與合作聯絡方式尚待設定。</p>';

  if (categories.length === 4) $('#category-grid').classList.add('four-categories');
  $('#category-grid').innerHTML = categories.map(c => `
    <a class="category-card" href="#journal/${encodeURIComponent(c.id)}">
      <div class="category-card-top"><span>${esc(c.en)}</span><span>↗</span></div>
      <span class="category-num">${esc(c.number)}</span>
      <h3>${esc(c.name)}</h3><p>${esc(c.description)}</p>
    </a>
  `).join('');

  function renderPosts(restoreFilterFocus = false) {
    const filters = [{id:'all', name:'全部文章'}, ...categories];
    $('#filters').innerHTML = filters.map(c => `<button type="button" class="filter ${c.id === activeCategory ? 'active' : ''}" data-category="${esc(c.id)}" aria-pressed="${c.id === activeCategory}">${esc(c.name)}</button>`).join('');
    $('#filters').querySelectorAll('button').forEach(btn => btn.addEventListener('click', () => {activeCategory = btn.dataset.category; renderPosts(true);}));
    if (restoreFilterFocus) {
      const active = [...$('#filters').querySelectorAll('button')].find(btn => btn.dataset.category === activeCategory);
      active?.focus({preventScroll:true});
    }
    const terms = normalize(searchQuery).trim().split(/\s+/).filter(Boolean);
    const posts = data.posts.filter(p => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      const corpus = normalize([p.title,p.subtitle,p.excerpt,p.author,p.date,categoryName(p.category),...(p.paragraphs || [])].join(' '));
      return terms.every(term => corpus.includes(term));
    });
    $('#post-count').textContent = `${posts.length} 篇作品`;
    $('#posts-list').innerHTML = posts.length ? posts.map((p,i) => {
      const catName = categoryName(p.category);
      const image = p.coverImage ? `<img class="post-thumb-image" src="${esc(p.coverImage)}" alt="${esc(p.title)}封面" loading="lazy">` : `<div class="post-thumb-art" aria-hidden="true"><span>✦</span><div></div><small>GORDON'S JOURNAL</small></div>`;
      const articleLink = p.externalUrl || permanentPath(p) || `#read/${encodeURIComponent(p.slug)}`;
      return `<article class="post-card ${i===0 ? 'featured-post' : ''}"><a href="${esc(articleLink)}" class="post-card-link">
        <div class="post-thumb">${image}</div><div class="post-card-text"><div class="post-meta">${esc(catName)} <span>／</span> ${esc(p.date)}</div><h3>${esc(p.title)}</h3><p class="post-subtitle">${esc(p.subtitle)}</p><p class="post-excerpt">${esc(p.excerpt)}</p><span class="read-more">閱讀全文 <span>↗</span></span></div>
      </a></article>`;
    }).join('') : searchQuery.trim() ? '<div class="empty-state"><h3>沒有符合的文章</h3><p>請試試其他關鍵字或切換分類。</p></div>' : `<div class="empty-state"><span>✳</span><h3>這個專區正在慢慢整理中。</h3><p>這個專區目前正在整理，之後會陸續加入新的文字與作品。</p><a href="#journal/film">先讀電影心得 ↗</a></div>`;
  }

  function renderArticle(slug) {
    const p = data.posts.find(post => post.slug === slug);
    if (!p) {
      $('#article-body').innerHTML = '<h1>找不到這篇文章</h1><p><a href="#journal">回到文章列表</a></p>';
      return;
    }
    if (p.externalUrl) {
      window.location.replace(p.externalUrl);
      return;
    }
    const catName = categoryName(p.category);
    const cover = p.coverImage ? `<figure class="article-cover"><img src="${esc(p.coverImage)}" alt="${esc(p.title)}的封面照片"><figcaption>${esc(p.coverCaption)}</figcaption></figure>` : (p.category === 'about' || !p.coverCaption ? '' : `<div class="article-cover-pending" role="note"><div class="placeholder-symbol">✦</div><p>封面照片位置</p><small>${esc(p.coverCaption)}</small></div>`);
    $('#article-body').innerHTML = `<article class="full-article">
      <div class="article-eyebrow">${esc(catName)} <span>／</span> ${esc(p.date)}</div>
      <h1>${esc(p.title)}</h1><p class="article-subtitle">${esc(p.subtitle)}</p><p class="article-byline">${esc(p.date)}　${esc(p.author)}</p>
      ${cover}
      <div class="article-prose">${p.paragraphs.map(text => `<p>${esc(text)}</p>`).join('')}</div>
      <p class="article-footnote">${esc(p.footnote || '')}</p>
      <div class="article-endmark">✳</div><div class="article-bottom">${permanentPath(p) ? `<p><a href="${esc(permanentPath(p))}">本篇永久網址</a></p>` : ''}<p>感謝你讀到這裡。</p><a href="#journal">← 繼續閱讀其他作品</a></div>
    </article>`;
  }

  function route(moveFocus = false) {
    const raw = window.location.hash.replace(/^#/, '');
    let hash = 'home';
    try { if (raw.length <= 2048) hash = decodeURIComponent(raw) || 'home'; } catch (_) { hash = 'home'; }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isArticle = hash.startsWith('read/');
    $('#home-view').hidden = isArticle;
    $('#article-view').hidden = !isArticle;
    if (isArticle) {
      renderArticle(hash.slice(5));
      document.title = `${data.posts.find(p=>p.slug===hash.slice(5))?.title || '文章'}｜${data.site.title}`;
      const heading = $('#article-body h1');
      if (heading && moveFocus) { heading.tabIndex = -1; heading.focus({preventScroll:true}); }
      window.scrollTo({top:0,behavior:'instant'});
    } else {
      document.title = `${data.site.title}｜${data.site.subtitle}`;
      if (hash.startsWith('journal/')) {const requested = hash.split('/')[1]; activeCategory = categories.some(c => c.id === requested) ? requested : 'all'; renderPosts();}
      else if (hash === 'journal') {activeCategory = 'all'; renderPosts();}
      const targetId = hash.split('/')[0];
      requestAnimationFrame(() => {
        const target = document.getElementById(targetId);
        if (target && hash !== 'home') {
          if (moveFocus) { const heading = target.querySelector('h1,h2') || target; heading.tabIndex = -1; heading.focus({preventScroll:true}); }
          target.scrollIntoView({behavior:reduce?'instant':'smooth',block:'start'});
        } else if (hash === 'home') {
          if (moveFocus) { const heading = $('#hero-heading'); heading.tabIndex=-1; heading.focus({preventScroll:true}); }
          window.scrollTo({top:0,behavior:reduce?'instant':'smooth'});
        }
      });
    }
  }
  const updateSearch = () => { searchQuery = searchInput.value.slice(0,300); renderPosts(); };
  searchInput?.addEventListener('input', event => { if (!event.isComposing) updateSearch(); });
  searchInput?.addEventListener('compositionend', updateSearch);
  $('.skip-link')?.addEventListener('click', event => {
    event.preventDefault();
    const destination = $('#article-view').hidden ? $('#home-view') : $('#article-body');
    destination.tabIndex = -1;
    destination.focus({preventScroll:true});
    destination.scrollIntoView({block:'start',behavior:'instant'});
  });
  renderPosts();
  window.addEventListener('hashchange', () => route(true));
  route();
})();
