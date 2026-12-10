(function () {
    'use strict';

    // === Dodaj nove stranice ovde ===
    const PAGES = [
        { title: 'Azimuth Maps',      icon: '🧭', url: 'https://milangru.github.io/azimuth-maps/' },
        { title: 'Izveštaj Ericsson', icon: '📄', url: 'https://milangru.github.io/izvestaj-ericsson/' }
    ];

    const KEY = 'siteMenuPos';   // isti ključ na obe stranice (isti origin)
    const SIZE = 44;
    const MARGIN = 6;
    const DRAG_THRESHOLD = 5;

    const css = `
    #site-menu{position:fixed;z-index:2147483000;width:${SIZE}px;height:${SIZE}px;margin:0;padding:0;
        font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;}
    #site-menu *{box-sizing:border-box;}
    #site-menu .sm-btn{width:${SIZE}px;height:${SIZE}px;border-radius:50%;border:none;margin:0;padding:0;
        background:#0078d7;color:#fff;font-size:22px;line-height:${SIZE}px;text-align:center;cursor:grab;
        box-shadow:0 2px 8px rgba(0,0,0,.4);touch-action:none;user-select:none;-webkit-user-select:none;opacity:.9;}
    #site-menu.sm-drag .sm-btn{cursor:grabbing;opacity:1;transform:scale(1.08);}
    #site-menu .sm-panel{display:none;position:absolute;top:calc(100% + 8px);left:0;min-width:200px;
        background:#fff;border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.35);padding:6px;}
    #site-menu.sm-open .sm-panel{display:block;}
    #site-menu.sm-right .sm-panel{left:auto;right:0;}
    #site-menu.sm-bottom .sm-panel{top:auto;bottom:calc(100% + 8px);}
    #site-menu .sm-panel a{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:7px;
        color:#222;text-decoration:none;font-size:15px;line-height:1.2;white-space:nowrap;}
    #site-menu .sm-panel a:hover{background:#eef5fc;}
    #site-menu .sm-panel a.sm-current{background:#dcebfa;font-weight:600;}
    @media print{#site-menu{display:none!important;}}
    `;

    function init() {
        if (document.getElementById('site-menu')) return;

        const style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);

        const norm = u => u.replace(/index\.html$/, '').replace(/\/?$/, '/');
        const here = norm(location.origin + location.pathname);

        const wrap = document.createElement('div');
        wrap.id = 'site-menu';
        wrap.setAttribute('data-html2canvas-ignore', 'true');

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sm-btn';
        btn.title = 'Menu (prevuci da pomeriš)';
        btn.setAttribute('aria-label', 'Menu');
        btn.textContent = '🧭';

        const panel = document.createElement('div');
        panel.className = 'sm-panel';
        PAGES.forEach(p => {
            const a = document.createElement('a');
            a.href = p.url;
            a.textContent = p.icon + '  ' + p.title;
            if (norm(p.url) === here) {
                a.className = 'sm-current';
                a.setAttribute('aria-current', 'page');
            }
            panel.appendChild(a);
        });

        wrap.appendChild(btn);
        wrap.appendChild(panel);
        document.body.appendChild(wrap);

        // --- pozicija (čuva se kao odnos 0..1 da bi radila na svim ekranima) ---
        function range() {
            return {
                w: Math.max(0, window.innerWidth  - SIZE - 2 * MARGIN),
                h: Math.max(0, window.innerHeight - SIZE - 2 * MARGIN)
            };
        }
        function loadPos() {
            try {
                const p = JSON.parse(localStorage.getItem(KEY));
                if (p && isFinite(p.x) && isFinite(p.y)) return p;
            } catch (e) {}
            return { x: 0.02, y: 0.88 };   // podrazumevano: dole levo
        }
        function savePos(left, top) {
            const r = range();
            const p = {
                x: r.w ? (left - MARGIN) / r.w : 0,
                y: r.h ? (top - MARGIN) / r.h : 0
            };
            try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
        }
        function orient(left, top) {
            wrap.classList.toggle('sm-right',  left + SIZE / 2 > window.innerWidth  / 2);
            wrap.classList.toggle('sm-bottom', top  + SIZE / 2 > window.innerHeight / 2);
        }
        function place(left, top) {
            wrap.style.left = left + 'px';
            wrap.style.top  = top  + 'px';
            orient(left, top);
        }
        function applySaved() {
            const r = range();
            const p = loadPos();
            const x = Math.min(1, Math.max(0, p.x));
            const y = Math.min(1, Math.max(0, p.y));
            place(MARGIN + x * r.w, MARGIN + y * r.h);
        }
        applySaved();
        window.addEventListener('resize', applySaved);

        // --- prevlačenje ---
        let startX, startY, origLeft, origTop, dragging = false, moved = false, lastDragEnd = 0;

        btn.addEventListener('pointerdown', e => {
            if (e.button !== undefined && e.button !== 0) return;
            dragging = true; moved = false;
            startX = e.clientX; startY = e.clientY;
            origLeft = wrap.offsetLeft; origTop = wrap.offsetTop;
            btn.setPointerCapture(e.pointerId);
        });

        btn.addEventListener('pointermove', e => {
            if (!dragging) return;
            const dx = e.clientX - startX, dy = e.clientY - startY;
            if (!moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
            if (!moved) {
                moved = true;
                wrap.classList.add('sm-drag');
                wrap.classList.remove('sm-open');
            }
            const r = range();
            const left = Math.min(MARGIN + r.w, Math.max(MARGIN, origLeft + dx));
            const top  = Math.min(MARGIN + r.h, Math.max(MARGIN, origTop  + dy));
            place(left, top);
        });

        function endDrag(e) {
            if (!dragging) return;
            dragging = false;
            wrap.classList.remove('sm-drag');
            try { btn.releasePointerCapture(e.pointerId); } catch (err) {}
            if (moved) {
                lastDragEnd = Date.now();
                savePos(wrap.offsetLeft, wrap.offsetTop);
            }
        }
        btn.addEventListener('pointerup', endDrag);
        btn.addEventListener('pointercancel', endDrag);

        // --- otvaranje/zatvaranje menija ---
        btn.addEventListener('click', () => {
            if (Date.now() - lastDragEnd < 300) return;   // klik posle prevlačenja ignoriši
            wrap.classList.toggle('sm-open');
        });
        document.addEventListener('pointerdown', e => {
            if (!wrap.contains(e.target)) wrap.classList.remove('sm-open');
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') wrap.classList.remove('sm-open');
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
