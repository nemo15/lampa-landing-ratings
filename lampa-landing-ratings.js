(function () {
    'use strict';

    var Lampa = window.Lampa;
    var plugin = 'landing_ratings_mdblist';
    if (!Lampa || window[plugin]) return;
    window[plugin] = true;

    var apiRoot = 'https://api.mdblist.com/tmdb/';
    var day = 86400000;
    var maxAge = 7 * day;
    var positiveFreshness = 6 * day;
    var negativeFreshness = day;
    var batchSize = 30;
    var cacheLimit = 1500;
    var badgeClass = 'landing-ratings-badges';
    // IMDb logo from Wikimedia Commons, based on IMDb's brand artwork.
    var imdbLogo = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjU2IiBoZWlnaHQ9IjEyOCIgdmVyc2lvbj0iMS4xIiB2aWV3Qm94PSIwIDAgMjU2IDEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiByeD0iMTYiIGZpbGw9IiNmNWM1MTgiLz48ZyB0cmFuc2Zvcm09Im1hdHJpeCg0LDAsMCw0LDMyLDI4KSI+PHBvbHlnb24gcG9pbnRzPSIwIDE4IDUgMTggNSAwIDAgMCIvPjxwYXRoIGQ9Ik0gMTUuNjcyNTE4LDAgMTQuNTUzNDgzLDguNDA4NDY5MyAxMy44NTgyMDEsMy44MzUwMjQzIEMgMTMuNjU2NjEsMi4zNzAwOTI2IDEzLjQ2MzI0NywxLjA5MTc1MTIgMTMuMjc4MTEzLDAgSCA3IHYgMTggaCA0LjI0MTYzNSBMIDExLjI1ODA5MSw2LjExMzgwNjggMTMuMDQzNjA5LDE4IGggMy4wMTk3NDggTCAxNy43NTgzNjUsNS44NTE3ODY1IDE3Ljc3MDcwOCwxOCBIIDIyIFYgMCBaIi8+PHBhdGggZD0ibTI0IDE4di0xOGg3LjgwNDU1OWMxLjc2NDc5MyAwIDMuMTk1NDQxIDEuNDE5OTQ0MSAzLjE5NTQ0MSAzLjE3NjYwNDJ2MTEuNjQ2NzkxOGMwIDEuNzU0MzktMS40MjgzMzggMy4xNzY2MDQtMy4xOTU0NDEgMy4xNzY2MDR6bTUuODMyMjQ4LTE0Ljc2MDQ3NjRjLTAuMTk4MzI2LTAuMTA3MTkwMS0wLjU3NzczMi0wLjE1ODgwMDItMS4xMjk1OTYtMC4xNTg4MDAydjExLjgxMDc2MjZjMC43Mjg2MzMgMCAxLjE3NzAyMi0wLjEzMTAxIDEuMzQ1MTY3LTAuNDA0OTQgMC4xNjgxNDYtMC4yNjk5NiAwLjI1NDM3NS0xLjAwMDQ0MSAwLjI1NDM3NS0yLjE5OTM4MnYtNi45NzkyNjgxYzAtMC44MTM4NTA5LTAuMDMwMTgtMS4zMzM5MjE1LTAuMDg2MjMtMS41NjQxODE3LTAuMDU2MDUtMC4yMzAyNjAzLTAuMTgxMDgtMC4zOTcwMDA1LTAuMzgzNzE3LTAuNTA0MTkwNnoiLz48cGF0aCBkPSJtNDQuNDI5OTA4IDQuNTA2ODU4MmgwLjMxOTYxYzEuNzk1MTkyIDAgMy4yNTA0ODIgMS40MDU4MTc3IDMuMjUwNDgyIDMuMTM4MDA5NHY3LjIxNzEyMzRjMCAxLjczMzA3NC0xLjQ1NDgxOCAzLjEzODAwOS0zLjI1MDQ4MiAzLjEzODAwOWgtMC4zMTk2MWMtMS4wOTg0NDYgMC0yLjA2OTYzMy0wLjUyNjMzOC0yLjY1ODAzOC0xLjMzMTcyNmwtMC4yODc5NzQgMS4xMDA1MDRoLTQuNDgzODk2di0xNy43Njg3NzhoNC43ODQzMjZ2NS43ODA1MzU2YzAuNjE4MTcyLTAuNzcwMzc4MiAxLjU3MDgyNS0xLjI3MzY3NzQgMi42NDU1ODItMS4yNzM2Nzc0em0tMS4wMjQzNCA4Ljc3NzM1Nzh2LTQuMjY1MTM3OWMwLTAuNzA0NzM4Ni0wLjA0NTI0LTEuMTY3MjIzNC0wLjEzOTQ5My0xLjM4MDExMzMtMC4wOTQyNS0wLjIxMjg4OTgtMC40NzA0ODctMC4zNDk1NzMyLTAuNzM0MzkzLTAuMzQ5NTczMnMtMC42NzA4ODkgMC4xMTEwODIyLTAuNzUwMDYgMC4yOTgyNzg0djcuMjE5ODA5YzAuMDkwNDggMC4yMDU1NDkgMC40Nzg2MTQgMC4zMTk5MjcgMC43NTAwNiAwLjMxOTkyN3MwLjY2NjUzMS0wLjExMDcwOCAwLjc0OTQ3My0wLjMxOTkyN2MwLjA4Mjk0LTAuMjA5MjIgMC4xMjQ0MTMtMC43MTk0MjEgMC4xMjQ0MTMtMS41MjMyNjN6Ii8+PC9nPjwvc3ZnPg==';
    var cardSelector = '.card__view';
    var cache = Object.create(null);
    var apiKey = '';
    var settingsRevision = 0;
    var ready = false;
    var singleOnly = false;
    var blockedUntil = 0;
    var networkFailures = 0;
    var running = false;
    var batchTimer;
    var expiryTimer;
    var root;
    var home;
    var mutations;
    var intersections;
    var observed = new Set();
    var visible = new Set();
    var scanFrame;
    var database;
    var savedKey = false;
    var storageAvailable = true;
    var status = '';

    function storage() {
        if (!database) {
            database = new Promise(function (resolve, reject) {
                // Lampa's own backups can export localStorage.
                var request = window.indexedDB.open(plugin, 1);
                request.onupgradeneeded = function () {
                    request.result.createObjectStore('data');
                };
                request.onsuccess = function () { resolve(request.result); };
                request.onerror = request.onblocked = reject;
            });
        }
        return database;
    }

    function stored(name, value) {
        var writing = arguments.length > 1;
        return storage().then(function (db) {
            return new Promise(function (resolve, reject) {
                var tx = db.transaction('data', writing ? 'readwrite' : 'readonly');
                var store = tx.objectStore('data');
                var request = writing ? store.put(value, name) : store.get(name);
                tx.oncomplete = function () { resolve(request.result); };
                tx.onerror = tx.onabort = reject;
            });
        });
    }

    function idOf(value) {
        if (typeof value !== 'number' && typeof value !== 'string') return null;
        if (!/^[1-9][0-9]*$/.test(String(value))) return null;
        var number = Number(value);
        return Number.isSafeInteger(number) ? number : null;
    }

    function identity(view) {
        var card = view.closest('.card');
        var data = card && card.card_data;
        if (!data || card.matches('.card--collection, .card--category, .card--wide')) return null;
        var kind = data.media_type || data.type;
        if (kind === 'tv') kind = 'show';
        if (!kind) {
            if ('first_air_date' in data || data.original_name) kind = 'show';
            else if ('release_date' in data || data.original_title) kind = 'movie';
        }
        if (kind !== 'movie' && kind !== 'show') return null;

        var id = idOf(data.tmdb_id || data.tmdbId || (data.ids && data.ids.tmdb));
        var source = data.source || (home && home.source);
        if (!id && source === 'tmdb') id = idOf(data.id);
        return id && { id: id, kind: kind, key: kind + ':' + id };
    }

    function rating(value, maximum) {
        if (typeof value !== 'number' && typeof value !== 'string') return null;
        if (typeof value === 'string' && !/^\d+(\.\d+)?$/.test(value.trim())) return null;
        var number = Number(value);
        return Number.isFinite(number) && number >= 0 && number <= maximum ? number : null;
    }

    function readRatings(item, time) {
        var result = { time: time, imdb: null, popcorn: null, imdbVotes: null, popcornVotes: null };
        item.ratings.forEach(function (entry) {
            if (!entry) return;
            if (entry.source === 'imdb') {
                result.imdb = rating(entry.value, 10);
                result.imdbVotes = rating(entry.votes, Number.MAX_SAFE_INTEGER);
            }
            if (entry.source === 'popcorn') {
                result.popcorn = rating(entry.value, 100);
                result.popcornVotes = rating(entry.votes, Number.MAX_SAFE_INTEGER);
            }
        });
        return result;
    }

    function validEntry(entry, now) {
        return entry && Number.isFinite(entry.time) && entry.time <= now && now - entry.time < maxAge;
    }

    function cached(key) {
        var entry = cache[key];
        return validEntry(entry, Date.now()) ? entry : null;
    }

    function fresh(entry) {
        if (!entry) return false;
        if (!Object.prototype.hasOwnProperty.call(entry, 'imdbVotes') || !Object.prototype.hasOwnProperty.call(entry, 'popcornVotes')) return false;
        var duration = entry.imdb === null && entry.popcorn === null ? negativeFreshness : positiveFreshness;
        return Date.now() - entry.time < duration;
    }

    function saveCache() {
        var now = Date.now();
        var keys = Object.keys(cache);
        keys.forEach(function (key) {
            if (!validEntry(cache[key], now)) delete cache[key];
        });
        keys = Object.keys(cache);
        if (keys.length > cacheLimit) {
            keys.sort(function (a, b) { return cache[b].time - cache[a].time; });
            keys.slice(cacheLimit).forEach(function (key) { delete cache[key]; });
        }
        stored('ratings', cache).catch(function () {});
        scheduleExpiry();
    }

    function scheduleExpiry() {
        clearTimeout(expiryTimer);
        var next = Infinity;
        Object.keys(cache).forEach(function (key) { next = Math.min(next, cache[key].time + maxAge); });
        if (next < Infinity) {
            expiryTimer = setTimeout(function () {
                saveCache();
                renderVisible();
            }, Math.max(1, next - Date.now()));
        }
    }

    function enabled(name) {
        return Lampa.Storage.get(plugin + '_' + name, true) !== false;
    }

    function render(view, entry) {
        var imdb = entry && enabled('imdb') ? rating(entry.imdb, 10) : null;
        var popcorn = entry && enabled('popcorn') ? rating(entry.popcorn, 100) : null;
        var card = view.closest('.card');
        if (!card) return;
        var badge = card.querySelector(':scope > .' + badgeClass);
        if (imdb === null && popcorn === null) {
            if (badge) badge.remove();
            return;
        }
        var label = JSON.stringify([imdb, popcorn, entry.imdbVotes, entry.popcornVotes]);
        if (badge && badge.dataset.ratings === label) return;
        if (!badge) {
            badge = document.createElement('div');
            badge.className = badgeClass;
        }
        if (view.nextElementSibling !== badge) view.insertAdjacentElement('afterend', badge);
        badge.dataset.ratings = label;
        badge.textContent = '';
        badge.title = 'Ratings via MDBList';

        function addScore(source, value, votes) {
            if (value === null) return;
            var chip = document.createElement('span');
            chip.className = 'landing-ratings-' + source;
            if (source === 'imdb') {
                var logo = document.createElement('img');
                logo.src = imdbLogo;
                logo.alt = 'IMDb';
                chip.appendChild(logo);
            } else {
                var icon = document.createElement('span');
                icon.textContent = '🍿';
                icon.setAttribute('aria-hidden', 'true');
                chip.appendChild(icon);
            }
            var score = document.createElement('strong');
            score.textContent = source === 'imdb' ? value.toFixed(1) : Math.round(value) + '%';
            var normalized = source === 'imdb' ? value * 10 : value;
            if (normalized >= 75) score.className = 'rating-green';
            else if (normalized >= 60) score.className = 'rating-yellow';
            else if (normalized >= 40) score.className = 'rating-orange';
            else score.className = 'rating-red';
            chip.appendChild(score);
            var count = rating(votes, Number.MAX_SAFE_INTEGER);
            if (count !== null) {
                var countElement = document.createElement('small');
                countElement.textContent = count >= 1000000
                    ? (count / 1000000).toFixed(1).replace(/\.0$/, '') + 'M'
                    : count >= 1000 ? (count / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(count);
                chip.appendChild(countElement);
            }
            chip.setAttribute('aria-label', (source === 'imdb' ? 'IMDb ' : 'Rotten Tomatoes Popcornmeter ') +
                score.textContent + (count === null ? '' : ', votes ' + count));
            badge.appendChild(chip);
        }

        addScore('imdb', imdb, entry.imdbVotes);
        addScore('popcorn', popcorn, entry.popcornVotes);
    }

    function renderVisible() {
        visible.forEach(function (view) {
            var media = identity(view);
            render(view, media ? cached(media.key) : null);
        });
    }

    function pendingMedia() {
        var items = new Map();
        visible.forEach(function (view) {
            var media = identity(view);
            if (media && !fresh(cached(media.key))) items.set(media.key, media);
        });
        return Array.from(items.values());
    }

    function scheduleBatch() {
        if (batchTimer || running || !ready || !apiKey || !root || document.hidden ||
            navigator.onLine === false || Date.now() < blockedUntil || (!enabled('imdb') && !enabled('popcorn'))) return;
        batchTimer = setTimeout(function () {
            batchTimer = null;
            loadVisible();
        }, 220);
    }

    async function request(path, key, ids) {
        var controller = new AbortController();
        var alarm = setTimeout(function () { controller.abort(); }, 10000);
        try {
            var options = {
                signal: controller.signal,
                credentials: 'omit',
                redirect: 'error',
                referrerPolicy: 'no-referrer'
            };
            if (ids) {
                // A standard HTML form body keeps this a simple CORS request.
                options.method = 'POST';
                options.body = new URLSearchParams(ids.map(function (id) { return ['ids', String(id)]; }));
            }
            var response = await fetch(apiRoot + path + '?apikey=' + encodeURIComponent(key), options);
            var body;
            try { body = await response.json(); } catch (_) { body = null; }
            return { code: response.status, headers: response.headers, body: body };
        } finally {
            clearTimeout(alarm);
        }
    }

    function updateStatus(value) {
        status = value;
        var row = document.getElementById('landing-ratings-key-status');
        if (row) row.textContent = keyDescription();
    }

    function keyDescription() {
        if (status) return status;
        if (savedKey) return 'API key saved on this device';
        if (!storageAvailable) return 'Local storage is unavailable';
        return 'Enter your personal MDBList API key';
    }

    function retryLater(response) {
        var now = Date.now();
        if (response && [401, 403].includes(response.code)) {
            networkFailures = 0;
            blockedUntil = Infinity;
            updateStatus('MDBList rejected the key or access (HTTP ' + response.code + ')');
        } else if (response && response.code === 429) {
            networkFailures = 0;
            var seconds = Number(response.headers.get('Retry-After'));
            var reset = (Math.floor(now / day) + 1) * day;
            var daily = response.body && /daily/i.test(response.body.error || '');
            blockedUntil = seconds > 0 ? now + seconds * 1000 : daily ? reset : now + 5 * 60000;
            updateStatus('MDBList rate limit reached');
        } else {
            networkFailures += 1;
            blockedUntil = now + 30000 * Math.pow(2, Math.min(networkFailures - 1, 4));
            updateStatus('MDBList is temporarily unavailable' + (response ? ' (HTTP ' + response.code + ')' : ''));
        }
    }

    async function loadVisible() {
        if (!ready || !apiKey || !root || document.hidden || navigator.onLine === false ||
            Date.now() < blockedUntil || (!enabled('imdb') && !enabled('popcorn'))) return;
        var items = pendingMedia();
        if (!items.length) return;
        var first = items[0];
        items = items.filter(function (media) { return media.kind === first.kind; }).slice(0, singleOnly ? 1 : batchSize);
        var revision = settingsRevision;
        running = true;
        var again = false;
        try {
            var response = singleOnly
                ? await request(first.kind + '/' + first.id + '/', apiKey)
                : await request(first.kind + '/', apiKey, items.map(function (media) { return media.id; }));
            if (revision !== settingsRevision) return;

            if (!singleOnly && [400, 405, 415, 422, 501].includes(response.code)) {
                singleOnly = true;
                again = true;
                return;
            }

            var results = response.code === 200 ? (singleOnly ? [response.body] : response.body) : null;
            if (response.code === 404 && singleOnly) results = [];
            if (!Array.isArray(results) || results.some(function (item) {
                return !item || !Array.isArray(item.ratings) || !idOf(item.ids && item.ids.tmdb);
            })) {
                retryLater(response);
                return;
            }

            var byId = new Map(results.filter(function (item) {
                return item.type === first.kind || (first.kind === 'show' && item.type === 'tv');
            }).map(function (item) { return [idOf(item.ids.tmdb), item]; }));
            if (byId.size !== results.length || (singleOnly && results.length && !byId.has(first.id))) {
                retryLater(response);
                return;
            }

            var now = Date.now();
            items.forEach(function (media) {
                var item = byId.get(media.id);
                cache[media.key] = item ? readRatings(item, now) : {time: now, imdb: null, popcorn: null, imdbVotes: null, popcornVotes: null};
            });
            networkFailures = 0;
            updateStatus('');
            saveCache();
            renderVisible();
            again = true;
        } catch (_) {
            if (revision === settingsRevision) retryLater();
        } finally {
            running = false;
            if ((again || revision !== settingsRevision) && pendingMedia().length) scheduleBatch();
        }
    }

    function scan() {
        scanFrame = null;
        if (!root) return;
        observed.forEach(function (view) {
            if (root.contains(view)) return;
            intersections.unobserve(view);
            observed.delete(view);
            visible.delete(view);
        });
        root.querySelectorAll(cardSelector).forEach(function (view) {
            if (observed.has(view)) return;
            intersections.observe(view);
            observed.add(view);
        });
        renderVisible();
        scheduleBatch();
    }

    function queueScan() {
        if (!scanFrame) scanFrame = requestAnimationFrame(scan);
    }

    function syncHome() {
        var active = Lampa.Activity.active();
        var next = active && active.component === 'main' && active.activity && active.activity.render(true);
        if (next && !next.querySelector) next = next[0];
        if (root === (next || null)) {
            if (next) {
                home = active;
                queueScan();
            }
            return;
        }
        if (root) root.removeEventListener('visible', queueScan, true);
        if (mutations) mutations.disconnect();
        if (intersections) intersections.disconnect();
        observed.clear();
        visible.clear();
        root = next || null;
        home = root ? active : null;
        if (!root) return;
        var watchedRoot = root;

        intersections = new IntersectionObserver(function (entries) {
            if (root !== watchedRoot) return;
            entries.forEach(function (entry) {
                var view = entry.target;
                if (root.contains(view) && entry.isIntersecting && entry.intersectionRatio >= 0.35) visible.add(view);
                else visible.delete(view);
            });
            renderVisible();
            scheduleBatch();
        }, { threshold: 0.35 });

        mutations = new MutationObserver(function (changes) {
            if (changes.some(function (change) {
                return [change.addedNodes, change.removedNodes].some(function (nodes) {
                    return Array.prototype.some.call(nodes, function (node) {
                        // Ignore the plugin's own chips, while catching replaced views and rows.
                        if (node.nodeType !== 1) return false;
                        if (node.matches(cardSelector + ', .card') || node.querySelector(cardSelector)) return true;
                        return change.target.matches(cardSelector) && !node.classList.contains(badgeClass);
                    });
                }) || change.target.matches('.card__title');
            })) queueScan();
        });
        mutations.observe(root, { childList: true, subtree: true });
        root.addEventListener('visible', queueScan, true);
        queueScan();
    }

    function setKey(value) {
        var next = value.trim();
        if (next === apiKey && savedKey) return;
        settingsRevision += 1;
        var revision = settingsRevision;
        apiKey = next;
        blockedUntil = 0;
        networkFailures = 0;
        savedKey = false;
        updateStatus(next ? 'Saving…' : '');
        stored('apiKey', apiKey).then(function () {
            if (revision !== settingsRevision) return;
            savedKey = Boolean(apiKey);
            updateStatus('');
        }).catch(function () {
            if (revision !== settingsRevision) return;
            storageAvailable = false;
            updateStatus('Key change lasts only until Lampa restarts');
        });
        scheduleBatch();
    }

    function start() {
        var stars = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.4-5.7-3-5.7 3 1.1-6.4-4.6-4.5 6.4-.9z"/></svg>';
        Lampa.SettingsApi.addComponent({ component: plugin, name: 'Poster Ratings', icon: stars });
        Lampa.SettingsApi.addParam({
            component: plugin,
            param: { name: plugin + '_key_button', type: 'button' },
            field: { name: 'MDBList API key', description: '<span id="landing-ratings-key-status"></span>' },
            onRender: function (item) { item.find('#landing-ratings-key-status').text(keyDescription()); },
            onChange: function () {
                // Lampa masks its own keyboard display with the password option.
                Lampa.Input.edit({
                    title: 'MDBList API key', value: apiKey,
                    keyboard: 'lampa', password: true, nosave: true, nomic: true
                }, setKey);
            }
        });
        [['imdb', 'Show IMDb'], ['popcorn', 'Show Popcornmeter']].forEach(function (item) {
            Lampa.SettingsApi.addParam({
                component: plugin,
                param: { name: plugin + '_' + item[0], type: 'trigger', default: true },
                field: { name: item[1] },
                onChange: function () {
                    // Also clear chips on offscreen cards after a toggle.
                    observed.forEach(function (view) {
                        var media = identity(view);
                        render(view, media ? cached(media.key) : null);
                    });
                    scheduleBatch();
                }
            });
        });
        Lampa.SettingsApi.addParam({
            component: plugin,
            param: { name: plugin + '_credit', type: 'title' },
            field: { name: 'Data via <a href="https://mdblist.com" target="_blank" rel="noopener noreferrer">MDBList</a>' }
        });

        var style = document.createElement('style');
        style.textContent =
            '.card > .landing-ratings-badges{' +
                'display:flex;flex-wrap:wrap;align-items:center;gap:.3em;' +
                'margin:0 0 .55em;pointer-events:none;line-height:1.2;' +
                'font-variant-numeric:tabular-nums}' +
            '.landing-ratings-badges > span{' +
                'display:flex;align-items:center;gap:.25em;white-space:nowrap;border-radius:.35em;background:rgba(16,16,19,.8);' +
                'color:#fff;padding:.24em .35em;font-size:.9em}' +
            '.landing-ratings-badges strong{font-size:1.1em;font-weight:700}' +
            '.landing-ratings-badges .rating-green{color:#7ee2a0}' +
            '.landing-ratings-badges .rating-yellow{color:#f7dc72}' +
            '.landing-ratings-badges .rating-orange{color:#ffb36a}' +
            '.landing-ratings-badges .rating-red{color:#ff8888}' +
            '.landing-ratings-badges small{font-size:.7em;color:#bbb}' +
            '.landing-ratings-imdb > img{display:block;width:2.1em;height:1.05em;object-fit:contain}';
        document.head.appendChild(style);

        Lampa.Listener.follow('activity', function (event) {
            if (['start', 'destroy'].includes(event.type)) requestAnimationFrame(syncHome);
        });
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) {
                renderVisible();
                scheduleBatch();
            }
        });
        window.addEventListener('online', function () {
            if (networkFailures) blockedUntil = 0;
            scheduleBatch();
        });
        syncHome();

        Promise.all([stored('apiKey'), stored('ratings')]).then(function (data) {
            if (!settingsRevision && typeof data[0] === 'string') {
                apiKey = data[0];
                savedKey = Boolean(apiKey);
                updateStatus('');
            }
            if (data[1] && typeof data[1] === 'object') {
                Object.keys(data[1]).forEach(function (key) { cache[key] = data[1][key]; });
                saveCache();
            }
        }).catch(function () {
            storageAvailable = false;
            if (!settingsRevision) updateStatus('');
        }).finally(function () {
            ready = true;
            renderVisible();
            scheduleBatch();
        });
    }

    if (window.appready) start();
    else Lampa.Listener.follow('app', function (event) {
        if (event.type === 'ready' && !ready && !database) start();
    });
}());
