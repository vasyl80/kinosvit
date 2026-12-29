/*
 * Kinosvit — особистий плагін для Lampa, версія 0.25
 * Для Geotex GTX-R10i Pro (Lampa 1.14.1).
 *
 * Один плагін замість зоопарку:
 *  - класика з Internet Archive (відкриті колекції, прямі MP4);
 *  - відкриті фільми Blender Foundation (Creative Commons);
 *  - власний M3U-плейлист користувача з фільтром 4K / FHD / HD;
 *  - власні прямі посилання, обране та історія перегляду;
 *  - без реклами, без платних функцій, чужі налаштування не чіпає.
 */
(function () {
    'use strict';

    if (window.plugin_moi_filmy_ready) return;
    window.plugin_moi_filmy_ready = true;

    var VERSION = '0.25';
    var ARCHIVE = 'https://archive.org';

    function wikiVariants(path, heights) {
        return heights.map(function (h) {
            var q = h >= 2000 ? '4K' : h >= 1400 ? '2K' : h >= 1000 ? 'FHD' : h >= 700 ? 'HD' : h + 'p';
            return {
                title: q + ' · ' + h + 'p · WEBM',
                subtitle: 'Wikimedia Commons · відкритий файл',
                quality: q,
                url: 'https://upload.wikimedia.org/wikipedia/commons/transcoded/' + path + '.' + h + 'p.vp9.webm'
            };
        });
    }

    var OPEN_FILMS = [
        {
            title: 'Big Buck Bunny (2008)', poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Big_buck_bunny_poster_big.jpg?width=400',
            subtitle: 'Мультфільм без слів · CC BY 3.0 · обери якість',
            variants: wikiVariants('c/c0/Big_Buck_Bunny_4K.webm/Big_Buck_Bunny_4K.webm', [2160, 1440, 1080, 720, 480])
        },
        {
            title: 'Sintel (2010)', poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sintel_poster.jpg?width=400',
            subtitle: 'Фентезі, 15 хв · CC BY 3.0 · обери якість',
            variants: wikiVariants('f/f1/Sintel_movie_4K.webm/Sintel_movie_4K.webm', [1440, 1080, 720, 480])
        },
        {
            title: 'Tears of Steel (2012)', poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Tos-poster.png?width=400',
            subtitle: 'Фантастика, 12 хв · CC BY 3.0 · обери якість',
            variants: wikiVariants('1/10/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm/Tears_of_Steel_in_4k_-_Official_Blender_Foundation_release.webm', [1440, 1080, 720, 480])
        },
        {
            title: 'Elephants Dream (2006)',
            subtitle: 'Фантастика, 11 хв · CC BY · обери якість',
            poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/ElephantsDreamPoster.jpg?width=400',
            variants: wikiVariants('a/a2/Elephants_Dream_%282006%29.webm/Elephants_Dream_%282006%29.webm', [1080, 720, 480])
        },
        {
            title: 'Spring (2019)',
            subtitle: 'Фентезі без слів, 8 хв · CC BY 4.0 · обери якість',
            poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Spring2019AlphaPosterBlender.jpg?width=400',
            variants: wikiVariants('a/a5/Spring_-_Blender_Open_Movie.webm/Spring_-_Blender_Open_Movie.webm', [1080, 720, 480])
        },
        {
            title: 'Charge / Заряд (2022)', icon: '🤖',
            subtitle: 'Фантастика, 4 хв · укр. субтитри · CC BY 4.0',
            poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charge-movie_poster.jpg?width=400',
            subtitles: [{ label: 'Українські', url: 'https://commons.wikimedia.org/w/index.php?title=TimedText:Charge_-_Blender_Open_Movie-full_movie.webm.uk.srt&action=raw' }],
            variants: wikiVariants('7/7a/Charge_-_Blender_Open_Movie-full_movie.webm/Charge_-_Blender_Open_Movie-full_movie.webm', [2160, 1440, 1080, 720, 480])
        },
        {
            title: 'SINGULARITY (2026)', icon: '🚀',
            subtitle: 'Фантастика, космос, 7 хв · CC BY 4.0',
            variants: wikiVariants('f/f2/SINGULARITY_-_Blender_Open_Movie-full_movie.webm/SINGULARITY_-_Blender_Open_Movie-full_movie.webm', [1080, 480])
        },
        {
            title: 'Cosmos Laundromat (2015)', icon: '🐑',
            subtitle: 'Фантастика/фентезі, 12 хв · 13+ · CC',
            poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/CosmosLaundromatPoster.jpg?width=400',
            variants: wikiVariants('3/36/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm/Cosmos_Laundromat_-_First_Cycle_-_Official_Blender_Foundation_release.webm', [1080, 720, 480])
        },
        {
            title: 'Sprite Fright (2021)', icon: '🍄',
            subtitle: 'Фентезі-горор комедія, 11 хв · CC BY 4.0',
            poster: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sprite_Fright-movie_poster.jpg?width=400',
            variants: wikiVariants('7/76/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm/Sprite_Fright_-_Blender_Open_Movie-full_movie.webm', [1080, 720, 480])
        },
        {
            title: 'Wing It! (2023)', icon: '🐶',
            subtitle: 'Комедія без слів, 4 хв · CC BY 4.0',
            variants: wikiVariants('3/38/WING_IT%21_-_Blender_Open_Movie-full_movie.webm/WING_IT%21_-_Blender_Open_Movie-full_movie.webm', [1080, 720, 480])
        },
        {
            title: 'Coffee Run (2020)', icon: '☕',
            subtitle: 'Часова петля, 3 хв · CC BY 4.0',
            variants: wikiVariants('3/3f/Coffee_Run_-_Blender_Open_Movie-full_movie.webm/Coffee_Run_-_Blender_Open_Movie-full_movie.webm', [1080, 720, 480])
        },
        {
            title: 'Glass Half (2015)', icon: '🎨',
            subtitle: 'Сюрреалістична комедія, 3 хв · CC BY 4.0',
            variants: wikiVariants('0/02/Glass_Half_-_Blender_Open_Movie-full_movie.webm/Glass_Half_-_Blender_Open_Movie-full_movie.webm', [1080, 480])
        },
        {
            title: 'Hero (2018)', icon: '✏️',
            subtitle: 'Фентезі, 4 хв · CC BY 4.0',
            variants: wikiVariants('a/a9/HERO_-_Blender_Open_Movie-full_movie.webm/HERO_-_Blender_Open_Movie-full_movie.webm', [1080, 480])
        },
        {
            title: 'The Daily Dweebs (2017)', icon: '👾',
            subtitle: 'Комедія, монстрики, 1 хв · CC BY 4.0',
            variants: wikiVariants('b/b2/The_Daily_Dweebs_-_Blender_Open_Movie-full_movie.webm/The_Daily_Dweebs_-_Blender_Open_Movie-full_movie.webm', [2160, 1440, 1080, 720, 480])
        },
        {
            title: 'Caminandes: Gran Dillama (2013)', icon: '🦙',
            subtitle: 'Комедія без слів, 2 хв · CC BY-SA 3.0',
            variants: wikiVariants('7/7c/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm/Caminandes_-_Gran_Dillama_-_Blender_Foundation%27s_new_Open_Movie.webm', [1080, 720, 480])
        }
    ];

    var ARCHIVE_CATS = [
        { title: 'Популярна класика', subtitle: 'Internet Archive · повнометражні', q: 'collection:(feature_films)' },
        { title: 'Архівні фільми', subtitle: 'Internet Archive · Prelinger', q: 'collection:(prelinger)' },
        { title: 'Мультфільми', subtitle: 'Internet Archive · анімація', q: 'collection:(animationandcartoons)' }
    ];

    function noty(text) {
        if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show(text);
    }

    function storageGet(key, fallback) {
        try {
            var value = Lampa.Storage.get(key, fallback);
            return value === undefined || value === null ? fallback : value;
        } catch (e) { return fallback; }
    }

    function storageSet(key, value) {
        try { Lampa.Storage.set(key, value); } catch (e) {}
    }

    function backToContent() {
        if (Lampa.Controller && Lampa.Controller.toggle) Lampa.Controller.toggle('content');
    }

    function showSelect(title, items, onSelect) {
        var oldPanel = document.getElementById('kinosvit-select');
        if (oldPanel) oldPanel.remove();
        var panel = document.createElement('div');
        panel.id = 'kinosvit-select';
        panel.style.cssText = 'position:fixed;top:0;right:0;width:42%;height:100%;background:rgba(20,26,36,0.97);z-index:9999;padding:2em;box-sizing:border-box;overflow-y:auto;color:#fff';
        var html = '<div style="font-size:1.6em;margin-bottom:0.3em">' + title + '</div><div style="opacity:0.6;margin-bottom:1em">← або Назад — закрити</div>';
        items.forEach(function (item, i) {
            html += '<div class="kinosvit-select-item" data-i="' + i + '" style="padding:0.9em 1em;margin-bottom:0.4em;border-radius:0.5em;cursor:pointer">' +
                '<div style="font-size:1.25em">' + (item.icon ? item.icon + ' ' : '') + item.title + '</div>' +
                (item.subtitle ? '<div style="opacity:0.65;margin-top:0.2em">' + item.subtitle + '</div>' : '') + '</div>';
        });
        panel.innerHTML = html;
        document.body.appendChild(panel);
        var index = 0;
        var rows = panel.querySelectorAll('.kinosvit-select-item');
        function paint() {
            rows.forEach(function (row, i) {
                row.style.background = i === index ? '#e53935' : 'rgba(255,255,255,0.06)';
            });
            if (rows[index] && rows[index].scrollIntoView) rows[index].scrollIntoView({ block: 'center' });
        }
        function close() {
            document.removeEventListener('keydown', handler, true);
            panel.remove();
        }
        function choose(i) {
            var item = items[i];
            close();
            if (item) onSelect(item);
        }
        function handler(e) {
            var k = e.keyCode || e.which;
            if (k === 38) { index = Math.max(0, index - 1); paint(); }
            else if (k === 40) { index = Math.min(items.length - 1, index + 1); paint(); }
            else if (k === 13) { choose(index); }
            else if (k === 27 || k === 461 || k === 8 || k === 4 || k === 10009 || k === 37) { close(); backToContent(); }
            else return;
            e.preventDefault();
            e.stopPropagation();
        }
        rows.forEach(function (row, i) {
            row.addEventListener('click', function () { choose(i); });
        });
        document.addEventListener('keydown', handler, true);
        paint();
    }

    function remember(item) {
        var history = storageGet('moi_filmy_history', []);
        if (!Array.isArray(history)) history = [];
        history = history.filter(function (h) { return h.title !== item.title; });
        history.unshift({ title: item.title, subtitle: item.subtitle || '', url: item.url || '', archiveId: item.archiveId || '' });
        storageSet('moi_filmy_history', history.slice(0, 30));
    }

    function playDirect(item) {
        remember(item);
        var obj = { url: item.url, title: item.title };
        if (item.qualities && Object.keys(item.qualities).length) obj.quality = item.qualities;
        if (item.subtitles && item.subtitles.length) obj.subtitles = item.subtitles;
        Lampa.Player.play(obj);
    }

    function qualityLabel(f) {
        var h = Number(f.height || 0);
        if (!h) {
            var m = String(f.name || '').match(/(2160|1440|1080|720|480|360)p/i);
            if (m) h = Number(m[1]);
        }
        if (h >= 2000) return '4K';
        if (h >= 1000) return 'FHD';
        if (h >= 700) return 'HD';
        if (h) return h + 'p';
        return 'Відео';
    }

    function playArchive(item) {
        var ids = item.archiveIds || [item.archiveId];
        noty('Завантажую перелік форматів і якості…');
        var pending = ids.length, collected = [];
        ids.forEach(function (id) {
            $.getJSON(ARCHIVE + '/metadata/' + encodeURIComponent(id))
                .done(function (data) {
                    (data.files || []).forEach(function (f) {
                        if (!/\.(mp4|m4v|mkv|webm)$/i.test(f.name || '')) return;
                        if (Number(f.size || 0) <= 1048576) return;
                        var ext = (String(f.name).match(/\.([a-z0-9]+)$/i) || [])[1] || '';
                        var q = qualityLabel(f);
                        var size = Number(f.size || 0);
                        var sizeTxt = size >= 1073741824
                            ? (size / 1073741824).toFixed(2) + ' ГБ'
                            : Math.round(size / 1048576) + ' МБ';
                        collected.push({
                            title: q + (f.width && f.height ? ' · ' + f.width + '×' + f.height : '') + ' · ' + ext.toUpperCase(),
                            subtitle: sizeTxt + (f.format ? ' · ' + f.format : ''),
                            quality: q,
                            height: Number(f.height || 0),
                            size: size,
                            url: (data.server && data.dir
                                ? 'https://' + data.server + data.dir + '/' + String(f.name).split('/').map(encodeURIComponent).join('/')
                                : ARCHIVE + '/download/' + encodeURIComponent(id) + '/' + String(f.name).split('/').map(encodeURIComponent).join('/'))
                        });
                    });
                })
                .always(function () {
                    if (--pending > 0) return;
                    if (!collected.length) { noty('Для цього фільму немає відеофайлу'); return; }
                    collected.sort(function (a, b) {
                        return (b.height - a.height) || (b.size - a.size);
                    });
                    var qualities = {};
                    collected.forEach(function (c) {
                        if (!qualities[c.quality]) qualities[c.quality] = c.url;
                    });
                    showSelect(item.title + ' · формат і якість', collected.slice(0, 12), function (file) {
                        playDirect({ title: item.title, subtitle: item.subtitle, url: file.url, archiveId: item.archiveId || ids[0], qualities: qualities });
                    });
                });
        });
    }


    function playMagnet(item) {
        var server = String(storageGet('kinosvit_torrserver', '') || 'http://127.0.0.1:8090').trim().replace(/\/$/, '');
        var m = String(item.url).match(/btih:([a-z0-9]+)/i);
        var hash = m ? m[1] : '';
        if (!hash) { noty('Не бачу хешу в magnet-посиланні'); return; }
        noty('Передаю торент у TorrServer…');
        $.ajax({
            url: server + '/torrents', method: 'POST', contentType: 'application/json',
            data: JSON.stringify({ action: 'add', link: item.url, title: item.title, save_to_db: false })
        }).always(function () {
            playDirect({ title: item.title, subtitle: item.subtitle,
                url: server + '/stream/film?link=' + hash + '&index=1&play' });
        });
    }

    function play(item) {
        if (item.variants && item.variants.length) {
            var qualities = {};
            item.variants.forEach(function (v) { if (!qualities[v.quality]) qualities[v.quality] = v.url; });
            showSelect(item.title + ' · формат і якість', item.variants, function (file) {
                playDirect({ title: item.title, subtitle: item.subtitle, url: file.url, qualities: qualities, subtitles: item.subtitles });
            });
        }
        else if ((item.archiveId || item.archiveIds) && !item.url) playArchive(item);
        else if (item.url && /^magnet:/i.test(item.url)) playMagnet(item);
        else if (item.url) playDirect(item);
    }

    function toggleFav(item) {
        var favs = storageGet('moi_filmy_favs', []);
        if (!Array.isArray(favs)) favs = [];
        var exists = favs.some(function (f) { return f.title === item.title; });
        if (exists) {
            favs = favs.filter(function (f) { return f.title !== item.title; });
            noty('Прибрано з обраного: ' + item.title);
        } else {
            favs.unshift({ title: item.title, subtitle: item.subtitle || '', url: item.url || '', archiveId: item.archiveId || '' });
            noty('Додано в обране: ' + item.title);
        }
        storageSet('moi_filmy_favs', favs.slice(0, 100));
    }

    function filmMenu(item) {
        showSelect(item.title, [
            { title: '▶ Дивитися', subtitle: item.subtitle || '', action: 'play' },
            { title: '★ В обране / прибрати з обраного', action: 'fav' }
        ], function (choice) {
            if (choice.action === 'play') play(item);
            else toggleFav(item);
        });
    }

    function showFilms(title, items, emptyText) {
        if (!items.length) { noty(emptyText); return; }
        showSelect(title, items, filmMenu);
    }

    function archiveList(cat) {
        noty('Завантажую каталог…');
        var url = ARCHIVE + '/advancedsearch.php?q=' + encodeURIComponent(cat.q + ' AND mediatype:(movies)') +
            '&fl[]=identifier&fl[]=title&fl[]=year&sort[]=downloads+desc&rows=40&page=1&output=json';
        $.getJSON(url)
            .done(function (data) {
                var docs = (data.response && data.response.docs) || [];
                var items = docs.map(function (doc) {
                    return {
                        title: doc.title || doc.identifier,
                        subtitle: (doc.year ? doc.year + ' · ' : '') + 'Internet Archive',
                        archiveId: doc.identifier
                    };
                });
                showFilms(cat.title, items, 'Каталог порожній');
            })
            .fail(function () { noty('Не вдалося завантажити каталог Internet Archive'); });
    }

    function myLinks() {
        var text = storageGet('moi_filmy_my_links', '') || '';
        var items = [];
        String(text).split('\n').forEach(function (line) {
            var parts = line.split('|');
            if (parts.length < 2) return;
            var name = parts[0].trim();
            var url = parts[1].trim();
            var quality = (parts[2] || '').trim();
            if (!name || (url.indexOf('http') !== 0 && url.toLowerCase().indexOf('magnet:') !== 0)) return;
            items.push({ title: name, subtitle: quality ? quality + ' · моє посилання' : 'моє посилання', url: url });
        });
        return items;
    }

    function qualityOf(text) {
        var t = String(text || '').toUpperCase();
        if (t.indexOf('2160') >= 0 || t.indexOf('4K') >= 0 || t.indexOf('UHD') >= 0) return '4K';
        if (t.indexOf('1080') >= 0 || t.indexOf('FHD') >= 0) return 'FHD';
        if (t.indexOf('720') >= 0 || /(^|[^0-9])HD([^0-9]|$)/.test(t)) return 'HD';
        return '';
    }

    function parseM3u(text) {
        var items = [];
        var name = '';
        var group = '';
        String(text).split('\n').forEach(function (line) {
            line = line.trim();
            if (line.indexOf('#EXTINF') === 0) {
                var groupMatch = line.match(/group-title="([^"]*)"/i);
                group = groupMatch ? groupMatch[1] : '';
                var comma = line.lastIndexOf(',');
                name = comma >= 0 ? line.slice(comma + 1).trim() : 'Без назви';
            } else if (line && line.indexOf('#') !== 0 && name) {
                var quality = qualityOf(name + ' ' + group);
                items.push({
                    title: name,
                    subtitle: [quality, group].filter(Boolean).join(' · '),
                    url: line,
                    quality: quality
                });
                name = '';
                group = '';
            }
        });
        return items;
    }

    function myPlaylist() {
        var url = String(storageGet('moi_filmy_m3u_url', '') || '').trim();
        if (!url) {
            noty('Спершу впиши адресу свого M3U: Налаштування → Kinosvit');
            return;
        }
        noty('Завантажую плейлист…');
        $.ajax({ url: url, dataType: 'text', timeout: 20000 })
            .done(function (text) {
                var items = parseM3u(text);
                if (!items.length) { noty('У плейлисті нічого не знайдено'); return; }
                showSelect('Мій плейлист · ' + items.length + ' записів', [
                    { title: 'Всі', subtitle: items.length + ' записів', quality: '' },
                    { title: 'Тільки 4K', quality: '4K' },
                    { title: 'Тільки FHD', quality: 'FHD' },
                    { title: 'Тільки HD', quality: 'HD' }
                ], function (filter) {
                    var list = filter.quality
                        ? items.filter(function (i) { return i.quality === filter.quality; })
                        : items;
                    showFilms('Мій плейлист' + (filter.quality ? ' · ' + filter.quality : ''),
                        list.slice(0, 300), 'Записів такої якості немає');
                });
            })
            .fail(function () { noty('Не вдалося завантажити плейлист. Перевір адресу в налаштуваннях'); });
    }

    function openMain() {
        showSelect('Kinosvit · v' + VERSION, [
            { icon: '🎞', title: 'Класика онлайн', subtitle: 'Internet Archive · безкоштовно', action: 'archive' },
            { title: 'Відкриті фільми', subtitle: 'Blender Foundation · Creative Commons', action: 'open' },
            { icon: '📺', title: 'Мій плейлист', subtitle: 'Твій M3U · фільтр 4K / FHD / HD', action: 'playlist' },
            { icon: '🔗', title: 'Мої посилання', subtitle: 'Додані тобою вручну', action: 'mine' },
            { icon: '★', title: 'Обране', action: 'favs' },
            { icon: '🕘', title: 'Історія перегляду', action: 'history' }
        ], function (item) {
            if (item.action === 'archive') {
                showSelect('Класика онлайн', ARCHIVE_CATS, archiveList);
            } else if (item.action === 'open') {
                showFilms('Відкриті фільми', OPEN_FILMS, 'Список порожній');
            } else if (item.action === 'playlist') {
                myPlaylist();
            } else if (item.action === 'mine') {
                showFilms('Мої посилання', myLinks(), 'Поки порожньо: Налаштування → Kinosvit');
            } else if (item.action === 'favs') {
                var favs = storageGet('moi_filmy_favs', []);
                showFilms('Обране', Array.isArray(favs) ? favs : [], 'В обраному поки порожньо');
            } else if (item.action === 'history') {
                var history = storageGet('moi_filmy_history', []);
                showFilms('Історія перегляду', Array.isArray(history) ? history : [], 'Історія порожня');
            }
        });
    }


    var LOGO = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="2.5" y="6" width="19" height="13" rx="2.5" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M2.5 10h19" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M7 6l2.5 4M12 6l2.5 4M17 6l2.5 4" stroke="currentColor" stroke-width="2"/>' +
        '<path d="M10.2 12.6v4.3l3.8-2.15-3.8-2.15z" fill="currentColor"/></svg>';

    function editText(title, key, doneText) {
        if (!Lampa.Input || !Lampa.Input.edit) { noty('Введення тексту недоступне в цій збірці'); return; }
        Lampa.Input.edit({
            title: title,
            value: String(storageGet(key, '') || ''),
            free: true,
            nosave: true
        }, function (value) {
            storageSet(key, String(value || '').trim());
            noty(doneText);
            try { Lampa.Controller.toggle('settings'); } catch (e) {}
        });
    }

    function addSettings() {
        if (!Lampa.SettingsApi || !Lampa.SettingsApi.addComponent) return;
        try {
            Lampa.SettingsApi.addComponent({ component: 'kinosvit', name: 'Kinosvit', icon: LOGO });
            Lampa.SettingsApi.addParam({
                component: 'kinosvit',
                param: { name: 'kinosvit_edit_m3u', type: 'button', default: '' },
                field: {
                    name: 'Адреса мого M3U-плейлиста',
                    description: 'Натисни, щоб вписати або змінити адресу (.m3u / .m3u8)'
                },
                onChange: function () {
                    editText('Адреса M3U-плейлиста', 'moi_filmy_m3u_url', 'Адресу плейлиста збережено');
                }
            });
            Lampa.SettingsApi.addParam({
                component: 'kinosvit',
                param: { name: 'kinosvit_edit_links', type: 'button', default: '' },
                field: {
                    name: 'Мої посилання на фільми',
                    description: 'Натисни, щоб вписати: Назва | https://.../film.mp4 або magnet:?xt=... | FHD'
                },
                onChange: function () {
                    editText('Мої посилання', 'moi_filmy_my_links', 'Посилання збережено');
                }
            });
            Lampa.SettingsApi.addParam({
                component: 'kinosvit',
                param: { name: 'kinosvit_edit_torr', type: 'button', default: '' },
                field: {
                    name: 'Адреса TorrServer',
                    description: 'Для magnet-посилань, наприклад http://127.0.0.1:8090'
                },
                onChange: function () {
                    editText('Адреса TorrServer', 'kinosvit_torrserver', 'Адресу TorrServer збережено');
                }
            });
        } catch (e) {}
    }


    function normTitle(t) {
        return String(t || '').toLowerCase().replace(/[^a-zа-яіїєґ0-9]+/gi, ' ').trim();
    }

    function titleMatches(itemTitle, movie) {
        var a = normTitle(itemTitle);
        if (!a) return false;
        var names = [movie.title, movie.name, movie.original_title, movie.original_name];
        return names.some(function (n) {
            var b = normTitle(n);
            return b && (a.indexOf(b) >= 0 || b.indexOf(a) >= 0);
        });
    }

    function searchInKinosvit(movie) {
        var found = [];
        OPEN_FILMS.forEach(function (f) { if (titleMatches(f.title, movie)) found.push(f); });
        myLinks().forEach(function (f) { if (titleMatches(f.title, movie)) found.push(f); });
        var url = String(storageGet('moi_filmy_m3u_url', '') || '').trim();
        function finish() {
            if (found.length) {
                showSelect('Kinosvit · ' + (movie.title || movie.name || ''), found, filmMenu);
            } else {
                showSelect('Kinosvit', [
                    { title: 'У твоїх джерелах цього фільму поки немає', subtitle: 'Додай посилання або плейлист у налаштуваннях Kinosvit', action: 'none' },
                    { title: 'Відкрити Kinosvit', action: 'main' }
                ], function (c) { if (c.action === 'main') openMain(); });
            }
        }
        if (!url) { finish(); return; }
        noty('Kinosvit шукає у твоєму плейлисті…');
        $.ajax({ url: url, dataType: 'text', timeout: 20000 })
            .done(function (text) {
                parseM3u(text).forEach(function (f) { if (titleMatches(f.title, movie)) found.push(f); });
            })
            .always(finish);
    }

    function addCardButton() {
        if (!window.$) return;
        function tryAdd(movie) {
            var containers = $('.full-start__buttons, .full-start-new__buttons, .full__buttons');
            if (!containers.length) return false;
            var buttons = containers.first();
            if (buttons.find('.kinosvit-card-button').length) return true;
            var btn = $('<div class="full-start__button selector kinosvit-card-button" style="display:flex;align-items:center;gap:0.6em">' +
                '<span style="display:inline-flex;width:1.6em;height:1.6em">' + LOGO + '</span><span>Kinosvit</span></div>');
            btn.find('svg').attr({ width: '100%', height: '100%' });
            btn.on('hover:enter', function () { searchInKinosvit(movie || {}); });
            buttons.append(btn);
            return true;
        }
        if (Lampa.Listener) {
            Lampa.Listener.follow('full', function (e) {
                if (e.type !== 'complite' && e.type !== 'complete') return;
                var movie = (e.data && e.data.movie) || {};
                var tries = 0;
                var timer = setInterval(function () {
                    if (tryAdd(movie) || ++tries > 20) clearInterval(timer);
                }, 300);
            });
        }
    }


    function cardHtml(item) {
        var poster = item.poster
            ? '<img src="' + item.poster + '" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.style.display=\'none\'">'
            :  '<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.4em;padding:0.5em;text-align:center;box-sizing:border-box"><div style="font-size:3em">' + (item.icon || '🎬') + '</div><div style="font-size:1.15em">' + item.title + '</div></div>';
        return '<div class="kinosvit-card selector" style="flex:0 0 13%;max-width:13%;margin:0 0.7% 1.2em;cursor:pointer;box-sizing:border-box">' +
            '<div style="width:100%;aspect-ratio:2/3;position:relative;border-radius:0.7em;overflow:hidden;background:linear-gradient(160deg,#234,#112)">' + poster + '</div>' +
            '<div style="margin-top:0.45em;font-size:1em;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + item.title + '</div>' +
            '<div style="opacity:0.65;font-size:0.85em;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + (item.subtitle || '') + '</div></div>';
    }

    function addComponent() {
        if (!Lampa.Component || !Lampa.Component.add) return false;
        function KinosvitComponent(object) {
            var html = $('<div style="padding:0.8em 2em 3em;height:100%;overflow-y:auto;box-sizing:border-box"></div>');
            this.create = function () {
                html.append('<div style="font-size:1.3em;margin:0.8em 0 0.2em">Відкриті фільми · 4K / FHD</div>');
                var row1 = $('<div style="display:flex;flex-wrap:wrap"></div>');
                OPEN_FILMS.forEach(function (item) {
                    var card = $(cardHtml(item));
                    card.on('hover:enter', function () { filmMenu(item); });
                    row1.append(card);
                });
                html.append(row1);
                html.append('<div style="font-size:1.3em;margin:1em 0 0.2em">Розділи</div>');
                var row2 = $('<div style="display:flex;flex-wrap:wrap"></div>');
                [
                    { icon: '🎞', title: 'Класика онлайн', subtitle: 'Internet Archive', action: 'archive' },
                    { icon: '📺', title: 'Мій плейлист', subtitle: 'Твій M3U · 4K / FHD / HD', action: 'playlist' },
                    { icon: '🔗', title: 'Мої посилання', subtitle: 'Додані тобою', action: 'mine' },
                    { icon: '★', title: 'Обране', subtitle: '', action: 'favs' },
                    { icon: '🕘', title: 'Історія перегляду', subtitle: '', action: 'history' }
                ].forEach(function (item) {
                    var card = $(cardHtml(item));
                    card.on('hover:enter', function () {
                        if (item.action === 'archive') showSelect('Класика онлайн', ARCHIVE_CATS, archiveList);
                        else if (item.action === 'playlist') myPlaylist();
                        else if (item.action === 'mine') showFilms('Мої посилання', myLinks(), 'Поки порожньо: Налаштування → Kinosvit');
                        else if (item.action === 'favs') showFilms('Обране', storageGet('moi_filmy_favs', []), 'В обраному поки порожньо');
                        else showFilms('Історія перегляду', storageGet('moi_filmy_history', []), 'Історія порожня');
                    });
                    row2.append(card);
                });
                html.append(row2);
                return html;
            };
            var focusIndex = 0;
            var keyHandler = null;
            function cards() { return html.find('.kinosvit-card'); }
            function setFocus(i) {
                var list = cards();
                if (!list.length) return;
                focusIndex = Math.max(0, Math.min(i, list.length - 1));
                list.removeClass('focus kinosvit-focused');
                var el = list.eq(focusIndex);
                el.addClass('focus kinosvit-focused');
                if (el[0] && el[0].scrollIntoView) el[0].scrollIntoView({ block: 'center' });
            }
            function moveFocus(dir) {
                var perRow = 7;
                if (dir === 'left') setFocus(focusIndex - 1);
                else if (dir === 'right') setFocus(focusIndex + 1);
                else if (dir === 'up') setFocus(focusIndex - perRow);
                else if (dir === 'down') setFocus(focusIndex + perRow);
            }
            this.start = function () {
                if (!document.getElementById('kinosvit-focus-style')) {
                    var st = document.createElement('style');
                    st.id = 'kinosvit-focus-style';
                    st.textContent = '.kinosvit-card.kinosvit-focused{outline:0.25em solid #e53935;outline-offset:0.15em;border-radius:0.7em}';
                    document.head.appendChild(st);
                }
                setTimeout(function () { setFocus(0); }, 100);
                keyHandler = function (e) {
                    if (document.getElementById('kinosvit-select')) return;
                    var k = e.keyCode || e.which;
                    if (k === 37) { moveFocus('left'); e.preventDefault(); }
                    else if (k === 39) { moveFocus('right'); e.preventDefault(); }
                    else if (k === 38) { moveFocus('up'); e.preventDefault(); }
                    else if (k === 40) { moveFocus('down'); e.preventDefault(); }
                    else if (k === 13) { cards().eq(focusIndex).trigger('hover:enter'); e.preventDefault(); }
                };
                document.addEventListener('keydown', keyHandler, true);
                try {
                    Lampa.Controller.add('content', {
                        toggle: function () {
                            try { Lampa.Controller.collectionSet(html); Lampa.Controller.collectionFocus(false, html); } catch (e) {}
                            setFocus(focusIndex);
                        },
                        left: function () { moveFocus('left'); },
                        right: function () { moveFocus('right'); },
                        up: function () { moveFocus('up'); },
                        down: function () { moveFocus('down'); },
                        back: function () { Lampa.Activity.backward(); }
                    });
                    Lampa.Controller.toggle('content');
                } catch (e) {}
            };
            this.pause = function () {};
            this.stop = function () {};
            this.render = function () { return html; };
            this.destroy = function () { if (keyHandler) document.removeEventListener('keydown', keyHandler, true); html.remove(); };
        }
        Lampa.Component.add('kinosvit', KinosvitComponent);
        return true;
    }

    function openScreen() {
        try {
            if (addComponent() && Lampa.Activity && Lampa.Activity.push) {
                Lampa.Activity.push({ url: '', title: 'Kinosvit', component: 'kinosvit', page: 1 });
                return;
            }
        } catch (e) {}
        openMain();
    }

    function startPlugin() {
        if (!window.Lampa) return;
        try {
            if (Lampa.Manifest) {
                Lampa.Manifest.plugins = {
                    type: 'video',
                    version: VERSION,
                    name: 'Kinosvit',
                    description: 'Класика онлайн, власний плейлист і посилання. Без реклами.',
                    component: 'kinosvit'
                };
            }
        } catch (e) {}

        addSettings();
        addCardButton();

        if (Lampa.Menu && Lampa.Menu.addButton) {
            Lampa.Menu.addButton(LOGO, 'Kinosvit', openScreen);
        } else if (window.$) {
            var btn = $('<li class="menu__item selector"><div class="menu__text">Kinosvit</div></li>');
            btn.on('hover:enter', openScreen);
            $('.menu .menu__list').eq(0).append(btn);
        }
    }

    if (window.appready) startPlugin();
    else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (e) {
            if (e.type === 'ready') startPlugin();
        });
    }
})();
