(n.d(t, { rr: () => eC, Ay: () => ej }), n(321073));
var l = n(477900),
    r = n(582128),
    i = n(503698),
    s = n.n(i),
    a = n(317097),
    o = n(251843),
    d = n(939249),
    u = n(789645),
    h = n(775602),
    c = n(567243),
    p = n(652215);
function m(e) {
    return "music.apple.com" === e;
}
var g = n(855986),
    y = n(462887),
    f = n(413599);
let w = Object.freeze({
    EMBED: (e, t, n) => `https://embed.music.apple.com/${e}?theme=${t}&i=${null != n ? encodeURIComponent(n) : ""}`,
});
var x = n(411517);
function v(e) {
    let {
            className: t,
            embed: { url: n },
        } = e,
        r = (0, g.bG)([f.A], () => (0, y.M)(f.A.theme));
    if (null == n) return null;
    let i = null,
        a = null,
        o = null;
    try {
        let e = c.qg(n, !0);
        ((i = e.host), (a = e.pathname), (o = e.query.i ?? null), Array.isArray(o) && (o = o[0]));
    } catch (e) {
        return null;
    }
    if (!m(i) || null == a) return null;
    let d = /^\/([a-z]{2}(?:-[a-z]{2})?)\//.test(a) ? 2 : 1,
        u = a.split("/"),
        h = u[d]?.toLowerCase();
    null != o && (h = "song");
    let p = 450;
    return (
        "song" === h ? (p = 175) : "music-video" === h && (p = 371),
        (a = a.substr(1)),
        (0, l.jsx)("iframe", {
            className: s()(x.li, t),
            src: w.EMBED(a, r ? "dark" : "light", o),
            style: { maxWidth: 660, minWidth: 300, width: "100%", height: p },
            frameBorder: 0,
            sandbox: "allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation",
            allow: "encrypted-media *; fullscreen *; clipboard-write",
        })
    );
}
var b = n(338717),
    I = n(643612),
    C = n(373570),
    S = n(731068);
let A = RegExp("^music\\.amazon\\.(?:com|co\\.uk|de|co\\.jp|es|fr|it|com\\.au|in|ca|com\\.mx|com\\.br)");
function j(e) {
    let t = null,
        n = null,
        l = null;
    try {
        ((t = (l = c.qg(e, !0)).host), (n = l.pathname));
    } catch (e) {
        return null;
    }
    return null != l && A.test(t ?? "") && null != n ? l : null;
}
function P(e) {
    let {
        className: t,
        embed: { url: n, thumbnail: r },
    } = e;
    if (null == n || null == r) return null;
    let i = j(n);
    if (null == i) return null;
    let a = i.query.iframe_url;
    if (null == a || Array.isArray(a) || null == j(a)) return null;
    let { width: o, height: d } = r,
        u = o,
        h = d;
    return (
        (o > 500 || d > 400) && (o > d ? ((u = 500), (h = (500 * d) / o)) : ((u = (400 * o) / d), (h = 400))),
        (0, l.jsx)("iframe", {
            className: s()(x.FS, t),
            src: a,
            style: { width: u, height: h },
            frameBorder: 0,
            sandbox:
                "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
        })
    );
}
var L = n(892414),
    N = n(445386);
