/* ==========================================================================
   SCRAMBLE DECODE ENGINE // CYBERNETIC GLYPH RESOLVER
   Preserves target text cleanly across repeated triggers & hover decodes.
   ========================================================================== */

(function () {
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=-_/<>[]{}~^';
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const activeAnimations = new WeakMap();

  function randomGlyph() {
    return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function decodeElement(el, overrideText, options = {}) {
    if (!el) return;

    const targetText =
      typeof overrideText === 'string'
        ? overrideText
        : el.dataset.scrambleText || el.textContent.trim();

    el.dataset.scrambleText = targetText;

    if (prefersReducedMotion) {
      el.textContent = targetText;
      return;
    }

    const existingRaf = activeAnimations.get(el);
    if (existingRaf) {
      cancelAnimationFrame(existingRaf);
    }

    const delay = Number(options.delay ?? el.dataset.scrambleDelay ?? 0);
    const stepMs = Number(options.speed ?? el.dataset.scrambleSpeed ?? 26);
    const preserveTextOnly = options.plainText === true;

    const startTime = performance.now() + delay;
    const totalLength = targetText.length;
    const duration = Math.max(360, Math.min(1350, totalLength * stepMs));

    function frame(now) {
      if (now < startTime) {
        const rafId = requestAnimationFrame(frame);
        activeAnimations.set(el, rafId);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const lockedCount = Math.floor(progress * totalLength);

      if (progress >= 1) {
        el.textContent = targetText;
        activeAnimations.delete(el);
        return;
      }

      if (preserveTextOnly) {
        let out = '';
        for (let i = 0; i < totalLength; i++) {
          const ch = targetText[i];
          if (ch === ' ' || ch === '\n') {
            out += ch;
          } else if (i < lockedCount) {
            out += ch;
          } else {
            out += randomGlyph();
          }
        }
        el.textContent = out;
      } else {
        let html = '';
        const scrambleWindow = Math.min(totalLength, lockedCount + 7);
        for (let i = 0; i < totalLength; i++) {
          const ch = targetText[i];
          if (ch === ' ' || ch === '\n') {
            html += ch;
          } else if (i < lockedCount) {
            html += escapeHtml(ch);
          } else if (i < scrambleWindow) {
            const cls = i % 2 === 0 ? 'scramble-glyph' : 'scramble-glyph-alt';
            html += `<span class="${cls}">${escapeHtml(randomGlyph())}</span>`;
          } else {
            html += `<span class="scramble-glyph-alt" style="opacity:0.45">${escapeHtml(randomGlyph())}</span>`;
          }
        }
        el.innerHTML = html;
      }

      const rafId = requestAnimationFrame(frame);
      activeAnimations.set(el, rafId);
    }

    const rafId = requestAnimationFrame(frame);
    activeAnimations.set(el, rafId);
  }

  function bindHoverScramble(root = document) {
    const hoverNodes = root.querySelectorAll('[data-scramble-hover]');
    hoverNodes.forEach((node) => {
      if (node.dataset.scrambleHoverBound === '1') return;
      node.dataset.scrambleHoverBound = '1';

      // Store original clean text before first hover
      if (!node.dataset.scrambleText) {
        node.dataset.scrambleText = node.textContent.trim();
      }

      node.addEventListener('mouseenter', () => {
        // Use plainText mode for elements with child spans/buttons so layout never breaks
        const hasChildren = node.children.length > 0;
        if (hasChildren) {
          const textTarget = node.querySelector('span');
          if (textTarget) {
            decodeElement(textTarget, textTarget.dataset.scrambleText || textTarget.textContent.trim(), {
              speed: 18,
              plainText: true,
            });
          }
        } else {
          decodeElement(node, node.dataset.scrambleText, { speed: 18 });
        }
      });
    });
  }

  function initScrollScramble(root = document) {
    const nodes = root.querySelectorAll('[data-scramble]');
    nodes.forEach((node) => {
      if (!node.dataset.scrambleText) {
        node.dataset.scrambleText = node.textContent.trim();
      }
    });

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => {
        n.textContent = n.dataset.scrambleText;
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            if (el.dataset.scrambleDecoded !== '1') {
              el.dataset.scrambleDecoded = '1';
              decodeElement(el);
            }
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    nodes.forEach((node) => {
      if (node.dataset.scrambleDecoded !== '1') {
        observer.observe(node);
      }
    });
  }

  function redecodeAllVisible() {
    const nodes = document.querySelectorAll('[data-scramble]');
    nodes.forEach((node, idx) => {
      const rect = node.getBoundingClientRect();
      if (rect.bottom >= 0 && rect.top <= window.innerHeight) {
        decodeElement(node, node.dataset.scrambleText, {
          delay: Math.min(idx * 25, 220),
          speed: 22,
        });
      }
    });
  }

  window.ScrambleEngine = {
    decode: decodeElement,
    bindHover: bindHoverScramble,
    initScroll: initScrollScramble,
    redecodeVisible: redecodeAllVisible,
  };
})();
