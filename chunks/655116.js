let i, r, a;
(n(321073), n(938796));
var s = n(435558),
    l = n.n(s),
    o = n(158390),
    d = n(855986),
    c = n(52133),
    u = n(451988),
    _ = n(73153),
    E = n(717558),
    f = n(573648),
    A = n(504337),
    h = n(626584),
    I = n(787763),
    p = n(46653),
    m = n(417869),
    g = n(885576),
    T = n(290863),
    S = n(485296),
    N = n(977997),
    C = n(129230),
    O = n(913659),
    R = n(927813),
    y = n(403362),
    L = n(107750),
    b = n(272984),
    D = n(652215);
let v = f.A.get(D.fg2.SPOTIFY),
    P = "hm://pusher/v1/connections/",
    M = 30 * R.A.Millis.SECOND,
    U = 30 * R.A.Millis.SECOND,
    w = 5 * R.A.Millis.MINUTE,
    G = 5 * R.A.Millis.SECOND,
    x = 1.5 * R.A.Millis.SECOND,
    k = +R.A.Millis.MINUTE,
    F = 3 * R.A.Millis.SECOND,
    B = new h.A("Spotify"),
    V = new u.Ep(),
    H = new u.Ep(),
    j = new u.Ep(),
    W = new u.Ep(),
    Y = new u.Ep(),
    K = {},
    $ = {},
    z = {},
    X = !1,
    q = null;
