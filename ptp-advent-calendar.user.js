// ==UserScript==
// @name         PTP Advent Calendar
// @namespace    local.ptp-advent-calendar
// @version      1.1.2
// @author       MickeyZer
// @description  Add a floating gift link and a UTC countdown to the next Advent gift.
// @match        https://passthepopcorn.me/
// @match        https://passthepopcorn.me/index.php*
// @run-at       document-idle
// @noframes
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // Day of December on which the final gift unlocks at 00:00 UTC.
    const LAST_ADVENT_DAY = 25;
    const DECEMBER = 11;
    const hostId = 'ptp-advent-calendar';

    const onHomepage = location.pathname === '/' || location.pathname === '/index.php';
    if (location.origin !== 'https://passthepopcorn.me' || !onHomepage
        || document.getElementById(hostId)) return;

    const host = document.createElement('ptp-advent-calendar');
    host.id = hostId;
    const shadow = host.attachShadow({ mode: 'open' });

    const styles = `
        :host {
            all: initial;
            position: fixed;
            top: calc(max(12px, env(safe-area-inset-top)) + 22px);
            right: max(12px, env(safe-area-inset-right));
            z-index: 10000;
            display: block;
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
            width: min(156px, calc(100vw - 24px));
            aspect-ratio: 1;
            padding: 16px 10px;
            border: 1px solid #b45461;
            border-radius: 50%;
            background: radial-gradient(ellipse at 27% 19%, #ffffff38, transparent 39%),
                radial-gradient(ellipse at 52% 41%, #952546, #4c1127 74%, #300c20);
            box-shadow: inset 0 -5px 13px #23091b9e, inset 0 0 0 3px #fdbcaf16, 0 13px 23px #510d2f40;
            color: #fff5e4;
            text-align: center;
            font: 13px/1.25 system-ui, sans-serif;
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

        .link {
            display: grid;
            justify-items: center;
            gap: 6px;
            border-radius: 6px;
            color: inherit;
            font-weight: 650;
            letter-spacing: -.025em;
            text-decoration: none;
        }

        .link:focus-visible {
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
            .card:is(:hover, :focus-within) .spark.one { transform: scale(1.25) rotate(12deg); }
            .card:is(:hover, :focus-within) .spark.two { transform: scale(1.18) rotate(-12deg); }
        }

        .status {
            max-width: 110px;
            margin: 0;
            color: #f6d9c3;
            font-size: 11px;
        }

        .countdown {
            display: block;
            margin-top: 1px;
            color: var(--gold);
            font-size: 15px;
            line-height: 1.16;
            font-weight: 700;
            font-variant-numeric: tabular-nums;
            letter-spacing: .025em;
        }
    `;
    if ('adoptedStyleSheets' in shadow && typeof CSSStyleSheet.prototype.replaceSync === 'function') {
        const sheet = new CSSStyleSheet();
        sheet.replaceSync(styles);
        shadow.adoptedStyleSheets = [sheet];
    } else {
        const style = document.createElement('style');
        style.textContent = styles;
        shadow.append(style);
    }

    const card = document.createElement('div');
    card.className = 'card';

    const link = document.createElement('a');
    link.className = 'link';
    link.href = new URL('/advent.php', location.origin).href;

    const gift = document.createElement('span');
    gift.className = 'gift';
    gift.setAttribute('aria-hidden', 'true');
    const box = document.createElement('span');
    box.className = 'box';
    const lid = document.createElement('span');
    lid.className = 'lid';
    gift.append(box, lid);
    link.append('Advent Calendar', gift);

    const sparkles = document.createElement('span');
    sparkles.className = 'sparkles';
    sparkles.setAttribute('aria-hidden', 'true');
    for (const position of ['one', 'two', 'three']) {
        const spark = document.createElement('span');
        spark.className = 'spark ' + position;
        sparkles.append(spark);
    }

    const status = document.createElement('p');
    status.className = 'status';
    const label = document.createTextNode('Next gift in');
    const countdown = document.createElement('span');
    countdown.className = 'countdown';
    countdown.setAttribute('role', 'timer');
    status.append(label, countdown);
    card.append(link, status, sparkles);
    shadow.append(card);
    document.body.append(host);

    function updateCountdown() {
        const now = new Date();
        if (now.getUTCMonth() !== DECEMBER) {
            status.textContent = 'Countdown starts December 1';
            return;
        }

        const year = now.getUTCFullYear();
        const finalMidnight = Date.UTC(year, DECEMBER, LAST_ADVENT_DAY);
        if (now.getTime() >= finalMidnight) {
            status.textContent = 'Final gift has arrived';
            return;
        }

        const nextMidnight = Date.UTC(year, DECEMBER, now.getUTCDate() + 1);
        const remaining = Math.ceil((nextMidnight - now.getTime()) / 1000);
        const hours = Math.floor(remaining / 3600);
        const minutes = Math.floor(remaining / 60) % 60;
        const seconds = remaining % 60;
        countdown.textContent = [hours, minutes, seconds]
            .map(value => String(value).padStart(2, '0')).join(':');

        setTimeout(updateCountdown, 1000 - now.getUTCMilliseconds());
    }

    updateCountdown();
})();
