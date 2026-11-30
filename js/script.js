/* ==========================================================================
   SCRIPT — Ryan Vieira | Psicologia
   Apenas interações indispensáveis:
   1. Sinaliza que o JavaScript está ativo (menu mobile progressivo);
   2. Menu mobile acessível (teclado, Esc, clique fora);
   3. Estado visual do header durante a rolagem;
   4. Destaque do item de menu da seção visível;
   5. Ano corrente no rodapé.
   Sem dependências, sem innerHTML, sem eval, sem coleta de dados.
   ========================================================================== */
(function () {
    'use strict';

    var root = document.documentElement;
    root.classList.remove('no-js');
    root.classList.add('js');

    function ready(fn) {
        if (document.readyState !== 'loading') {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }

    ready(function () {
        var header = document.querySelector('.site-header');
        var toggle = document.querySelector('.nav-toggle');
        var nav = document.getElementById('menu-principal');
        var desktopQuery = window.matchMedia('(min-width: 1024px)');

        /* ---------- 1. Menu mobile ---------- */
        function setMenu(open, returnFocus) {
            if (!toggle || !nav) return;
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            nav.classList.toggle('is-open', open);

            var label = toggle.querySelector('.nav-toggle__label');
            if (label) label.textContent = open ? 'Fechar' : 'Menu';

            if (open) {
                var firstLink = nav.querySelector('a');
                if (firstLink) firstLink.focus();
            } else if (returnFocus) {
                toggle.focus();
            }
        }

        if (toggle && nav) {
            toggle.addEventListener('click', function () {
                var isOpen = toggle.getAttribute('aria-expanded') === 'true';
                setMenu(!isOpen, false);
            });

            nav.addEventListener('click', function (event) {
                if (event.target.closest('a') && !desktopQuery.matches) {
                    setMenu(false, false);
                }
            });

            document.addEventListener('keydown', function (event) {
                if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
                    setMenu(false, true);
                }
            });

            document.addEventListener('click', function (event) {
                if (toggle.getAttribute('aria-expanded') === 'true' &&
                    !nav.contains(event.target) && !toggle.contains(event.target)) {
                    setMenu(false, false);
                }
            });

            var onBreakpoint = function () {
                if (desktopQuery.matches) setMenu(false, false);
            };
            if (desktopQuery.addEventListener) {
                desktopQuery.addEventListener('change', onBreakpoint);
            } else if (desktopQuery.addListener) {
                desktopQuery.addListener(onBreakpoint);
            }
        }

        /* ---------- 2. Header ao rolar ---------- */
        if (header) {
            var ticking = false;
            var updateHeader = function () {
                header.classList.toggle('is-scrolled', window.scrollY > 8);
                ticking = false;
            };
            window.addEventListener('scroll', function () {
                if (!ticking) {
                    window.requestAnimationFrame(updateHeader);
                    ticking = true;
                }
            }, { passive: true });
            updateHeader();
        }

        /* ---------- 3. Item de menu ativo ---------- */
        if ('IntersectionObserver' in window && nav) {
            var links = Array.prototype.slice.call(nav.querySelectorAll('.site-nav__list a[href^="#"]'));
            var byId = {};
            links.forEach(function (link) {
                byId[link.getAttribute('href').slice(1)] = link;
            });

            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    var link = byId[entry.target.id];
                    if (!link) return;
                    links.forEach(function (l) { l.removeAttribute('aria-current'); });
                    link.setAttribute('aria-current', 'true');
                });
            }, { rootMargin: '-45% 0px -50% 0px' });

            Object.keys(byId).forEach(function (id) {
                var section = document.getElementById(id);
                if (section) observer.observe(section);
            });
        }

        /* ---------- 4. Ano no rodapé ---------- */
        var yearEl = document.querySelector('[data-year]');
        if (yearEl) yearEl.textContent = String(new Date().getFullYear());
    });
})();