(n(323874), n(14289), n(35956));
let E = "https://w.soundcloud.com";
class T {
    iframe;
    origin;
    onPlaybackChange;
    state = { playing: !1, ended: !1 };
    retry;
    constructor(e, t, n) {
        ((this.iframe = e), (this.origin = t), (this.onPlaybackChange = n));
    }
    command(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.iframe.contentWindow?.postMessage(JSON.stringify({ method: e, value: t }), this.origin);
    }
    listen = () => {
        for (let e of ["ready", "play", "pause", "finish"]) this.command("addEventListener", e);
    };
    pause = () => this.command("pause");
    get paused() {
        return !this.state.playing;
    }
    get ended() {
        return this.state.ended;
    }
    receive = (e) => {
        let t;
        if (e.origin !== E || e.origin !== this.origin || e.source !== this.iframe.contentWindow) return;
        try {
            t = "string" == typeof e.data ? JSON.parse(e.data) : e.data;
        } catch {
            return;
        }
        if (null == t || "object" != typeof t) return;
        if ("ready" === t.method) {
            (window.clearInterval(this.retry), (this.retry = void 0), this.listen());
            return;
        }
        if ("play" !== t.method && "pause" !== t.method && "finish" !== t.method) return;
        let n = { playing: "play" === t.method, ended: "finish" === t.method },
            l = n.playing !== this.state.playing || n.ended !== this.state.ended;
        ((this.state = n), l && this.onPlaybackChange(n.playing));
    };
    handleLoad = () => {
        (window.clearInterval(this.retry), this.listen(), (this.retry = window.setInterval(this.listen, 1e3)));
    };
    connect() {
        return (
            window.addEventListener("message", this.receive),
            this.handleLoad(),
            () => {
                (window.clearInterval(this.retry), window.removeEventListener("message", this.receive));
            }
        );
    }
}
let k = "https://www.tiktok.com";
class M {
    iframe;
    origin;
    onPlaybackChange;
    state = { playing: !1, ended: !1 };
    constructor(e, t, n) {
        ((this.iframe = e), (this.origin = t), (this.onPlaybackChange = n));
    }
    pause = () => {
        this.iframe.contentWindow?.postMessage({ type: "pause", "x-tiktok-player": !0 }, this.origin);
    };
    get paused() {
        return !this.state.playing;
    }
    get ended() {
        return this.state.ended;
    }
    receive = (e) => {
        if (e.origin !== k || e.origin !== this.origin || e.source !== this.iframe.contentWindow) return;
        let t = e.data;
        if (
            null == t ||
            "object" != typeof t ||
            !0 !== t["x-tiktok-player"] ||
            "onStateChange" !== t.type ||
            ![-1, 0, 1, 2].includes(t.value)
        )
            return;
        let n = { playing: 1 === t.value, ended: 0 === t.value },
            l = n.playing !== this.state.playing || n.ended !== this.state.ended;
        ((this.state = n), l && this.onPlaybackChange(n.playing));
    };
    handleLoad = () => void 0;
    connect() {
        return (
            window.addEventListener("message", this.receive), () => window.removeEventListener("message", this.receive)
        );
    }
}
let R = "https://www.youtube.com";
class W {
    iframe;
    origin;
    onPlaybackChange;
    state = { playing: !1, ended: !1 };
    retry;
    constructor(e, t, n) {
        ((this.iframe = e), (this.origin = t), (this.onPlaybackChange = n));
    }
    command(e) {
        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.post({ event: "command", func: e, args: t });
    }
    post(e) {
        this.iframe.contentWindow?.postMessage(
            JSON.stringify({ ...e, id: this.iframe.id, channel: "widget" }),
            this.origin,
        );
    }
    listen = () => {
        (this.post({ event: "listening" }), this.command("addEventListener", ["onStateChange"]));
    };
    pause = () => this.command("pauseVideo");
    get paused() {
        return !this.state.playing;
    }
    get ended() {
        return this.state.ended;
    }
    receive = (e) => {
        let t;
        if (e.origin !== R || e.origin !== this.origin || e.source !== this.iframe.contentWindow) return;
        try {
            t = "string" == typeof e.data ? JSON.parse(e.data) : e.data;
        } catch {
            return;
        }
        if (
            null == t ||
            "object" != typeof t ||
            (["onReady", "initialDelivery", "infoDelivery", "alreadyInitialized"].includes(t.event) &&
                (window.clearInterval(this.retry), (this.retry = void 0)),
            "onReady" === t.event && this.command("addEventListener", ["onStateChange"]),
            "initialDelivery" !== t.event && "infoDelivery" !== t.event && "onStateChange" !== t.event)
        )
            return;
        let n = "onStateChange" !== t.event && null != t.info && "object" == typeof t.info ? t.info : {},
            l = "onStateChange" === t.event ? t.info : n.playerState;
        if (![1, 2, 0, 5, -1].includes(l)) return;
        let r = { playing: 1 === l, ended: 0 === l },
            i = r.playing !== this.state.playing || r.ended !== this.state.ended;
        ((this.state = r), i && this.onPlaybackChange(r.playing));
    };
    handleLoad = () => {
        (window.clearInterval(this.retry), this.listen(), (this.retry = window.setInterval(this.listen, 1e3)));
    };
    connect() {
        return (
            window.addEventListener("message", this.receive),
            this.handleLoad(),
            () => {
                (window.clearInterval(this.retry), window.removeEventListener("message", this.receive));
            }
        );
    }
}
let U = [
    {
        getOrigin: function (e) {
            try {
                let t = new URL(e ?? "");
                return t.origin === R && t.pathname.startsWith("/embed/") ? t.origin : null;
            } catch {
                return null;
            }
        },
        formatSrc: function (e, t) {
            let n = new URL(e);
            return (n.searchParams.set("enablejsapi", "1"), n.searchParams.set("origin", t), n.toString());
        },
        createConnection: (e, t, n) => new W(e, t, n),
    },
    {
        getOrigin: function (e) {
            try {
                let t = new URL(e ?? "");
                return t.origin === k && /^\/player\/v1\/\d+\/?$/.test(t.pathname) ? t.origin : null;
            } catch {
                return null;
            }
        },
        formatSrc: (e) => e,
        createConnection: (e, t, n) => new M(e, t, n),
    },
    {
        getOrigin: function (e) {
            try {
                let t = new URL(e ?? "");
                return t.origin === E && ("/player" === t.pathname || "/player/" === t.pathname) ? t.origin : null;
            } catch {
                return null;
            }
        },
        formatSrc: (e) => e,
        createConnection: (e, t, n) => new T(e, t, n),
    },
];
function O(e) {
    return U.find((t) => null != t.getOrigin(e));
}
function V(e) {
    return null != O(e);
}
class H {
    connection;
    constructor(e) {
        this.connection = e;
    }
    static create(e, t, n) {
        let l = O(t),
            r = l?.getOrigin(t);
        return null == l || null == r ? null : new H(l.createConnection(e, r, n));
    }
    pause = () => this.connection.pause();
    get paused() {
        return this.connection.paused;
    }
    get ended() {
        return this.connection.ended;
    }
    handleLoad = () => this.connection.handleLoad();
    connect = () => this.connection.connect();
}
n(508300);
var _ = n(607470);
n(739034);
var D = n(146587);
function $(e) {
    let {
            poster: t,
            src: n,
            width: i,
            height: s,
            naturalWidth: a,
            naturalHeight: o,
            play: d = !0,
            className: u,
            alt: h,
            responsive: c,
        } = e,
        p = r.useRef(null);
    return (r.useEffect(() => {
        let { current: e } = p;
        d
            ? e?.play()?.catch((e) => {
                  if (!(e instanceof DOMException) || "NotAllowedError" !== e.name) throw e;
              })
            : e?.pause();
    }, [d]),
    (a <= 6016 && o <= 3384) || (a <= 3384 && o <= 6016))
        ? (0, l.jsx)(_.A, {
              ref: p,
              className: u,
              poster: t,
              src: n,
              width: i,
              height: s,
              responsive: c,
              muted: !0,
              loop: !0,
              autoPlay: d,
              playsInline: !0,
              preload: "none",
              "aria-label": h,
          })
        : (0, l.jsx)("img", { alt: "", src: t, width: i, height: s });
}
function K(e) {
    let {
        src: t,
        poster: n,
        naturalWidth: r,
        naturalHeight: i,
        responsive: s,
        autoPlay: a,
        className: o,
        playable: d = !0,
        renderImageComponent: u,
        alt: h = D.intl.string(D.t.I5gL2H),
        sourceMetadata: c,
        ...p
    } = e;
    return (0, l.jsx)(I.G.Consumer, {
        children: (e) =>
            u({
                ...p,
                alt: h,
                src: n,
                containerClassName: o,
                autoPlay: a,
                animated: d,
                freeze: !0,
                responsive: s,
                renderAccessory: e,
                tabIndex: d ? 0 : -1,
                dataSafeSrc: t,
                children(e) {
                    let { src: n, size: a, animating: u, alt: h } = e;
                    return (0, l.jsx)($, {
                        alt: h,
                        className: o,
                        poster: n,
                        src: t,
                        width: a.width,
                        height: a.height,
                        naturalWidth: r,
                        naturalHeight: i,
                        responsive: s,
                        play: d && u,
                    });
                },
                sourceMetadata: c,
                analyticsSource: "LazyGIFV",
            }),
    });
}
var F = n(282988),
    G = n(875149),
    z = n(315674),
    q = n(269849),
    Y = n(383055),
    B = n(349878),
    J = n(114212),
    Q = n(343552),
    X = n(302031);
