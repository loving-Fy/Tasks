/* ============================================================
   Geek 极客组 · 招新官网交互
   1. 移动端菜单  2. Q&A 手风琴  3. 复制邮箱
   4. 招新群弹窗  5. 回到顶部
   （锚点平滑滚动交给 CSS 的 scroll-behavior + scroll-margin-top）
   ============================================================ */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- 1. 移动端菜单 ---------- */
  const menu = $('#mobileMenu');
  const toggle = $('.nav-toggle');

  const setMenu = (open) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(menu.hidden);
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target)) setMenu(false);
  });
  window.addEventListener('resize', () => { if (innerWidth > 900) setMenu(false); });

  /* ---------- 2. Q&A 手风琴（同时只展开一个） ---------- */
  const items = $$('.qa-item');

  items.forEach((item) => {
    const btn = $('.qa-q', item);
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('open');
      items.forEach((other) => {
        other.classList.remove('open');
        $('.qa-q', other).setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- 3. 复制邮箱 + 轻提示 ---------- */
  const toast = $('#toast');
  let toastTimer;

  const showToast = (text) => {
    toast.textContent = text;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add('is-in'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-in');
      setTimeout(() => { toast.hidden = true; }, 320);
    }, 2000);
  };

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast('已复制邮箱 ' + text);
    } catch {
      // 兼容不支持 Clipboard API 的浏览器
      const ta = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
      Object.assign(ta.style, { position: 'fixed', top: '-1000px' });
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      showToast(ok ? '已复制邮箱 ' + text : '复制失败，请手动选择：' + text);
    }
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-mail]');
    if (!link) return;
    e.preventDefault();
    copy(link.dataset.mail);
  });

  /* ---------- 4. 招新群弹窗 ---------- */
  const modal = $('#groupModal');
  let lastFocus = null;

  const openModal = () => {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    $('.modal-close', modal).focus();
  };

  const closeModal = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus();
  };

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-group]')) { e.preventDefault(); openModal(); }
    else if (e.target.closest('[data-close-modal]')) { e.preventDefault(); closeModal(); }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeModal();
    setMenu(false);
  });

  /* ---------- 5. 回到顶部 ---------- */
  const toTop = $('.to-top');
  let ticking = false;

  const onScroll = () => { toTop.classList.toggle('is-visible', scrollY > 320); };

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { onScroll(); ticking = false; });
  }, { passive: true });

  onScroll();
  console.log('%cKeep Curiosity. The Power Of Change.', 'color:#4F7BE6;font-weight:700;font-size:14px');
})();
