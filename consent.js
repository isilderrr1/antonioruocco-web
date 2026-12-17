/*
 * consent.js - antonioruocco.com
 * Google Analytics viene caricato SOLO dopo il consenso esplicito del visitatore.
 * Prima della scelta non parte nessuna richiesta verso Google e non viene scritto nessun cookie di analytics.
 * La scelta resta salvata nel browser (localStorage) per circa 6 mesi, poi viene richiesta di nuovo.
 * Su privacy.html il pulsante "cambia scelta" richiama window.arConsent.reset().
 */
(function () {
    'use strict';

    var GA_ID = 'G-9JXHKYVNES';
    var KEY = 'ar_consent_v1';
    var MAX_AGE = 1000 * 60 * 60 * 24 * 182;

    var TEXT = {
        en: {
            msg: 'This site uses Google Analytics cookies, only if you agree, to measure visits. You can change your choice at any time.',
            accept: 'ACCEPT', reject: 'REJECT', more: 'Privacy & cookies'
        },
        it: {
            msg: 'Questo sito usa i cookie di Google Analytics, solo se acconsenti, per misurare le visite. Puoi cambiare la tua scelta in qualsiasi momento.',
            accept: 'ACCETTA', reject: 'RIFIUTA', more: 'Privacy e cookie'
        },
        es: {
            msg: 'Este sitio usa cookies de Google Analytics, solo si lo aceptas, para medir las visitas. Puedes cambiar tu elección en cualquier momento.',
            accept: 'ACEPTAR', reject: 'RECHAZAR', more: 'Privacidad y cookies'
        }
    };

    function lang() {
        var l = (navigator.language || 'en').slice(0, 2).toLowerCase();
        return TEXT[l] ? l : 'en';
    }

    function read() {
        try {
            var v = JSON.parse(localStorage.getItem(KEY));
            if (v && (v.c === 'granted' || v.c === 'denied') && (Date.now() - v.t) < MAX_AGE) return v.c;
        } catch (e) { /* storage non disponibile: si richiede la scelta */ }
        return null;
    }

    function save(choice) {
        try { localStorage.setItem(KEY, JSON.stringify({ c: choice, t: Date.now() })); } catch (e) { /* ignora */ }
    }

    // Cancella i cookie _ga* eventualmente rimasti da un consenso precedente
    function clearGACookies() {
        var host = location.hostname;
        var parts = host.split('.');
        var domains = ['', host, '.' + host];
        if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (name.indexOf('_ga') !== 0) return;
            domains.forEach(function (d) {
                document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
            });
        });
    }

    var gaLoaded = false;
    function loadGA() {
        if (gaLoaded) return;
        gaLoaded = true;
        window.dataLayer = window.dataLayer || [];
        window.gtag = function () { window.dataLayer.push(arguments); };
        window.gtag('js', new Date());
        window.gtag('config', GA_ID);
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(s);
    }

    var CSS = [
        '#ar-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:100000;max-width:760px;margin:0 auto;',
        'background:rgba(5,5,5,.97);border:1px solid #00ff41;box-shadow:0 0 24px rgba(0,255,65,.15);',
        'font-family:"Fira Code","Courier New",monospace;color:#bbb;padding:16px 18px;display:flex;gap:16px;align-items:center}',
        '#ar-consent p{margin:0;font-size:.8rem;line-height:1.55;flex:1}',
        '#ar-consent .ar-tag{color:#00ff41;font-weight:bold;margin-right:6px}',
        '#ar-consent a{color:#00d4ff;text-decoration:underline}',
        '#ar-consent .ar-btns{display:flex;gap:10px;flex-shrink:0}',
        '#ar-consent button{font-family:inherit;font-size:.75rem;font-weight:bold;letter-spacing:1px;cursor:pointer;',
        'background:transparent;color:#00ff41;border:1px solid #00ff41;padding:9px 16px;transition:.2s}',
        '#ar-consent button:hover,#ar-consent button:focus-visible{background:#00ff41;color:#000;outline:none}',
        '@media (max-width:600px){#ar-consent{flex-direction:column;align-items:stretch}#ar-consent .ar-btns button{flex:1}}'
    ].join('');

    function closeBanner() {
        var b = document.getElementById('ar-consent');
        if (b) b.parentNode.removeChild(b);
    }

    function decide(choice) {
        save(choice);
        closeBanner();
        if (choice === 'granted') loadGA(); else clearGACookies();
    }

    function showBanner() {
        if (document.getElementById('ar-consent')) return;
        var t = TEXT[lang()];

        var style = document.createElement('style');
        style.textContent = CSS;
        document.head.appendChild(style);

        var box = document.createElement('div');
        box.id = 'ar-consent';
        box.setAttribute('role', 'dialog');
        box.setAttribute('aria-label', t.more);

        var p = document.createElement('p');
        var tag = document.createElement('span');
        tag.className = 'ar-tag';
        tag.textContent = '[COOKIES]';
        p.appendChild(tag);
        p.appendChild(document.createTextNode(t.msg + ' '));
        var a = document.createElement('a');
        a.href = 'privacy.html';
        a.textContent = t.more;
        p.appendChild(a);

        var btns = document.createElement('div');
        btns.className = 'ar-btns';
        var reject = document.createElement('button');
        reject.type = 'button';
        reject.textContent = t.reject;
        reject.addEventListener('click', function () { decide('denied'); });
        var accept = document.createElement('button');
        accept.type = 'button';
        accept.textContent = t.accept;
        accept.addEventListener('click', function () { decide('granted'); });
        btns.appendChild(reject);
        btns.appendChild(accept);

        box.appendChild(p);
        box.appendChild(btns);
        document.body.appendChild(box);
    }

    window.arConsent = {
        status: read,
        reset: function () {
            try { localStorage.removeItem(KEY); } catch (e) { /* ignora */ }
            clearGACookies();
            location.reload();
        }
    };

    var current = read();
    if (current === 'granted') {
        loadGA();
    } else if (current === null) {
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showBanner);
        else showBanner();
    }
})();
