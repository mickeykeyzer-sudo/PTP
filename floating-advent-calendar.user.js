// ==UserScript==
// @name         Floating Advent Calendar (Multi-Site)
// @namespace    local.floating-advent-calendar
// @version      1.1.2
// @author       MickeyZer
// @description  Add a hanging gift ornament that links to the site's Christmas event.
// @match        https://aither.cc/*
// @match        https://anthelion.me/*
// @match        https://alxdria.org/*
// @match        https://beyond-hd.me/*
// @match        https://bj-share.info/*
// @match        https://blutopia.cc/*
// @match        https://broadcasthe.net/*
// @match        https://canal-street.org/*
// @match        https://clearjav.com/*
// @match        https://cinematik.net/*
// @match        https://c411.org/*
// @match        https://darkpeers.org/*
// @match        https://dreadvault.org/*
// @match        https://funsharing.net/*
// @match        https://fileiplay.org/*
// @match        https://finelite.org/*
// @match        https://gemini-tracker.org/*
// @match        https://generation-free.org/*
// @match        https://www.happyfappy.net/*
// @match        https://hdbits.org/*
// @match        https://hdzero.org/*
// @match        https://hellenic-hd.cc/*
// @match        https://huntorrent.org/*
// @match        https://homiehelpdesk.net/*
// @match        https://infire.si/*
// @match        https://infinityhd.net/*
// @match        https://itatorrents.xyz/*
// @match        https://madsrevolution.net/*
// @match        https://majomparade.eu/*
// @match        https://mese-vilag.net/*
// @match        https://pt.keepfrds.com/*
// @match        https://krazyzone.net/*
// @match        https://lst.gg/*
// @match        https://luminarr.me/*
// @match        https://nordicbytes.org/*
// @match        https://nordicq.org/*
// @match        https://oldtoons.world/*
// @match        https://onlyencodes.cc/*
// @match        https://orpheus.network/*
// @match        https://passthepopcorn.me/*
// @match        https://pixelhd.me/*
// @match        https://portugas.org/*
// @match        https://punck-tracker.net/*
// @match        https://rastastugan.org/*
// @match        https://reelflix.cc/*
// @match        https://retro-movies.club/*
// @match        https://retrotoon.world/*
// @match        https://rocket-hd.cc/*
// @match        https://seedpool.org/*
// @match        https://shareisland.org/*
// @match        https://theldu.to/*
// @match        https://tracker.teamflix.cc/*
// @match        https://tfa.tf/*
// @match        https://torrentmasters.org/*
// @match        https://www.torrenthr.org/*
// @match        https://yu-scene.net/*
// @match        https://znth.cx/*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // Choose 'top-right' or 'bottom-right'.
    const PLACEMENT = 'top-right';

    const { origin, pathname } = location;
    const homePaths = ['/', '/index.php', '/home', '/home/'];
    if (!homePaths.includes(pathname)) return;

    const calendarPaths = {
        'https://aither.cc': '/events/6',
        'https://anthelion.me': '/stats.php?action=advent',
        'https://alxdria.org': '/advent-calendar',
        'https://beyond-hd.me': '/forum/topics/1.15812',
        'https://bj-share.info': '/diversao.php?action=natal',
        'https://blutopia.cc': '/giveaways/6',
        'https://broadcasthe.net': '/advent.php',
        'https://canal-street.org': '/',
        'https://clearjav.com': '/events/9',
        'https://cinematik.net': '/giveaways/2',
        'https://c411.org': '/community/noel/calendrier',
        'https://darkpeers.org': '/events/3',
        'https://dreadvault.org': '/events/4',
        'https://funsharing.net': '/advent_calendar.php',
        'https://fileiplay.org': '/advent/christmas-2026',
        'https://finelite.org': '/christmas.php',
        'https://gemini-tracker.org': '/events/2',
        'https://generation-free.org': '/christmas-calendar',
        'https://www.happyfappy.net': '/events.php?id=5',
        'https://hdbits.org': '/christmas',
        'https://hdzero.org': '/events/1',
        'https://hellenic-hd.cc': '/events/2',
        'https://huntorrent.org': '/advent',
        'https://homiehelpdesk.net': '/giveaways/11',
        'https://infire.si': '/advent.php',
        'https://infinityhd.net': '/events/4',
        'https://itatorrents.xyz': '/events/2',
        'https://madsrevolution.net': '/adventskalender.php',
        'https://majomparade.eu': '/adventijatek',
        'https://mese-vilag.net': '/adventinaptar.php',
        'https://pt.keepfrds.com': '/christmas.php',
        'https://krazyzone.net': '/kz_event.php',
        'https://lst.gg': '/pages/advent',
        'https://luminarr.me': '/giveaways/3',
        'https://nordicbytes.org': '/games/calendar',
        'https://nordicq.org': '/events/1',
        'https://oldtoons.world': '/events/13',
        'https://onlyencodes.cc': '/events/21',
        'https://orpheus.network': '/gift.php',
        'https://passthepopcorn.me': '/advent.php',
        'https://pixelhd.me': '/',
        'https://portugas.org': '/events/8',
        'https://punck-tracker.net': '/adventinaptar.php',
        'https://rastastugan.org': '/events/3',
        'https://reelflix.cc': '/events/2',
        'https://retro-movies.club': '/events/8',
        'https://retrotoon.world': '/advent.php',
        'https://rocket-hd.cc': '/calendars/3',
        'https://seedpool.org': '/events/11',
        'https://shareisland.org': '/events/2',
        'https://theldu.to': '/events/1',
        'https://tracker.teamflix.cc': '/avent',
        'https://tfa.tf': '/advent.php',
        'https://torrentmasters.org': '/advent/',
        'https://www.torrenthr.org': '/events/1',
        'https://yu-scene.net': '/events/10',
        'https://znth.cx': '/events/7',
    };
    const calendarPath = calendarPaths[origin];
    if (!calendarPath) return;

    const widgetId = 'floating-advent-calendar';
    const ptpCountdownId = 'ptp-advent-calendar';
    const onPtpCountdownPage = origin === 'https://passthepopcorn.me'
        && (pathname === '/' || pathname === '/index.php');
    if (document.getElementById(widgetId)
        || (onPtpCountdownPage && document.getElementById(ptpCountdownId))) return;

    const host = document.createElement('floating-advent-calendar');
    host.id = widgetId;
    host.setAttribute('data-placement', PLACEMENT);
    const shadow = host.attachShadow({ mode: 'open' });

    const styles = `
        :host {
            all: initial;
            --bauble-top: 190px;
            --hanger-offset: 20px;
            --strand-rise: 50px;
            --strand-sag: 8px;
            --right-inset: max(12px, env(safe-area-inset-right));
            --bottom-inset: max(12px, env(safe-area-inset-bottom));
            --viewport-height: 100vh;
            --bauble-size: clamp(112px,
                calc(var(--viewport-height) - var(--bauble-top) - var(--bottom-inset)), 156px);
            position: fixed;
            top: clamp(0px, calc(var(--viewport-height) - var(--bauble-size) - var(--bottom-inset)), var(--bauble-top));
            right: var(--right-inset);
            z-index: 10000;
            display: block;
        }

        @supports (height: 100dvh) {
            :host { --viewport-height: 100dvh; }
        }

        :host([data-placement="bottom-right"]) {
            top: auto;
            bottom: var(--bottom-inset);
        }

        .lights {
            position: absolute;
            inset: auto 0 calc(100% + var(--strand-rise) - var(--strand-sag));
            height: var(--strand-sag);
            pointer-events: none;
        }

        .lights::before {
            content: '';
            position: absolute;
            inset: 0 calc(-1 * var(--right-inset)) 0 -8px;
            border-bottom: 2px solid #8d7754;
            border-radius: 0 0 50% 50% / 0 0 100% 100%;
            filter: drop-shadow(0 1px 1px #25160b90);
        }

        .lights::after {
            content: '';
            position: absolute;
            top: calc(100% - 1px);
            left: calc(50% - .5px);
            width: 1px;
            height: calc(var(--strand-rise) - var(--strand-sag) - var(--hanger-offset) + 1px);
            background: linear-gradient(#ae8b54, #ffe8af);
            filter: drop-shadow(0 0 1px #39230dbe);
        }

        .bulb {
            position: absolute;
            top: var(--dip);
            left: var(--socket);
            width: 7px;
            height: 10px;
            border-radius: 48% 48% 55% 55% / 40% 40% 65% 65%;
            background: radial-gradient(ellipse at 32% 28%, #fff9 0, transparent 60%), currentColor;
            box-shadow: 0 1px 5px currentColor;
            transform: translateX(-50%) rotate(var(--tilt));
            transform-origin: center top;
        }

        .bulb::before {
            content: '';
            position: absolute;
            top: -3px;
            left: 1px;
            width: 5px;
            height: 4px;
            border-radius: 2px 2px 1px 1px;
            background: #5d4a36;
        }

        .bulb:nth-child(1) { --socket: 4%; --dip: 4px; --tilt: 14deg; color: #f9919d; }
        .bulb:nth-child(2) { --socket: 21%; --dip: 7px; --tilt: 9deg; color: #f9cb66; }
        .bulb:nth-child(3) { --socket: 37%; --dip: 8px; --tilt: 4deg; color: #a9e28d; }
        .bulb:nth-child(4) { --socket: 63%; --dip: 8px; --tilt: -4deg; color: #7ee0df; }
        .bulb:nth-child(5) { --socket: 80%; --dip: 7px; --tilt: -9deg; color: #c3a5f5; }
        .bulb:nth-child(6) { --socket: 97%; --dip: 5px; --tilt: -14deg; color: #ffd479; }

        @media (max-height: 250px) {
            .lights { display: none; }
        }

        .card {
            --gold: #ffd992;
            --ribbon: #ffdc84;
            --ribbon-edge: #c17b31;
            position: relative;
            isolation: isolate;
            box-sizing: border-box;
            display: grid;
            justify-items: center;
            align-content: center;
            gap: 6px;
            width: min(var(--bauble-size), calc(100vw - 24px));
            aspect-ratio: 1;
            padding: 12px 10px;
            border: 1px solid #b45461;
            border-radius: 50%;
            background: radial-gradient(ellipse at 27% 19%, #ffffff38, transparent 39%),
                radial-gradient(ellipse at 52% 41%, #952546, #4c1127 74%, #300c20);
            box-shadow: inset 0 -5px 13px #23091b9e, inset 0 0 0 3px #fdbcaf16, 0 13px 23px #510d2f40;
            color: #fff5e4;
            text-align: center;
            font: 650 13px/1.25 system-ui, sans-serif;
            letter-spacing: -.025em;
            text-decoration: none;
        }

        .card::before, .card::after {
            content: '';
            position: absolute;
            left: 50%;
            z-index: -1;
            transform: translateX(-50%);
            pointer-events: none;
        }

        .card::before {
            top: -12px;
            width: 20px;
            height: 14px;
            border-radius: 5px 5px 3px 3px;
            background: repeating-linear-gradient(90deg, #e5a95d 0 3px, #ffdb95 3px 5px);
            box-shadow: inset 0 1px 0 #fff4be;
        }

        .card::after {
            top: -22px;
            box-sizing: border-box;
            width: 10px;
            height: 12px;
            border: 2px solid #ce9a50;
            border-radius: 50%;
        }

        .card:focus-visible {
            outline: 2px solid var(--gold);
            outline-offset: 3px;
        }

        .gift {
            position: relative;
            display: block;
            width: 52px;
            height: 45px;
            transform: rotate(-8deg);
            filter: drop-shadow(0 5px 4px #170d233e);
        }

        .gift::before, .gift::after {
            content: '';
            position: absolute;
            top: 2px;
            width: 15px;
            height: 9px;
            border: 2px solid var(--ribbon);
            box-shadow: inset 0 0 2px var(--ribbon-edge);
        }

        .gift::before {
            right: calc(50% - 2px);
            border-radius: 65% 80% 15% 65%;
            transform: rotate(25deg);
        }

        .gift::after {
            left: calc(50% - 2px);
            border-radius: 80% 65% 65% 15%;
            transform: rotate(-25deg);
        }

        .box, .lid {
            position: absolute;
            background: linear-gradient(90deg, transparent 41%, var(--ribbon-edge) 41%,
                var(--ribbon) 46% 56%, var(--ribbon-edge) 59%, transparent 59%),
                linear-gradient(155deg, #f66d7b, #a0183b);
        }

        .box {
            inset: 19px 6px 0;
            border-radius: 6px 6px 12px 12px;
            box-shadow: inset 0 -3px 6px #22112542, inset 1px 0 1px #ffffff44;
        }

        .lid {
            z-index: 1;
            inset: 13px 2px auto;
            height: 12px;
            border-radius: 6px;
            box-shadow: inset 0 1px 0 #ffffff66, 0 3px 5px #190b2733;
        }

        .sparkles {
            position: absolute;
            inset: 0;
            pointer-events: none;
        }

        .spark {
            position: absolute;
            width: var(--size);
            height: var(--size);
            color: var(--gold);
            filter: drop-shadow(0 0 4px currentColor);
        }

        .spark::before {
            content: '';
            display: block;
            width: 100%;
            height: 100%;
            background: currentColor;
            clip-path: polygon(50% 0, 62% 39%, 100% 50%, 62% 61%, 50% 100%, 38% 61%, 0 50%, 38% 39%);
        }

        .spark.one { --size: 13px; left: 18%; top: 42%; }
        .spark.two { --size: 8px; right: 16%; top: 35%; opacity: .82; }
        .spark.three { --size: 5px; right: 20%; top: 52%; opacity: .65; }

        @media (prefers-reduced-motion: no-preference) {
            .spark { transition: transform 230ms ease-out; }
            .card:is(:hover, :focus-visible) .spark.one { transform: scale(1.25) rotate(12deg); }
            .card:is(:hover, :focus-visible) .spark.two { transform: scale(1.18) rotate(-12deg); }
        }

    `;
    if ('adoptedStyleSheets' in shadow && typeof CSSStyleSheet === 'function'
        && typeof CSSStyleSheet.prototype.replaceSync === 'function') {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(styles);
        shadow.adoptedStyleSheets = [sheet];
    } else {
        const style = document.createElement('style');
        style.textContent = styles;
        shadow.append(style);
    }

    const link = document.createElement('a');
    link.className = 'card';
    link.href = new URL(calendarPath, origin).href;

    const gift = document.createElement('span');
    gift.className = 'gift';
    gift.setAttribute('aria-hidden', 'true');
    const box = document.createElement('span');
    box.className = 'box';
    const lid = document.createElement('span');
    lid.className = 'lid';
    gift.append(box, lid);

    const sparkles = document.createElement('span');
    sparkles.className = 'sparkles';
    sparkles.setAttribute('aria-hidden', 'true');
    for (const position of ['one', 'two', 'three']) {
        const spark = document.createElement('span');
        spark.className = 'spark ' + position;
        sparkles.append(spark);
    }

    const lights = document.createElement('span');
    lights.className = 'lights';
    lights.setAttribute('aria-hidden', 'true');
    for (let index = 0; index < 6; index++) {
        const bulb = document.createElement('span');
        bulb.className = 'bulb';
        lights.append(bulb);
    }

    link.append('Advent Calendar', gift, sparkles);
    shadow.append(lights, link);
    document.body.append(host);

    // Let the original PTP countdown take this spot if it loads after this script.
    if (onPtpCountdownPage) {
        const observer = new MutationObserver(() => {
            if (!document.getElementById(ptpCountdownId)) return;
            observer.disconnect();
            host.remove();
        });
        observer.observe(document.body, { childList: true });
    }
})();