function Q() {
    for (let e in K) {
        let t = K[e];
        if (!t.connected || null == $[e]) continue;
        let n = $[e].find((e) => e.is_active);
        if (null != n) return { socket: t, device: n };
    }
}
function J(e) {
    _.h.dispatch({
        type: "SPOTIFY_PLAYER_STATE",
        accountId: e,
        track: null,
        volumePercent: 0,
        isPlaying: !1,
        repeat: !1,
        position: 0,
        context: null,
    });
}
function Z(e) {
    return T.A.findActivity(e, (e) => null != e.party && null != e.party.id && (0, b.pH)(e.party.id));
}
let ee = new Set([WebSocket.CONNECTING, WebSocket.OPEN]);
class et {
    accessToken;
    accountId;
    connectionId;
    isPremium;
    pingInterval;
    backoff;
    socket;
    _requestedDisconnect = !1;
    _requestedConnect = !1;
    constructor(e, t) {
        ((this.accountId = e),
            (this.accessToken = t),
            (this.pingInterval = new u.IX()),
            (this.backoff = new o.A(void 0, k)),
            this.connect());
    }
    get connected() {
        return null != this.socket && ee.has(this.socket.readyState);
    }
    connect() {
        this.connected ||
            this._requestedConnect ||
            (B.info("WS Connecting"),
            (this._requestedDisconnect = !1),
            (this._requestedConnect = !0),
            eu(this.accountId, this.accessToken)
                .then(() => {
                    ((this._requestedConnect = !1),
                        (this.socket = new WebSocket(`wss://dealer.spotify.com/?access_token=${this.accessToken}`)),
                        (this.socket.onopen = this.handleOpen.bind(this)),
                        (this.socket.onmessage = this.handleMessage.bind(this)),
                        (this.socket.onclose = this.socket.onerror = this.handleClose.bind(this)));
                })
                .catch((e) => {
                    (B.error(e), (this._requestedConnect = !1), this.handleClose());
                }));
    }
    disconnect() {
        ((this._requestedDisconnect = !0), this.backoff.cancel());
        try {
            this.socket?.close();
        } catch (e) {}
    }
    ping() {
        this.connected && this.socket?.send(JSON.stringify({ type: "ping" }));
    }
    handleOpen() {
        (B.info("WS Connected"),
            this.backoff.succeed(),
            this.pingInterval.start(M, () => this.ping()),
            (0, L.E$)(this.accountId, this.accessToken),
            (0, L.oG)(this.accountId, this.accessToken));
    }
    handleMessage(e) {
        let { data: t } = e;
        if ("string" != typeof t) return;
        let { type: n, uri: i, payloads: r } = JSON.parse(t);
        if ("message" === n) {
            if ("string" == typeof i && i.startsWith(P))
                ((this.connectionId = decodeURIComponent(i.split(P)[1])),
                    (0, L.tO)(this.accountId, this.accessToken, this.connectionId));
            else if (Array.isArray(r)) {
                for (let { events: e } of r) if (null != e) for (let t of e) this.handleEvent(t);
            }
        }
    }
    handleClose() {
        if ((this.pingInterval.stop(), !this._requestedDisconnect))
            try {
                let e = this.backoff.fail(() => {
                    this._requestedDisconnect || this.connect();
                });
                B.info(`WS Disconnected. Next retry in ${Math.round(e)}ms`);
            } catch (e) {}
    }
    handleEvent(e) {
        let { type: t, event: n } = e;
        switch (t) {
            case "PLAYER_STATE_CHANGED":
                null != n && null != n.state && ec(this.accountId, this.accessToken, n.state);
                break;
            case "DEVICE_STATE_CHANGED":
                this.handleDeviceStateChange();
        }
    }
    handleDeviceStateChange = l().throttle(() => {
        ((0, L.oG)(this.accountId, this.accessToken), eu(this.accountId, this.accessToken));
    }, F);
}
function en(e, t) {
    e in K
        ? ((K[e].accessToken = t), B.info(`Updated account access token: ${e}`))
        : ((K[e] = new et(e, t)), B.info(`Added account: ${e}`));
}
function ei(e) {
    if (!(e in K)) return;
    (K[e].disconnect(), delete K[e]);
    let t = z[e];
    (null != t && null != i && t.track.id === i.track.id && (i = null), delete z[e], B.info(`Removed account: ${e}`));
}
function er(e, t) {
    for (let n of $[e]) n.is_active = n.id === t;
}
function ea(e, t, n) {
    let i = Q();
    if (null == i) return !1;
    let { socket: a, device: s } = i,
        { sync_id: l, party: o, timestamps: d } = t;
    if (null == l || null == o || null == o.id || !(0, b.pH)(o.id)) return !1;
    let c = null != d && null != d.start ? d.start : Date.now(),
        u = Math.max(0, Date.now() - c),
        _ = !1,
        E = z[a.accountId];
    null != E && !1 === E.repeat && (_ = null);
    let f = (0, b.NJ)(t.metadata?.type ?? b.M0.TRACK);
    if (null == f) return;
    ((0, L.ZH)(a.accountId, a.accessToken, l, f, { position: +u, deviceId: s.id, repeat: _ }),
        (r = { userId: e, partyId: o.id, trackId: l, startTime: c }));
    let A = "presence change";
    (n && ((A = "started"), C.default.track(D.HAw.SPOTIFY_LISTEN_ALONG_STARTED, { party_id: o.id, other_user_id: e })),
        B.info(`Listen along ${A}: ${a.accountId} to ${e} playing ${l} on ${s.name}`));
}
function es() {
    C.default.track(D.HAw.SPOTIFY_LISTEN_ALONG_ENDED, {
        party_id: null != r ? r.partyId : null,
        other_user_id: null != r ? r.userId : null,
    });
    let e = null != r ? r.trackId : null;
    ((r = null), B.info("Listen along stopped"));
    let t = Q();
    if (null == t) return;
    let { socket: n } = t,
        i = z[n.accountId];
    null != i && i.track.id === e && (0, L.v7)(n.accountId, n.accessToken);
}
function el() {
    let e = Object.keys(K),
        t = m.A.getAccounts().filter((e) => {
            let { type: t } = e;
            return t === D.fg2.SPOTIFY;
        });
    if (null == t) return !1;
    let n = t.map((e) => {
        let { id: t } = e;
        return t;
    });
    for (let t of e) n.includes(t) || ei(t);
    let r = !1;
    for (let n of t)
        if ((null != i && i.account.id === n.id && ((i.account = n), (r = !0)), !e.includes(n.id))) {
            if (null != n.accessToken) {
                en(n.id, n.accessToken);
                continue;
            }
            (0, L.iD)(n.id);
        }
    return r;
}
function eo() {
    if (null == i) return;
    let e = Q();
    if (null == e) return;
    let { socket: t } = e;
    ((X = !0),
        (0, L.v7)(t.accountId, t.accessToken),
        C.default.track(D.HAw.SPOTIFY_AUTO_PAUSED),
        B.info("Playback auto paused"));
}
function ed(e) {
    if (e === p.default.getId()) {
        let t = N.A.isCurrentClientInVoiceChannel(),
            n = (0, E.R)({ userId: e, checkSoundSharing: !0 });
        t && n && null != i ? (V.start(U, eo, !1), H.stop()) : H.start(100, () => V.stop(), !1);
    }
    return !1;
}
function ec(e, t, n) {
    let i,
        r,
        { device: a, progress_ms: s, is_playing: l, repeat_state: o, item: d, context: c } = n;
    if (null != d && d.type === b.M0.TRACK) {
        let e = d.id;
        (null != d.linked_from && null != d.linked_from.id && (e = d.linked_from.id),
            (i = {
                id: e,
                name: d.name,
                duration: d.duration_ms,
                type: b.M0.TRACK,
                album: {
                    id: d.album?.id ?? "",
                    name: d.album?.name ?? "",
                    image: d.album?.images[0],
                    type: d.album?.type ?? b.M0.ALBUM,
                },
                artists: Array.isArray(d.artists) ? d.artists.filter((e) => (0, y.Vq)(e.id) && (0, y.Vq)(e.name)) : [],
                isLocal: d.is_local || !1,
            }));
    } else
        null != d &&
            d.type === b.M0.EPISODE &&
            (i = {
                id: d.id,
                name: d.name,
                duration: d.duration_ms,
                type: b.M0.EPISODE,
                album: {
                    id: d.show?.id ?? "",
                    name: d.show?.name ?? "",
                    image: d.show?.images[0],
                    type: d.album?.type ?? b.M0.SHOW,
                },
                artists: [],
                isLocal: !1,
            });
    if (
        (null != a && !0 !== a.is_active && (a = { ...a, is_active: !0 }),
        null != c && [b.M0.PLAYLIST, b.M0.ALBUM].includes(c.type))
    ) {
        let n = eE.getPlayerState(e);
        r =
            null != n && null != n.context && n.context.uri === c.uri
                ? Promise.resolve(n.context)
                : c.type === b.M0.ALBUM
                  ? Promise.resolve(c)
                  : L.tB
                        .get(e, t, { url: c.href })
                        .then((e) => {
                            let { body: t } = e;
                            return t;
                        })
                        .catch((e) => {
                            if (e && 404 === e.status) return null;
                            throw e;
                        });
    } else r = Promise.resolve(void 0);
    return r.then((t) => {
        (null == t || t.type !== b.M0.PLAYLIST || t.public || (t = null),
            _.h.dispatch({
                type: "SPOTIFY_PLAYER_STATE",
                accountId: e,
                track: i,
                volumePercent: null != a ? a.volume_percent : 0,
                isPlaying: l,
                repeat: "off" !== o,
                position: s,
                context: t,
                device: a,
            }));
    });
}
function eu(e, t) {
    return L.tB
        .get(e, t, {
            url: b.RQ.PLAYER,
            query: { additional_types: `${b.M0.TRACK},${b.M0.EPISODE}` },
            onlyRetryOnAuthorizationErrors: !0,
        })
        .then((n) => {
            let i = n.body;
            null != i ? ec(e, t, i).then(() => n) : J(e);
        })
        .catch(() => J(e));
}
class e_ extends d.Ay.Store {
    static displayName = "SpotifyStore";
    initialize() {
        (this.waitFor(p.default, m.A, g.A, T.A, I.Ay, S.A, N.A),
            this.syncWith([T.A], () =>
                (function () {
                    if (null == r || null == Q()) return !1;
                    let { userId: e } = r,
                        t = Z(e);
                    if (null == t)
                        return (
                            j.start(w, () => {
                                null != r && r.userId === e && (0, A.A)();
                            }),
                            !1
                        );
                    j.stop();
                    let { sync_id: n, timestamps: i, party: a } = t,
                        s = null != n && r.trackId !== n,
                        l = null != i && r.startTime !== i.start;
                    return s || l ? ea(e, t, !1) : null != a && a.id !== r.partyId && ((r.partyId = a.id), !0);
                })(),
            ),
            (0, L.f0)());
    }
    hasConnectedAccount() {
        return Object.keys(K).length > 0;
    }
    getActiveSocketAndDevice() {
        return Q();
    }
    getPlayableComputerDevices() {
        let e = [];
        for (let t in K) {
            let n = K[t];
            if (!n.connected || null == $[t]) continue;
            let i = $[t].find((e) => !e.is_restricted && "Computer" === e.type);
            null != i && e.push({ socket: n, device: i });
        }
        return e;
    }
    canPlay(e) {
        let { sync_id: t, party: n } = e;
        return null != Q() && null != t && null != n && null != n.id && (0, b.pH)(n.id);
    }
    getSyncingWith() {
        return r;
    }
    wasAutoPaused() {
        return X;
    }
    getLastPlayedTrackId() {
        return a;
    }
    getTrack() {
        return null != i ? i.track : null;
    }
    getPlayerState(e) {
        return z[e];
    }
    shouldShowActivity() {
        return null != i && i.account.showActivity && !g.A.isIdle();
    }
    getActivity() {
        let e, t, n;
        if (null == i) return null != r ? Z(r.userId) : null;
        let {
                track: { artists: a, album: s, name: l, id: o, duration: d, isLocal: c, type: u },
                startTime: _,
                context: E,
            } = i,
            f = a.slice(0, 5);
        a.length > 0 &&
            (e = f
                .map((e) => {
                    let { name: t } = e;
                    return t.replace(/;/g, "");
                })
                .join("; "));
        let A = {},
            h = null != s.image ? (0, O.Di)(D.fg2.SPOTIFY, s.image.url) : null;
        (null != s.image && null != h && (A.large_image = h),
            "single" !== s.type && (A.large_text = s.name),
            null != E && (t = E.uri),
            (n = null != r && null != r.partyId ? r.partyId : `${b.HS}${p.default.getId()}`));
        let I = l.length > 128 ? l.substring(0, 125) + "..." : l,
            m = {
                context_uri: t,
                album_id: s.id,
                artist_ids: f.map((e) => {
                    let { id: t } = e;
                    return t;
                }),
                type: u,
                button_urls: [],
            },
            g = {
                name: v.name,
                assets: A,
                details: I,
                state: e,
                timestamps: { start: _, end: _ + d },
                party: { id: n },
            };
        return (c || ((g.sync_id = o), (g.flags = D.jUm.PLAY | D.jUm.SYNC), (g.metadata = m)), g);
    }
}
let eE = new e_(_.h, {
    USER_CONNECTIONS_UPDATE: el,
    CONNECTION_OPEN: el,
    SPOTIFY_ACCOUNT_ACCESS_TOKEN: function (e) {
        let { accountId: t, accessToken: n } = e;
        return (en(t, n), !1);
    },
    SPOTIFY_ACCOUNT_ACCESS_TOKEN_REVOKE: function (e) {
        let { accountId: t } = e;
        ei(t);
    },
    SPOTIFY_PROFILE_UPDATE: function (e) {
        let { accountId: t, isPremium: n } = e,
            i = K[t];
        if (null == i) return !1;
        ((i.isPremium = n), B.info(`Profile updated for ${t}: isPremium = ${n}`));
    },
    SPOTIFY_PLAYER_STATE: function (e) {
        let t,
            n,
            a,
            { accountId: s, isPlaying: o, repeat: d, track: u, position: E, device: f, context: h } = e,
            I = !1;
        if (null != f)
            if (null != $[s]) {
                let e = $[s].find((e) => {
                    let { id: t } = e;
                    return t === f.id;
                });
                (null == e ? ($[s].push(f), (I = !0)) : (0, c.A)(e, f) || (Object.assign(e, f), (I = !0)), er(s, f.id));
            } else (($[s] = [f]), (I = !0));
        o ? q?.start(U, eo) : ((u = null), q?.stop());
        let g = m.A.getAccount(s, D.fg2.SPOTIFY);
        if (null == g) return I;
        let T = z[s],
            S =
                null != u
                    ? {
                          account: g,
                          track: u,
                          startTime:
                              ((t = Date.now()),
                              (n = null != T ? T.startTime : 0),
                              Math.abs((a = t - E) - n) > x ? a : n),
                          context: h,
                          repeat: d,
                      }
                    : null,
            N = null != f && null != r && 0 === E && !o;
        N || (z[s] = S);
        let O = i;
        if (
            ((i = l()
                .values(z)
                .find((e) => null != e)),
            ed(p.default.getId()),
            null == u || N ? W.stop() : W.start(u.duration - E + G, () => J(g.id)),
            null != r && ((!o && E > 0) || null == f || (null != S && r.trackId !== S.track.id))
                ? (B.info(`Listen along active but playback stopped or track changed. Stopping listen along in ${G}ms`),
                  Y.start(G, () => {
                      (B.info("Stopping listening along"), (0, A.A)(), J(g.id));
                  }))
                : Y.isStarted() && (B.info("Listen along stop cancelled as playback of track resumed"), Y.stop()),
            O === i ||
                (null == T && null == S) ||
                (null != T && null != S && T.track.id === S.track.id && T.startTime === S.startTime))
        )
            return I;
        null != u &&
            (_.h.dispatch({ type: "SPOTIFY_NEW_TRACK", track: u, connectionId: s }),
            C.default.track(D.HAw.ACTIVITY_UPDATED, {
                party_platform: D.fg2.SPOTIFY,
                track_id: u.id,
                has_images: !0,
                details: u.album.name,
                state: u.name,
                album_id: u.album.id,
                author_ids: u.artists.map((e) => e.id),
                author_names: u.artists.map((e) => e.name),
            }));
    },
    SPOTIFY_PLAYER_PLAY: function (e) {
        let { id: t } = e;
        a = t;
    },
    ACTIVITY_PLAY: function (e) {
        let t,
            { activity: n, metadata: i } = e,
            a = Q();
        if (null == a) return !1;
        let { socket: s, device: l } = a,
            { sync_id: o, party: d } = n;
        return (
            null != o &&
            null != d &&
            null != d.id &&
            !!(0, b.pH)(d.id) &&
            (null != i && (t = i.context_uri),
            null != r && es(),
            null != i &&
                void ((0, L.ZH)(s.accountId, s.accessToken, o, i.type ?? b.M0.TRACK, { contextUri: t, deviceId: l.id }),
                B.info(`Play started: ${s.accountId} playing ${o} on ${l.name}`)))
        );
    },
    ACTIVITY_SYNC: function (e) {
        let { activity: t, userId: n } = e;
        return ea(n, t, !0);
    },
    ACTIVITY_SYNC_STOP: es,
    SPOTIFY_SET_DEVICES: function (e) {
        let { accountId: t, devices: n } = e;
        (($[t] = n), B.info(`Devices updated for ${t}:`, n));
    },
    SPOTIFY_SET_ACTIVE_DEVICE: function (e) {
        let { accountId: t, deviceId: n } = e;
        er(t, n);
    },
    SPEAKING: function (e) {
        let { userId: t } = e;
        return ed(t);
    },
    VOICE_STATE_UPDATES: function (e) {
        let { voiceStates: t } = e;
        return t.reduce((e, t) => {
            let { userId: n } = t;
            return ed(n) || e;
        }, !1);
    },
    MEDIA_ENGINE_SET_GO_LIVE_SOURCE: function (e) {
        let { settings: t } = e;
        if (t?.desktopSettings != null) {
            q?.stop();
            let { sourceId: e, sound: n } = t?.desktopSettings;
            null != e && I.Ay.getObservedAppNameForWindow(e) === v.name && n
                ? (q = new u.IX()).start(U, eo)
                : (q?.stop(), (q = null));
        } else null == t && (q?.stop(), (q = null));
    },
});
n.d(t, {}, { A: eE });