function Z(e) {
    return null != e && "open.spotify.com" === e;
}
var ee = n(628137),
    et = n(272984);
function en(e) {
    let {
        className: t,
        embed: { url: n },
    } = e;
    if (null == n) return null;
    let r = null,
        i = null;
    try {
        let e = c.qg(n.replace(/intl-[^/]+\//, ""), !0);
        ((r = e.host), (i = e.pathname));
    } catch (e) {
        return null;
    }
    if (!Z(r) || null == i) return null;
    let a = i.split("/"),
        o = null != a[1] ? a[1].toLowerCase() : null,
        d = s()(x.IL, t);
    if ("user" === o) {
        let e = null != a[3] ? a[3].toLowerCase() : null,
            t = a[4];
        return "playlist" !== e || null == t
            ? null
            : (0, l.jsx)(ee.A, { className: d, resourceType: et.M0.PLAYLIST, resourceId: t });
    }
    let u = (0, et.NJ)(o),
        h = a[2];
    return null == u || null == h ? null : (0, l.jsx)(ee.A, { className: d, resourceType: u, resourceId: h });
}
var el = n(734057),
    er = n(644447),
    ei = n(129230),
    es = n(5377),
    ea = n(659674),
    eo = n(515718),
    ed = n(998218),
    eu = n(912051),
    eh = n(693942);
function ec(e) {
    let { allowFullScreen: t, ref: n, ...r } = e,
        i = t ? `${eh.PE} allow-fullscreen` : eh.PE;
    return (0, l.jsx)("iframe", {
        ref: n,
        className: x.Qu,
        allow: t ? "autoplay; fullscreen" : "autoplay",
        frameBorder: 0,
        scrolling: "no",
        sandbox: i,
        allowFullScreen: t,
        ...r,
    });
}
function ep(e) {
    var t, n, i;
    let s,
        a,
        o,
        d,
        u,
        h,
        c,
        { provider: p, src: m, autoMute: g, ...y } = e,
        f = r.useRef(null),
        w =
            ((t = p === eh.mt.TIKTOK),
            (s = r.useRef(!1)),
            (a = r.useCallback(() => {
                s.current = !0;
            }, [])),
            (o = r.useCallback(
                (e) => {
                    "https://www.tiktok.com" === e.origin &&
                        e.source === f.current?.contentWindow &&
                        null != e.data &&
                        "object" == typeof e.data &&
                        !0 === e.data["x-tiktok-player"] &&
                        "onPlayerReady" === e.data.type &&
                        (g && f.current?.contentWindow?.postMessage({ type: "mute", "x-tiktok-player": !0 }, e.origin),
                        s.current ||
                            f.current?.contentWindow?.postMessage({ type: "play", "x-tiktok-player": !0 }, e.origin));
                },
                [g, f],
            )),
            r.useEffect(() => {
                if (t) return (window.addEventListener("message", o), () => window.removeEventListener("message", o));
            }, [t, o]),
            a),
        x = null != r.useContext(L.zR) && V(m),
        v = (0, eh.x7)(m, p, { autoMute: g }),
        b = x ? ((n = window.location.origin), O(v)?.formatSrc(v, n) ?? v) : v,
        I =
            ((i = p === eh.mt.TIKTOK ? w : void 0),
            (d = r.useRef(null)),
            (u = r.useCallback(() => d.current?.handleLoad(), [])),
            (h = r.useCallback(() => {
                (i?.(), d.current?.pause());
            }, [i])),
            (c = (0, L.b5)(h, !1, x)),
            r.useEffect(() => {
                let e = f.current;
                if (!x || null == e || null == c) return;
                let t = H.create(e, b, (e) => {
                    null != t && c.playback(t, e);
                });
                if (null == t) return;
                d.current = t;
                let n = t.connect();
                return () => {
                    (n(), (d.current = null));
                };
            }, [f, x, b, c]),
            u),
        C = r.useId();
    return (0, l.jsx)(ec, {
        ref: f,
        id: C,
        src: b,
        ...y,
        onLoad: x
            ? (e) => {
                  (y.onLoad?.(e), I());
              }
            : y.onLoad,
    });
}
var em = n(183129);
let eg = ["sessionshare.sp-int.playstation.com", "session-share.playstation.com"],
    ey = ["PlayStation"];
function ef(e) {
    let t = e.embed.url,
        n = e.embed.provider?.name;
    if (null == t || null == n) return null;
    let r = null;
    try {
        r = c.qg(t, !0);
    } catch (e) {
        return null;
    }
    let i = (function (e, t) {
        let { host: n, pathname: l } = t,
            r = [];
        if ((null != l && (r = l.split("/")), "PlayStation" === e)) {
            let e;
            if (null == n || !eg.includes(n) || 2 !== r.length) return null;
            let t = r[1];
            return {
                embedUrl: ((e = D.intl.currentLocale), `https://${n}/embed/${t}?locale=${e}`),
                style: { width: 400, height: 300, borderRadius: 6 },
            };
        }
        return null;
    })(n, r);
    return null == i
        ? null
        : (0, l.jsx)("iframe", {
              src: i.embedUrl,
              className: s()(em.u, e.className),
              style: i.style,
              sandbox:
                  "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
          });
}
var ew = n(692051),
    ex = n(838541),
    ev = n(768570),
    eb = n(165648);
function eI(e) {
    let t = ed.A.toURLSafe(e);
    return null == t ? e : (t.searchParams.set("format", "png"), t.toString());
}
function eC(e) {
    let {
            className: t,
            iframeWrapperClassName: n,
            maxWidth: i,
            maxHeight: a,
            thumbnail: o,
            video: d,
            provider: u,
            allowFullScreen: h = !0,
            responsive: c = !1,
            renderImageComponent: p,
            renderVideoComponent: m,
            renderLinkComponent: g,
            playable: y = !0,
            autoPlay: f = !1,
            autoMute: w,
            volume: v,
            onPlay: b,
            onPause: I,
            onEnded: C,
            onControlsHide: S,
            onControlsShow: A,
            onVolumeChange: j,
            onMute: P,
            disableClickToUnmute: N,
            href: E,
            placeholder: T,
            placeholderVersion: k,
            sourceMetadata: M,
        } = e,
        [R, W] = r.useState(f),
        U = r.useRef(null);
    (0, L.vL)(U);
    let O = r.useContext(L.oH),
        H = null != r.useContext(L.zR) && V(d?.url),
        _ = null != d && null == d.proxyURL,
        { start: D } = (0, z.A)(() => W(!1), _ && !H);
    function $(e) {
        (e.preventDefault(), e.stopPropagation(), b?.(!1), W(!0), D());
    }
    let { width: K, height: F } = o;
    null != d && ((K = d.width), (F = d.height));
    let q = (0, eo.Uj)({ width: K, height: F, maxWidth: i, maxHeight: a });
    ((K = Math.max(q.width, 150)), (F = Math.max(q.height, 144)));
    let Y = (0, er.E)(o);
    if (null != d && null != d.proxyURL)
        return (0, l.jsx)("div", {
            ref: U,
            className: s()(x.pu, t, { [x.yx]: O }),
            children: m({
                poster: Y,
                src: d.proxyURL,
                placeholder: T,
                placeholderVersion: k,
                width: K,
                height: F,
                responsive: c,
                autoPlay: f,
                onEnded: C,
                naturalWidth: d.width,
                naturalHeight: d.height,
                onVolumeChange: j,
                playable: y,
                autoMute: w,
                volume: v,
                onPlay: b,
                onPause: I,
                onMute: P,
                onControlsHide: S,
                onControlsShow: A,
                disableClickToUnmute: N,
                sourceMetadata: M,
            }),
        });
    if (R && null != d) {
        let e,
            r = !0 === w || ("function" == typeof w && w()),
            o = { width: K, height: F },
            p = { width: K, height: F };
        if (c) {
            let t = 0 !== K ? F / K : 1;
            ((o = { maxWidth: i, maxHeight: a, width: void 0, height: void 0 }),
                (p = { paddingBottom: `${100 * t}%`, maxWidth: K }),
                (e = { position: "absolute", top: 0, left: 0, maxWidth: K, maxHeight: F }));
        }
        return (0, l.jsx)("div", {
            ref: U,
            className: s()(t, { [x.yx]: O }),
            style: O ? void 0 : o,
            children: (0, l.jsx)("div", {
                className: s()(x.pu, n, { [x.yx]: O }),
                style: O ? void 0 : p,
                children: (0, l.jsx)(ep, {
                    provider: u,
                    src: d.url,
                    style: O ? void 0 : e,
                    width: K,
                    height: F,
                    allowFullScreen: h,
                    autoMute: r,
                }),
            }),
        });
    }
    return (0, l.jsxs)("div", {
        ref: U,
        className: s()(x.pu, t),
        style: c ? { maxWidth: K } : { width: K, height: F },
        children: [
            p({
                src: Y,
                width: K,
                height: F,
                maxWidth: K,
                maxHeight: F,
                responsive: c,
                containerClassName: x.tW,
                imageClassName: x.jq,
                placeholder: T,
                placeholderVersion: k,
                onClick: y && null != d ? $ : null,
                sourceMetadata: M,
                analyticsSource: "EmbedVideo",
            }),
            (0, l.jsx)("div", {
                className: x._W,
                children: (0, l.jsx)("div", {
                    className: x.Fo,
                    children: y
                        ? (0, l.jsx)(G.A, {
                              onPlay: null != d ? $ : null,
                              externalURL: E,
                              renderLinkComponent: g,
                              messageId: M?.message?.id,
                              channelId: M?.message?.channel_id,
                          })
                        : null,
                }),
            }),
        ],
    });
}
function eS(e) {
    let {
        className: t,
        href: n,
        autoPlay: r,
        maxWidth: i,
        maxHeight: a,
        thumbnail: o,
        video: d,
        renderImageComponent: u,
        responsive: h,
        alt: c,
        disableAltTextDisplay: p = !1,
        playable: m = !0,
        hiddenSpoilers: g,
        placeholder: y,
        placeholderVersion: f,
        sourceMetadata: w,
    } = e;
    return (0, l.jsx)(K, {
        className: s()(x.pu, t),
        original: n,
        poster: (0, er.E)(o),
        src: (0, er.E)(d),
        alt: c,
        width: o.width,
        height: o.height,
        naturalHeight: d.height,
        naturalWidth: d.width,
        maxWidth: i,
        maxHeight: a,
        responsive: h,
        autoPlay: r,
        playable: m,
        renderImageComponent: u,
        hiddenSpoilers: g,
        disableAltTextDisplay: p,
        placeholder: y,
        placeholderVersion: f,
        sourceMetadata: w,
    });
}
function eA(e) {
    let {
            images: t,
            message: n,
            autoPlayGif: i,
            hiddenSpoiler: s,
            isVisible: a,
            sourceMetadata: o,
            renderImageComponent: d,
        } = e,
        { disableAnimations: u } = r.useContext(ew.Y),
        { srcToOnClickOverride: h, srcToHandlePreloadImage: c } = r.useMemo(
            () =>
                (0, q.o)(
                    t.map((e) => ({ ...(0, S.oU)(e, o, "IMAGE"), original: e.url, srcIsAnimated: e.srcIsAnimated })),
                    {},
                    "Embed",
                ),
            [t, o],
        ),
        m = r.useMemo(
            () =>
                t.map((e, t) => {
                    let r = (0, er.E)(e);
                    return {
                        message: n,
                        item: {
                            uniqueId: `${e.url}--${t}`,
                            originalItem: e,
                            type: "IMAGE",
                            downloadUrl: e.url,
                            width: e.width,
                            height: e.height,
                            srcIsAnimated: e.srcIsAnimated,
                        },
                        autoPlayGif: i && !u && !s,
                        onClick: h[r],
                        handlePreloadImage: c[r],
                        getObscureReason: () => null,
                        renderImageComponent: (t) =>
                            (0, l.jsx)(l.Fragment, {
                                children: d({
                                    ...t,
                                    src: r,
                                    original: e.url,
                                    alt:
                                        null == e.description || "" === e.description
                                            ? D.intl.string(D.t.X4IxWL)
                                            : e.description,
                                    disableAltTextDisplay: null == e.description || "" === e.description,
                                    mosaicStyleAlt: !0,
                                    placeholder: e.placeholder,
                                    placeholderVersion: e.placeholderVersion,
                                    srcIsAnimated: e.srcIsAnimated,
                                    hiddenSpoilers: s,
                                    shouldLink: a && t.shouldLink,
                                    sourceMetadata: o,
                                    analyticsSource: "Embed",
                                }),
                            }),
                        renderVideoComponent: p.tEg,
                        renderAudioComponent: p.tEg,
                        renderPlaintextFilePreview: p.tEg,
                        renderGenericFileComponent: p.tEg,
                        gifFavoriteButton: (0, Q.bu)(e.url, e),
                        canRemoveItem: !1,
                        canEditItem: !1,
                        onRemoveItem: p.tEg,
                        onEditItem: p.tEg,
                    };
                }),
            [t, n, i, u, s, a, h, c, o, d],
        );
    return (0, l.jsx)("div", { className: x.W$, children: (0, l.jsx)(B.A, { hideClipMessageNotice: !0, items: m }) });
}
class ej extends r.PureComponent {
    static defaultProps = {
        hideMedia: !1,
        allowFullScreen: !0,
        maxThumbnailWidth: 80,
        maxThumbnailHeight: 80,
        embedIndex: 0,
    };
    state = {
        isVisible: null == this.props.obscureReason,
        videoControlsShown: !1,
        sourceMetadata: {
            message: this.props.message,
            identifier: { type: "embed", embedIndex: this.props.embedIndex },
        },
        ...(0, ea.ds)(this.props.embed),
    };
    renderProvider() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { provider: t },
                renderLinkComponent: n,
                message: r,
            } = this.props;
        return null == t
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, l.jsx)("div", {
                    className: s()(x.zC, x.aK),
                    children: this.renderContentPlaceholder({ width: 80, height: 18 }),
                })
              : (0, l.jsx)("div", {
                    className: s()(x.zC, x.aK),
                    children:
                        null != t.url
                            ? n({
                                  className: x.Cj,
                                  href: t.url,
                                  tabIndex: e ? 0 : -1,
                                  children: t.name,
                                  target: "_blank",
                                  rel: "noreferrer noopener",
                                  messageId: r?.id,
                                  channelId: r?.channel_id,
                              })
                            : (0, l.jsx)("span", { children: t.name }),
                });
    }
    renderAuthor() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { author: t },
                renderLinkComponent: n,
                message: r,
                autoPlayGif: i,
            } = this.props;
        return null == t
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, l.jsx)("div", {
                    className: s()(x.rN, x.aK),
                    children: this.renderContentPlaceholder({ width: 150, height: 18 }),
                })
              : (0, l.jsx)(ew.Y.Consumer, {
                    children: (a) => {
                        let { disableAnimations: o } = a;
                        return (0, l.jsxs)("div", {
                            className: s()(x.rN, x.aK),
                            children: [
                                null != t.iconProxyURL
                                    ? (0, l.jsx)("img", {
                                          alt: "",
                                          className: x.SG,
                                          src: i && !o ? t.iconProxyURL : eI(t.iconProxyURL),
                                      })
                                    : null,
                                null != t.url
                                    ? n({
                                          className: x.av,
                                          href: t.url,
                                          tabIndex: e ? 0 : -1,
                                          children: t.name,
                                          target: "_blank",
                                          rel: "noreferrer noopener",
                                          messageId: r?.id,
                                          channelId: r?.channel_id,
                                      })
                                    : (0, l.jsx)("span", { className: x.QQ, children: t.name }),
                            ],
                        });
                    },
                });
    }
    renderContentPlaceholder(e) {
        let { width: t, height: n } = e;
        return (0, l.jsx)(J.F, { className: x.Jl, width: t, height: n, opacity: 0.3 });
    }
    renderTitle() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            { embed: t, renderLinkComponent: n, renderTitle: r, message: i } = this.props,
            { rawTitle: a, url: o } = t;
        return null == a
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, l.jsx)("div", {
                    className: s()(x.gt, x.aK),
                    children: this.renderContentPlaceholder({ width: 400, height: 30 }),
                })
              : (0, l.jsx)("div", {
                    className: s()(x.gt, x.aK),
                    children:
                        null != o
                            ? n({
                                  className: x.kv,
                                  href: o,
                                  tabIndex: e ? 0 : -1,
                                  children: r(t, a),
                                  target: "_blank",
                                  rel: "noreferrer noopener",
                                  messageId: i?.id,
                                  channelId: i?.channel_id,
                              })
                            : r(t, a),
                });
    }
    renderDescription() {
        let { embed: e, renderDescription: t } = this.props,
            { rawDescription: n } = e;
        return null == n
            ? null
            : (0, l.jsx)("div", {
                  className: s()(x.cD, x.aK),
                  children: this.shouldShowStaticPlaceholder
                      ? this.renderContentPlaceholder({ width: 400, height: 50 })
                      : t(e, n, !1),
              });
    }
    renderThumbnail() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { thumbnail: t },
                maxThumbnailWidth: n,
                maxThumbnailHeight: r,
                renderImageComponent: i,
                autoPlayGif: s,
            } = this.props,
            { sourceMetadata: a } = this.state;
        return null == t
            ? null
            : (0, l.jsx)(ew.Y.Consumer, {
                  children: (l) => {
                      let { disableAnimations: o } = l;
                      return i({
                          containerClassName: x.ad,
                          src: (0, er.E)(t),
                          original: t.url,
                          width: t.width,
                          height: t.height,
                          maxWidth: n,
                          maxHeight: r,
                          shouldLink: e,
                          autoPlay: s && !o,
                          srcIsAnimated: t.srcIsAnimated,
                          placeholder: t.placeholder,
                          placeholderVersion: t.placeholderVersion,
                          alt:
                              null == t.description || "" === t.description ? D.intl.string(D.t.X4IxWL) : t.description,
                          disableAltTextDisplay: null == t.description || "" === t.description,
                          mosaicStyleAlt: !0,
                          sourceMetadata: a,
                          analyticsSource: "Embed",
                      });
                  },
              });
    }
    renderFields() {
        let { embed: e } = this.props,
            { fields: t } = e;
        if (null == t || 0 === t.length) return null;
        let n = [],
            r = null;
        for (let { rawName: l, rawValue: i, inline: s } of t)
            (s || null == r || (n.push(r), (r = null)),
                null == r && (r = []),
                r.push([this.props.renderTitle(e, l), this.props.renderDescription(e, i, !0)]),
                (3 !== r.length && s) || (n.push(r), (r = null)));
        return (
            null != r && n.push(r),
            (0, l.jsx)("div", {
                className: x.j0,
                children: n.map((e, t) => {
                    let { length: n } = e;
                    return e.map((e, r) => {
                        let i,
                            s,
                            [a, o] = e;
                        return (0, l.jsxs)(
                            "div",
                            {
                                className: x.Me,
                                style: { gridColumn: ((s = r * (i = 12 / n)), `${s + 1} / ${s + i + 1}`) },
                                children: [
                                    (0, l.jsx)("div", { className: x.$L, children: a }),
                                    (0, l.jsx)("div", { className: x.VN, children: o }),
                                ],
                            },
                            `${t}-${r}`,
                        );
                    });
                }),
            })
        );
    }
    renderImages() {
        let { hiddenSpoiler: e = !1, isVisible: t = !0 } =
                arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            { embed: n, message: r, renderImageComponent: i, autoPlayGif: s } = this.props,
            { sourceMetadata: a } = this.state,
            { images: o } = n;
        return null == o || null == r
            ? null
            : (0, l.jsx)(eA, {
                  images: o,
                  message: r,
                  autoPlayGif: s,
                  hiddenSpoiler: e,
                  isVisible: t,
                  sourceMetadata: a,
                  renderImageComponent: i,
              });
    }
    handleImageHover() {
        let e = el.A.getChannel(this.props.message?.channel_id);
        ei.default.track(p.HAw.IMAGE_HOVERED, {
            guild_id: e?.guild_id,
            channel_id: e?.id,
            image_recommendations_shown: !1,
        });
    }
    renderImage() {
        let {
                hiddenSpoiler: e = !1,
                isVisible: t = !0,
                image: n,
                alt: r = D.intl.string(D.t.X4IxWL),
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            { renderImageComponent: i, className: a, autoPlayGif: o } = this.props,
            { maxMediaWidth: d, maxMediaHeight: u, sourceMetadata: h } = this.state;
        if (null == n) return null;
        let c = (0, C.yt)(null != n.url && "" !== n.url ? n.url : (0, er.E)(n), n.srcIsAnimated),
            p = {
                containerClassName: s()(a, x.W$, x.Lw),
                src: (0, er.E)(n),
                alt: null == n.description || "" === n.description ? r : n.description,
                responsive: !0,
                limitResponsiveWidth: !0,
                width: n.width,
                height: n.height,
                maxWidth: d,
                maxHeight: u,
                original: n.url,
                shouldLink: t,
                disableAltTextDisplay: null == n.description || "" === n.description,
                hiddenSpoilers: e,
                placeholder: n.placeholder,
                placeholderVersion: n.placeholderVersion,
                srcIsAnimated: n.srcIsAnimated,
                mosaicStyleAlt: !0,
            },
            m = n.url.split(".").pop()?.split("?")[0] ?? "";
        return (
            "jpg" === m && (m = "jpeg"),
            (0, l.jsx)(I.G.Consumer, {
                children: (t) =>
                    (0, l.jsx)(
                        ew.Y.Consumer,
                        {
                            children: (n) => {
                                let { disableAnimations: l } = n;
                                return i({
                                    ...p,
                                    autoPlay: o && !l && !e,
                                    renderAccessory: c ? t : null,
                                    onMouseEnter: () => this.handleImageHover(),
                                    sourceMetadata: h,
                                    analyticsSource: "Embed",
                                });
                            },
                        },
                        n.url,
                    ),
            })
        );
    }
    renderVideo() {
        let {
                gifv: e = !1,
                isVisible: t = !0,
                hiddenSpoiler: n = !1,
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            {
                embed: { url: r, thumbnail: i, video: s, provider: a },
                renderVideoComponent: o,
                renderImageComponent: d,
                renderLinkComponent: u,
                allowFullScreen: h,
                autoPlayGif: c,
                obscureReason: p,
            } = this.props,
            { maxMediaWidth: m, maxMediaHeight: g, sourceMetadata: y } = this.state;
        if (null == r || null == i) return null;
        if (e)
            return null == s
                ? null
                : (0, l.jsx)(ew.Y.Consumer, {
                      children: (e) => {
                          let { disableAnimations: a } = e;
                          return (0, l.jsx)(eS, {
                              className: x.W$,
                              href: r,
                              thumbnail: i,
                              video: s,
                              maxWidth: m,
                              maxHeight: g,
                              responsive: !0,
                              autoPlay: !n && c && !a && t,
                              renderImageComponent: d,
                              playable: t,
                              hiddenSpoilers: n,
                              disableAltTextDisplay: null != p,
                              placeholder: s.placeholder,
                              placeholderVersion: s.placeholderVersion,
                              sourceMetadata: y,
                          });
                      },
                  });
        let f = () => {
                this.setState({ videoControlsShown: !0 });
            },
            w = () => {
                this.setState({ videoControlsShown: !1 });
            },
            v = (0, l.jsx)(eC, {
                className: x.W$,
                href: r,
                allowFullScreen: h,
                thumbnail: i,
                video: s,
                provider: (0, ea.QY)(a?.name, s?.url),
                maxWidth: m,
                maxHeight: g,
                responsive: !0,
                renderImageComponent: d,
                renderVideoComponent: o,
                renderLinkComponent: u,
                onControlsShow: f,
                onControlsHide: w,
                playable: t && !n,
                placeholder: s?.placeholder,
                placeholderVersion: s?.placeholderVersion,
                sourceMetadata: y,
            }),
            b = this.props.message?.id,
            I = this.props.message?.channel_id,
            C = s?.proxyURL == null && V(s?.url);
        if (null == s || (!C && null == s.proxyURL) || null == b || null == I) return v;
        let S = (0, eo.Uj)({ width: s.width, height: s.height, maxWidth: m, maxHeight: g });
        return (0, l.jsx)(N.A, {
            id: `embed:${b}:${r}`,
            kind: C ? "iframe" : void 0,
            messageId: b,
            channelId: I,
            source: { kind: "embed", key: r },
            onContextMenu: this.props.onMediaContextMenu,
            disabled: !t || n,
            width: S.width,
            height: S.height,
            children: v,
        });
    }
    renderFooter() {
        let { autoPlayGif: e } = this.props,
            { footer: t, timestamp: n } = this.props.embed;
        return null != t
            ? (0, l.jsx)(ew.Y.Consumer, {
                  children: (r) => {
                      let { disableAnimations: i } = r;
                      return (0, l.jsxs)("div", {
                          className: s()(x.te, x.aK),
                          children: [
                              null != t.iconProxyURL && "" !== t.iconProxyURL
                                  ? (0, l.jsx)("img", {
                                        alt: "",
                                        className: x.mG,
                                        src: e && !i ? t.iconProxyURL : eI(t.iconProxyURL),
                                    })
                                  : null,
                              (0, l.jsxs)("span", {
                                  className: x.oy,
                                  children: [
                                      t.text,
                                      null != t.text && null != n
                                          ? (0, l.jsx)("span", { className: x.i8, children: "\u2022" })
                                          : null,
                                      null != n ? (0, es.mk)(n) : null,
                                  ],
                              }),
                          ],
                      });
                  },
              })
            : null != n
              ? (0, l.jsx)("div", {
                    className: s()(x.te, x.aK),
                    children: (0, l.jsx)("span", { className: x.oy, children: (0, es.mk)(n) }),
                })
              : void 0;
    }
    renderStaticPlaceholderMedia() {
        let { className: e, embed: t } = this.props,
            { maxMediaWidth: n, maxMediaHeight: r } = this.state,
            i = t.image ?? t.video;
        if (null == i) return null;
        let { width: s, height: a } = (0, eo.Uj)({ width: i.width, height: i.height, maxWidth: n, maxHeight: r });
        return (0, l.jsx)(o._, {
            className: e,
            readyState: p.Rv1.READY,
            src: "",
            width: s,
            height: a,
            maxWidth: n,
            maxHeight: r,
            mediaLayoutType: ex.d.STATIC,
            useFullWidth: !1,
            zoomable: !1,
        });
    }
    renderAudio(e) {
        let { audio: t, hiddenSpoiler: n, isVisible: r } = e,
            i = (0, l.jsx)(L.nK.Consumer, {
                children: (e) =>
                    (0, l.jsx)(F.Ay, {
                        width: e?.width,
                        src: t.proxyURL,
                        type: F.Ay.Types.AUDIO,
                        mimeType: null != t.contentType ? [t.contentType] : void 0,
                        autoPlay: !1,
                        playable: r && !n,
                        renderLinkComponent: Y.bU,
                    }),
            }),
            s = this.props.message?.id,
            a = this.props.message?.channel_id,
            o = this.props.embed.url;
        return null == s || null == a || null == o
            ? i
            : (0, l.jsx)(N.A, {
                  id: `embed-audio:${s}:${o}`,
                  messageId: s,
                  channelId: a,
                  source: { kind: "embed", key: o },
                  onContextMenu: this.props.onMediaContextMenu,
                  disabled: !r || n,
                  children: i,
              });
    }
    renderMedia() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { embed: t } = this.props,
            { isVisible: n } = this.state;
        if (this.shouldShowStaticPlaceholder) return this.renderStaticPlaceholderMedia();
        switch (t.type) {
            case p.Auw.GIFV:
                return this.renderVideo({ gifv: !0, hiddenSpoiler: e, isVisible: n });
            case p.Auw.AUDIO:
                if (null != t.audio) return this.renderAudio({ audio: t.audio, hiddenSpoiler: e, isVisible: n });
                return this.renderImage({ hiddenSpoiler: e, isVisible: n, image: t.image, alt: t.rawTitle });
            case p.Auw.VIDEO:
            default:
                if (null != t.video) return this.renderVideo({ gifv: !1, hiddenSpoiler: e, isVisible: n });
                if (null != t.images) return this.renderImages({ hiddenSpoiler: e, isVisible: n });
                return this.renderImage({ hiddenSpoiler: e, isVisible: n, image: t.image, alt: t.rawTitle });
        }
    }
    renderAll() {
        let e,
            { embed: t, hideMedia: n } = this.props,
            { isVisible: l } = this.state,
            r = this.renderProvider(l),
            i = this.renderAuthor(l),
            s = this.renderTitle(l),
            a = ev.Mg.has(t.type) ? null : this.renderDescription(),
            o = this.renderFields();
        n || (e = this.renderMedia(!l));
        let d = this.renderFooter(),
            u = null == e;
        return (
            (t.type === p.Auw.RICH || t.type === p.Auw.AUDIO) && (u = null == t.video),
            {
                provider: r,
                author: i,
                title: s,
                description: a,
                thumbnail: !n && u ? this.renderThumbnail(l) : null,
                fields: o,
                media: e,
                footer: d,
            }
        );
    }
    onReveal = () => {
        this.setState({ isVisible: !0 });
    };
    onToggleObscurity = () => {
        this.setState({ isVisible: !this.state.isVisible });
    };
    getMaxWidth(e) {
        let {
                embed: { image: t, images: n, video: l, type: r, thumbnail: i },
            } = this.props,
            { maxMediaWidth: s, maxMediaHeight: a } = this.state,
            o = t ?? l;
        if (null == o) return;
        let { width: d } = (0, eo.Uj)({ width: o.width, height: o.height, maxWidth: s, maxHeight: a });
        if (!e && (r === p.Auw.VIDEO || d >= 300)) return d + 32;
        if (r === p.Auw.RICH && void 0 !== n) return 520;
        if (r === p.Auw.GIFV) {
            let { width: e } = (0, eo.Uj)({
                width: l?.width ?? i?.width ?? 0,
                height: l?.height ?? i?.height ?? 0,
                maxWidth: s,
                maxHeight: a,
            });
            return e;
        }
    }
    getMinSize() {
        let { video: e } = this.props.embed;
        return null != e ? { minWidth: 150, minHeight: 144 } : void 0;
    }
    isInline() {
        let { hideMedia: e, embed: t } = this.props;
        return !e && (0, ea.NV)(t);
    }
    renderSuppressButton(e) {
        return (0, l.jsx)(d.D, {
            focusProps: { offset: { bottom: 4 } },
            className: x.PP,
            onClick: e,
            "aria-label": D.intl.string(D.t.GT3fNz),
            children: (0, l.jsx)(u.XSmallIcon, { size: "xs", color: "currentColor" }),
        });
    }
    renderInlineMediaEmbed = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                { obscureReason: n, className: r } = e.props,
                i = e.getMaxWidth(!0);
            return (0, l.jsx)("div", {
                "aria-hidden": t,
                className: s()(x.JY, r, {
                    [x.gT]: n === b.Oc.SPOILER,
                    [x.We]: e.shouldObscure,
                    [x.dK]: t,
                    [x.qU]: e.usesJustifiedAutoStyle(),
                }),
                style: { maxWidth: i },
                children: e.renderMedia(t),
            });
        };
    })();
    usesJustifiedAutoStyle() {
        let { embed: e } = this.props;
        return (
            e.type === p.Auw.IMAGE ||
            e.type === p.Auw.VIDEO ||
            e.type === p.Auw.GIFV ||
            ((e.type === p.Auw.RICH || e.type === p.Auw.ARTICLE) && (null != e.video || null != e.image))
        );
    }
    renderEmbedContent = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                { className: n, onSuppressEmbed: r, obscureReason: i } = e.props,
                {
                    provider: a,
                    author: o,
                    title: d,
                    description: u,
                    fields: h,
                    thumbnail: c,
                    media: p,
                    footer: m,
                } = e.renderAll();
            return (0, l.jsx)("article", {
                className: s()(n, x.vO, eb.PT, {
                    [x.dK]: t,
                    [x.o4]: i === b.Oc.SPOILER,
                    [x.q$]: e.shouldObscure,
                    [x.qU]: e.usesJustifiedAutoStyle(),
                }),
                "aria-hidden": t,
                style: { borderLeftColor: e.getEmbedColor(t), maxWidth: e.getMaxWidth(!1) },
                children: (0, l.jsx)("div", {
                    className: x.UT,
                    children: (0, l.jsxs)("div", {
                        className: s()({ [x.Vg]: !0, [x.$H]: null != c }),
                        children: [null != r ? e.renderSuppressButton(r) : null, a, o, d, u, h, p, c, m],
                    }),
                }),
            });
        };
    })();
    getEmbedColor(e) {
        let { color: t } = this.props.embed;
        return null == t || 0xffffff === t || e ? void 0 : (0, a.$k)(t, !0);
    }
    getSpoilerStyles(e) {
        let {
                embed: { image: t, images: n, video: l, type: r, rawDescription: i },
            } = this.props,
            { maxMediaWidth: s, maxMediaHeight: a } = this.state;
        if (!this.usesJustifiedAutoStyle()) return { justifySelf: "start", alignSelf: "start" };
        let o = e ? void 0 : this.getMaxWidth(!1);
        if (void 0 === o && void 0 === n && r !== p.Auw.RICH) {
            let e = t ?? l;
            if (void 0 !== e) {
                let { minWidth: t, minHeight: n } = this.getMinSize() ?? {},
                    { width: l } = (0, eo.Uj)({
                        width: e.width,
                        height: e.height,
                        maxWidth: s,
                        maxHeight: a,
                        minWidth: t,
                        minHeight: n,
                    });
                o = l;
            }
        }
        let d = 150 / (h.Ay.fontScale / 100),
            u = null != i ? (0, eu.W)(i) : 0,
            c = (i?.split("\n").length ?? 0) >= 5;
        return { maxWidth: void 0 === o || u >= d || c ? "max-content" : o, justifySelf: "auto" };
    }
    get shouldObscure() {
        let { obscureReason: e } = this.props;
        return null != e && b._K.has(e);
    }
    get shouldShowStaticPlaceholder() {
        let { shouldAgeVerify: e = !1 } = this.props;
        return this.shouldObscure && e;
    }
    render() {
        let { embed: e, obscureReason: t, className: n } = this.props;
        return null != e.provider && ey.includes(e.provider.name)
            ? (0, l.jsx)(ef, { embed: e, className: n })
            : (function (e) {
                    if (null == e.url || e.provider?.name !== "Spotify" || e.type !== p.Auw.LINK) return !1;
                    try {
                        let t = c.qg(e.url, !0).host;
                        return Z(t);
                    } catch (e) {
                        return !1;
                    }
                })(e)
              ? (0, l.jsx)(en, { embed: e, className: n })
              : e.provider?.name === "Amazon Music" && e.type === p.Auw.RICH
                ? (0, l.jsx)(P, { embed: e, className: n })
                : (function (e) {
                        if (
                            null == e.url ||
                            e.provider?.name !== "Apple Music" ||
                            (e.type !== p.Auw.ARTICLE && e.type !== p.Auw.LINK)
                        )
                            return !1;
                        try {
                            let t = c.qg(e.url, !0).host;
                            return m(t);
                        } catch (e) {
                            return !1;
                        }
                    })(e)
                  ? (0, l.jsx)(v, { embed: e, className: n })
                  : this.isInline()
                    ? null != t
                        ? (0, l.jsx)(X.Ay, {
                              type: X.Ay.Types.ATTACHMENT,
                              reason: t,
                              onReveal: this.onReveal,
                              onToggleObscurity: this.onToggleObscurity,
                              isSingleMosaicItem: !0,
                              containerStyles: this.getSpoilerStyles(!0),
                              obscurityControlClassName: s()({
                                  [x.yi]: this.state.isVisible && this.state.videoControlsShown,
                              }),
                              children: this.renderInlineMediaEmbed,
                          })
                        : this.renderInlineMediaEmbed()
                    : null != t
                      ? (0, l.jsx)(X.Ay, {
                            type: X.Ay.Types.EMBED,
                            onReveal: this.onReveal,
                            onToggleObscurity: this.onToggleObscurity,
                            reason: t,
                            isSingleMosaicItem: !0,
                            containerStyles: this.getSpoilerStyles(!1),
                            children: this.renderEmbedContent,
                        })
                      : this.renderEmbedContent();
    }
}
