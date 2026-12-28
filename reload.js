/*
 * Перезавантаження — особистий плагін для Lampa, версія 1.1
 * Кнопка «Перезавантажити» в головному меню: повністю перезавантажує Lampa,
 * щоб підхопити оновлення плагінів без виходу із застосунку.
 */
(function () {
    'use strict';

    if (window.plugin_reload_ready) return;
    window.plugin_reload_ready = true;

    var VERSION = '1.1';
    var ICON = '<svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M20 12a8 8 0 1 1-2.34-5.66" stroke="#e53935" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M20 3v4h-4" stroke="#e53935" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    function reload() {
        if (window.Lampa && Lampa.Noty && Lampa.Noty.show) Lampa.Noty.show('Перезавантажую Lampa…');
        setTimeout(function () { window.location.reload(); }, 300);
    }

    function ask() {
        if (window.Lampa && Lampa.Select && Lampa.Select.show) {
            Lampa.Select.show({
                title: 'Перезавантажити Lampa?',
                items: [
                    { title: '⟳ Так, перезавантажити', action: 'yes' },
                    { title: 'Скасувати', action: 'no' }
                ],
                onSelect: function (item) {
                    Lampa.Select.close();
                    if (item && item.action === 'yes') reload();
                },
                onBack: function () {
                    if (Lampa.Controller && Lampa.Controller.toggle) Lampa.Controller.toggle('content');
                }
            });
        } else reload();
    }

    function startPlugin() {
        if (!window.Lampa) return;
        try {
            if (Lampa.Manifest) {
                Lampa.Manifest.plugins = {
                    type: 'other',
                    version: VERSION,
                    name: 'Перезавантаження',
                    description: 'Кнопка перезавантаження Lampa в головному меню.',
                    component: 'reload'
                };
            }
        } catch (e) {}

        if (Lampa.Menu && Lampa.Menu.addButton) {
            Lampa.Menu.addButton(ICON, 'Перезавантажити', ask);
        } else if (window.$) {
            var btn = $('<li class="menu__item selector"><div class="menu__text" style="color:#e53935">Перезавантажити</div></li>');
            btn.on('hover:enter', ask);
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
