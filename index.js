        var noteTimer = null;
        function getInitialLang() {
            var fromQuery = new URLSearchParams(window.location.search).get('lang');
            if (fromQuery === 'it' || fromQuery === 'en' || fromQuery === 'fr') {
                return fromQuery;
            }

            try {
                var stored = localStorage.getItem('siteLang');
                if (stored === 'it' || stored === 'en' || stored === 'fr') {
                    return stored;
                }
            } catch (e) {}

            return 'it';
        }

        function updateLangUrl(lang) {
            var url = new URL(window.location.href);
            if (lang === 'en' || lang === 'fr') {
                url.searchParams.set('lang', lang);
            } else {
                url.searchParams.delete('lang');
            }
            history.replaceState({}, '', url.pathname + (url.search ? url.search : '') + url.hash);
        }

        function switchLang(lang) {
            document.body.classList.remove('en', 'fr');
            if (lang === 'en' || lang === 'fr') {
                document.body.classList.add(lang);
                var dd = document.querySelector('.note-dropdown');
                if (dd && window.innerWidth <= 768) {
                    setTimeout(function() {
                        dd.classList.add('open');
                        if (noteTimer) clearTimeout(noteTimer);
                        noteTimer = setTimeout(function() { dd.classList.remove('open'); }, 7000);
                    }, 10);
                }
            } else {
                var dd = document.querySelector('.note-dropdown');
                if (dd) dd.classList.remove('open');
                if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
            }
            document.querySelectorAll('.lang-switch a, .lang-switch-desktop a').forEach(function(a) {
                a.classList.remove('active');
                var t = a.textContent.trim().replace('*', '');
                if ((lang === 'it' && t === 'it') || (lang === 'en' && t === 'eng') || (lang === 'fr' && t === 'fr')) {
                    a.classList.add('active');
                }
            });

            document.documentElement.lang = lang;

            var labels = {
                it: { thoughts: 'Pensieri', music: 'Musica' },
                en: { thoughts: 'Thoughts', music: 'Music' },
                fr: { thoughts: 'Pensées', music: 'Musique' }
            }[lang];
            var langQuery = lang === 'it' ? '' : '?lang=' + lang;

            document.querySelectorAll('.nav-links a[data-nav]').forEach(function(a) {
                var role = a.getAttribute('data-nav');
                if (labels[role]) {
                    a.textContent = labels[role];
                }
            });

            document.querySelectorAll(".nav-links a[data-nav='thoughts']").forEach(function(a) {
                a.setAttribute('href', 'index.html' + langQuery);
            });

            document.querySelectorAll(".nav-links a[data-nav='music']").forEach(function(a) {
                a.setAttribute('href', 'music.html' + langQuery);
            });

            var indexIt = ['Il volo', 'Il temporale', 'Noia, tristezza e tranquillità', 'Rovine', 'Build a dotted line society'];
            var indexEn = ['The flight', 'The storm', 'Boredom, sadness and tranquility', 'Ruins', 'Build a dotted line society'];
            var indexFr = ['Le vol', 'L’orage', 'Ennui, tristesse et tranquillité', 'Ruines', 'Build a dotted line society'];
            var items = { it: indexIt, en: indexEn, fr: indexFr }[lang];
            document.querySelectorAll('.indice-desktop a').forEach(function(a, i) { a.textContent = items[i]; });
            document.querySelectorAll('.indice a').forEach(function(a, i) { a.textContent = items[i]; });
            var btn = document.querySelector('.download-btn');
            if (btn) btn.textContent = { it: 'scarica come pdf', en: 'download as pdf', fr: 'télécharger en pdf' }[lang];

            try {
                localStorage.setItem('siteLang', lang);
            } catch (e) {}

            updateLangUrl(lang);
        }

        switchLang(getInitialLang());

        document.addEventListener('click', function(e) {
            var indice = document.querySelector('.indice');
            var toggle = document.querySelector('.index-toggle');
            if (!toggle.contains(e.target)) {
                indice.classList.remove('open');
            }
            var noteDropdown = document.querySelector('.note-dropdown');
            if (noteDropdown && !noteDropdown.contains(e.target)) {
                noteDropdown.classList.remove('open');
                if (noteTimer) { clearTimeout(noteTimer); noteTimer = null; }
            }
        });
