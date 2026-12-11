(l.d(t, { rr: () => ew, Ay: () => eI }), l(321073));
var n = l(477900),
    r = l(582128),
    i = l(503698),
    s = l.n(i),
    a = l(317097),
    o = l(251843),
    d = l(939249),
    u = l(789645),
    h = l(775602),
    c = l(567243),
    m = l(652215);
function p(e) {
    return "music.apple.com" === e;
}
var g = l(855986),
    y = l(462887),
    f = l(413599);
let x = Object.freeze({
    EMBED: (e, t, l) => `https://embed.music.apple.com/${e}?theme=${t}&i=${null != l ? encodeURIComponent(l) : ""}`,
});
var w = l(411517);
function v(e) {
    let {
            className: t,
            embed: { url: l },
        } = e,
        r = (0, g.bG)([f.A], () => (0, y.M)(f.A.theme));
    if (null == l) return null;
    let i = null,
        a = null,
        o = null;
    try {
        let e = c.qg(l, !0);
        ((i = e.host), (a = e.pathname), (o = e.query.i ?? null), Array.isArray(o) && (o = o[0]));
    } catch (e) {
        return null;
    }
    if (!p(i) || null == a) return null;
    let d = /^\/([a-z]{2}(?:-[a-z]{2})?)\//.test(a) ? 2 : 1,
        u = a.split("/"),
        h = u[d]?.toLowerCase();
    null != o && (h = "song");
    let m = 450;
    return (
        "song" === h ? (m = 175) : "music-video" === h && (m = 371),
        (a = a.substr(1)),
        (0, n.jsx)("iframe", {
            className: s()(w.li, t),
            src: x.EMBED(a, r ? "dark" : "light", o),
            style: { maxWidth: 660, minWidth: 300, width: "100%", height: m },
            frameBorder: 0,
            sandbox: "allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation",
            allow: "encrypted-media *; fullscreen *; clipboard-write",
        })
    );
}
var b = l(338717),
    I = l(643612),
    A = l(373570),
    S = l(731068);
let C = RegExp("^music\\.amazon\\.(?:com|co\\.uk|de|co\\.jp|es|fr|it|com\\.au|in|ca|com\\.mx|com\\.br)");
function j(e) {
    let t = null,
        l = null,
        n = null;
    try {
        ((t = (n = c.qg(e, !0)).host), (l = n.pathname));
    } catch (e) {
        return null;
    }
    return null != n && C.test(t ?? "") && null != l ? n : null;
}
function N(e) {
    let {
        className: t,
        embed: { url: l, thumbnail: r },
    } = e;
    if (null == l || null == r) return null;
    let i = j(l);
    if (null == i) return null;
    let a = i.query.iframe_url;
    if (null == a || Array.isArray(a) || null == j(a)) return null;
    let { width: o, height: d } = r,
        u = o,
        h = d;
    return (
        (o > 500 || d > 400) && (o > d ? ((u = 500), (h = (500 * d) / o)) : ((u = (400 * o) / d), (h = 400))),
        (0, n.jsx)("iframe", {
            className: s()(w.FS, t),
            src: a,
            style: { width: u, height: h },
            frameBorder: 0,
            sandbox:
                "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
        })
    );
}
var P = l(892414),
    E = l(445386);
(l(323874), l(14289), l(35956));
let L = "https://www.youtube.com";
class T {
    iframe;
    origin;
    onPlaybackChange;
    state = { playing: !1, ended: !1 };
    retry;
    constructor(e, t, l) {
        ((this.iframe = e), (this.origin = t), (this.onPlaybackChange = l));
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
        if (e.origin !== L || e.origin !== this.origin || e.source !== this.iframe.contentWindow) return;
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
        let l = "onStateChange" !== t.event && null != t.info && "object" == typeof t.info ? t.info : {},
            n = "onStateChange" === t.event ? t.info : l.playerState;
        if (![1, 2, 0, 5, -1].includes(n)) return;
        let r = { playing: 1 === n, ended: 0 === n },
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
let M = [
    {
        getOrigin: function (e) {
            try {
                let t = new URL(e ?? "");
                return t.origin === L && t.pathname.startsWith("/embed/") ? t.origin : null;
            } catch {
                return null;
            }
        },
        formatSrc: function (e, t) {
            let l = new URL(e);
            return (l.searchParams.set("enablejsapi", "1"), l.searchParams.set("origin", t), l.toString());
        },
        createConnection: (e, t, l) => new T(e, t, l),
    },
];
function R(e) {
    return M.find((t) => null != t.getOrigin(e));
}
function W(e) {
    return null != R(e);
}
class k {
    connection;
    constructor(e) {
        this.connection = e;
    }
    static create(e, t, l) {
        let n = R(t),
            r = n?.getOrigin(t);
        return null == n || null == r ? null : new k(n.createConnection(e, r, l));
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
l(508300);
var U = l(607470);
l(739034);
var V = l(146587);
function H(e) {
    let {
            poster: t,
            src: l,
            width: i,
            height: s,
            naturalWidth: a,
            naturalHeight: o,
            play: d = !0,
            className: u,
            alt: h,
            responsive: c,
        } = e,
        m = r.useRef(null);
    return (r.useEffect(() => {
        let { current: e } = m;
        d
            ? e?.play()?.catch((e) => {
                  if (!(e instanceof DOMException) || "NotAllowedError" !== e.name) throw e;
              })
            : e?.pause();
    }, [d]),
    (a <= 6016 && o <= 3384) || (a <= 3384 && o <= 6016))
        ? (0, n.jsx)(U.A, {
              ref: m,
              className: u,
              poster: t,
              src: l,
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
        : (0, n.jsx)("img", { alt: "", src: t, width: i, height: s });
}
function O(e) {
    let {
        src: t,
        poster: l,
        naturalWidth: r,
        naturalHeight: i,
        responsive: s,
        autoPlay: a,
        className: o,
        playable: d = !0,
        renderImageComponent: u,
        alt: h = V.intl.string(V.t.I5gL2H),
        sourceMetadata: c,
        ...m
    } = e;
    return (0, n.jsx)(I.G.Consumer, {
        children: (e) =>
            u({
                ...m,
                alt: h,
                src: l,
                containerClassName: o,
                autoPlay: a,
                animated: d,
                freeze: !0,
                responsive: s,
                renderAccessory: e,
                tabIndex: d ? 0 : -1,
                dataSafeSrc: t,
                children(e) {
                    let { src: l, size: a, animating: u, alt: h } = e;
                    return (0, n.jsx)(H, {
                        alt: h,
                        className: o,
                        poster: l,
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
var _ = l(153440),
    D = l(875149),
    $ = l(315674),
    F = l(269849),
    K = l(383055),
    G = l(349878),
    z = l(114212),
    q = l(343552),
    Y = l(302031);
function B(e) {
    return null != e && "open.spotify.com" === e;
}
var J = l(628137),
    Q = l(272984);
function X(e) {
    let {
        className: t,
        embed: { url: l },
    } = e;
    if (null == l) return null;
    let r = null,
        i = null;
    try {
        let e = c.qg(l.replace(/intl-[^/]+\//, ""), !0);
        ((r = e.host), (i = e.pathname));
    } catch (e) {
        return null;
    }
    if (!B(r) || null == i) return null;
    let a = i.split("/"),
        o = null != a[1] ? a[1].toLowerCase() : null,
        d = s()(w.IL, t);
    if ("user" === o) {
        let e = null != a[3] ? a[3].toLowerCase() : null,
            t = a[4];
        return "playlist" !== e || null == t
            ? null
            : (0, n.jsx)(J.A, { className: d, resourceType: Q.M0.PLAYLIST, resourceId: t });
    }
    let u = (0, Q.NJ)(o),
        h = a[2];
    return null == u || null == h ? null : (0, n.jsx)(J.A, { className: d, resourceType: u, resourceId: h });
}
var Z = l(734057),
    ee = l(644447),
    et = l(129230),
    el = l(5377),
    en = l(659674),
    er = l(515718),
    ei = l(998218),
    es = l(912051),
    ea = l(693942);
function eo(e) {
    let { allowFullScreen: t, ref: l, ...r } = e,
        i = t ? `${ea.PE} allow-fullscreen` : ea.PE;
    return (0, n.jsx)("iframe", {
        ref: l,
        className: w.Qu,
        allow: t ? "autoplay; fullscreen" : "autoplay",
        frameBorder: 0,
        scrolling: "no",
        sandbox: i,
        allowFullScreen: t,
        ...r,
    });
}
function ed(e) {
    var t, l;
    let i,
        s,
        a,
        o,
        d,
        { provider: u, src: h, autoMute: c, ...m } = e,
        p = r.useRef(null);
    ((t = u === ea.mt.TIKTOK),
        (i = r.useCallback(
            (e) => {
                e.data["x-tiktok-player"] &&
                    "https://www.tiktok.com" === e.origin &&
                    "onPlayerReady" === e.data.type &&
                    (c && p.current?.contentWindow?.postMessage({ type: "mute", "x-tiktok-player": !0 }, e.origin),
                    p.current?.contentWindow?.postMessage({ type: "play", "x-tiktok-player": !0 }, e.origin));
            },
            [c, p],
        )),
        r.useEffect(() => {
            if (t) return (window.addEventListener("message", i), () => window.removeEventListener("message", i));
        }, [t, i]));
    let g = null != r.useContext(P.zR) && W(h),
        y = (0, ea.x7)(h, u, { autoMute: c }),
        f = g ? ((l = window.location.origin), R(y)?.formatSrc(y, l) ?? y) : y,
        x =
            ((s = r.useRef(null)),
            (a = r.useCallback(() => s.current?.handleLoad(), [])),
            (o = r.useCallback(() => s.current?.pause(), [])),
            (d = (0, P.b5)(o, !1, g)),
            r.useEffect(() => {
                let e = p.current;
                if (!g || null == e || null == d) return;
                let t = k.create(e, f, (e) => {
                    null != t && d.playback(t, e);
                });
                if (null == t) return;
                s.current = t;
                let l = t.connect();
                return () => {
                    (l(), (s.current = null));
                };
            }, [p, g, f, d]),
            a),
        w = r.useId();
    return (0, n.jsx)(eo, {
        ref: p,
        id: w,
        src: f,
        ...m,
        onLoad: g
            ? (e) => {
                  (m.onLoad?.(e), x());
              }
            : m.onLoad,
    });
}
var eu = l(183129);
let eh = ["sessionshare.sp-int.playstation.com", "session-share.playstation.com"],
    ec = ["PlayStation"];
function em(e) {
    let t = e.embed.url,
        l = e.embed.provider?.name;
    if (null == t || null == l) return null;
    let r = null;
    try {
        r = c.qg(t, !0);
    } catch (e) {
        return null;
    }
    let i = (function (e, t) {
        let { host: l, pathname: n } = t,
            r = [];
        if ((null != n && (r = n.split("/")), "PlayStation" === e)) {
            let e;
            if (null == l || !eh.includes(l) || 2 !== r.length) return null;
            let t = r[1];
            return {
                embedUrl: ((e = V.intl.currentLocale), `https://${l}/embed/${t}?locale=${e}`),
                style: { width: 400, height: 300, borderRadius: 6 },
            };
        }
        return null;
    })(l, r);
    return null == i
        ? null
        : (0, n.jsx)("iframe", {
              src: i.embedUrl,
              className: s()(eu.u, e.className),
              style: i.style,
              sandbox:
                  "allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts",
          });
}
var ep = l(692051),
    eg = l(838541),
    ey = l(768570),
    ef = l(165648);
function ex(e) {
    let t = ei.A.toURLSafe(e);
    return null == t ? e : (t.searchParams.set("format", "png"), t.toString());
}
function ew(e) {
    let {
            className: t,
            iframeWrapperClassName: l,
            maxWidth: i,
            maxHeight: a,
            thumbnail: o,
            video: d,
            provider: u,
            allowFullScreen: h = !0,
            responsive: c = !1,
            renderImageComponent: m,
            renderVideoComponent: p,
            renderLinkComponent: g,
            playable: y = !0,
            autoPlay: f = !1,
            autoMute: x,
            volume: v,
            onPlay: b,
            onPause: I,
            onEnded: A,
            onControlsHide: S,
            onControlsShow: C,
            onVolumeChange: j,
            onMute: N,
            disableClickToUnmute: E,
            href: L,
            placeholder: T,
            placeholderVersion: M,
            sourceMetadata: R,
        } = e,
        [k, U] = r.useState(f),
        V = r.useRef(null);
    (0, P.vL)(V);
    let H = r.useContext(P.oH),
        O = null != r.useContext(P.zR) && W(d?.url),
        _ = null != d && null == d.proxyURL,
        { start: F } = (0, $.A)(() => U(!1), _ && !O);
    function K(e) {
        (e.preventDefault(), e.stopPropagation(), b?.(!1), U(!0), F());
    }
    let { width: G, height: z } = o;
    null != d && ((G = d.width), (z = d.height));
    let q = (0, er.Uj)({ width: G, height: z, maxWidth: i, maxHeight: a });
    ((G = Math.max(q.width, 150)), (z = Math.max(q.height, 144)));
    let Y = (0, ee.E)(o);
    if (null != d && null != d.proxyURL)
        return (0, n.jsx)("div", {
            ref: V,
            className: s()(w.pu, t, { [w.yx]: H }),
            children: p({
                poster: Y,
                src: d.proxyURL,
                placeholder: T,
                placeholderVersion: M,
                width: G,
                height: z,
                responsive: c,
                autoPlay: f,
                onEnded: A,
                naturalWidth: d.width,
                naturalHeight: d.height,
                onVolumeChange: j,
                playable: y,
                autoMute: x,
                volume: v,
                onPlay: b,
                onPause: I,
                onMute: N,
                onControlsHide: S,
                onControlsShow: C,
                disableClickToUnmute: E,
                sourceMetadata: R,
            }),
        });
    if (k && null != d) {
        let e,
            r = !0 === x || ("function" == typeof x && x()),
            o = { width: G, height: z },
            m = { width: G, height: z };
        if (c) {
            let t = 0 !== G ? z / G : 1;
            ((o = { maxWidth: i, maxHeight: a, width: void 0, height: void 0 }),
                (m = { paddingBottom: `${100 * t}%`, maxWidth: G }),
                (e = { position: "absolute", top: 0, left: 0, maxWidth: G, maxHeight: z }));
        }
        return (0, n.jsx)("div", {
            ref: V,
            className: s()(t, { [w.yx]: H }),
            style: H ? void 0 : o,
            children: (0, n.jsx)("div", {
                className: s()(w.pu, l, { [w.yx]: H }),
                style: H ? void 0 : m,
                children: (0, n.jsx)(ed, {
                    provider: u,
                    src: d.url,
                    style: H ? void 0 : e,
                    width: G,
                    height: z,
                    allowFullScreen: h,
                    autoMute: r,
                }),
            }),
        });
    }
    return (0, n.jsxs)("div", {
        ref: V,
        className: s()(w.pu, t),
        style: c ? { maxWidth: G } : { width: G, height: z },
        children: [
            m({
                src: Y,
                width: G,
                height: z,
                maxWidth: G,
                maxHeight: z,
                responsive: c,
                containerClassName: w.tW,
                imageClassName: w.jq,
                placeholder: T,
                placeholderVersion: M,
                onClick: y && null != d ? K : null,
                sourceMetadata: R,
                analyticsSource: "EmbedVideo",
            }),
            (0, n.jsx)("div", {
                className: w._W,
                children: (0, n.jsx)("div", {
                    className: w.Fo,
                    children: y
                        ? (0, n.jsx)(D.A, {
                              onPlay: null != d ? K : null,
                              externalURL: L,
                              renderLinkComponent: g,
                              messageId: R?.message?.id,
                              channelId: R?.message?.channel_id,
                          })
                        : null,
                }),
            }),
        ],
    });
}
function ev(e) {
    let {
        className: t,
        href: l,
        autoPlay: r,
        maxWidth: i,
        maxHeight: a,
        thumbnail: o,
        video: d,
        renderImageComponent: u,
        responsive: h,
        alt: c,
        disableAltTextDisplay: m = !1,
        playable: p = !0,
        hiddenSpoilers: g,
        placeholder: y,
        placeholderVersion: f,
        sourceMetadata: x,
    } = e;
    return (0, n.jsx)(O, {
        className: s()(w.pu, t),
        original: l,
        poster: (0, ee.E)(o),
        src: (0, ee.E)(d),
        alt: c,
        width: o.width,
        height: o.height,
        naturalHeight: d.height,
        naturalWidth: d.width,
        maxWidth: i,
        maxHeight: a,
        responsive: h,
        autoPlay: r,
        playable: p,
        renderImageComponent: u,
        hiddenSpoilers: g,
        disableAltTextDisplay: m,
        placeholder: y,
        placeholderVersion: f,
        sourceMetadata: x,
    });
}
function eb(e) {
    let {
            images: t,
            message: l,
            autoPlayGif: i,
            hiddenSpoiler: s,
            isVisible: a,
            sourceMetadata: o,
            renderImageComponent: d,
        } = e,
        { disableAnimations: u } = r.useContext(ep.Y),
        { srcToOnClickOverride: h, srcToHandlePreloadImage: c } = r.useMemo(
            () =>
                (0, F.o)(
                    t.map((e) => ({ ...(0, S.oU)(e, o, "IMAGE"), original: e.url, srcIsAnimated: e.srcIsAnimated })),
                    {},
                    "Embed",
                ),
            [t, o],
        ),
        p = r.useMemo(
            () =>
                t.map((e, t) => {
                    let r = (0, ee.E)(e);
                    return {
                        message: l,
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
                            (0, n.jsx)(n.Fragment, {
                                children: d({
                                    ...t,
                                    src: r,
                                    original: e.url,
                                    alt:
                                        null == e.description || "" === e.description
                                            ? V.intl.string(V.t.X4IxWL)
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
                        renderVideoComponent: m.tEg,
                        renderAudioComponent: m.tEg,
                        renderPlaintextFilePreview: m.tEg,
                        renderGenericFileComponent: m.tEg,
                        gifFavoriteButton: (0, q.bu)(e.url, e),
                        canRemoveItem: !1,
                        canEditItem: !1,
                        onRemoveItem: m.tEg,
                        onEditItem: m.tEg,
                    };
                }),
            [t, l, i, u, s, a, h, c, o, d],
        );
    return (0, n.jsx)("div", { className: w.W$, children: (0, n.jsx)(G.A, { hideClipMessageNotice: !0, items: p }) });
}
class eI extends r.PureComponent {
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
        ...(0, en.ds)(this.props.embed),
    };
    renderProvider() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { provider: t },
                renderLinkComponent: l,
                message: r,
            } = this.props;
        return null == t
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, n.jsx)("div", {
                    className: s()(w.zC, w.aK),
                    children: this.renderContentPlaceholder({ width: 80, height: 18 }),
                })
              : (0, n.jsx)("div", {
                    className: s()(w.zC, w.aK),
                    children:
                        null != t.url
                            ? l({
                                  className: w.Cj,
                                  href: t.url,
                                  tabIndex: e ? 0 : -1,
                                  children: t.name,
                                  target: "_blank",
                                  rel: "noreferrer noopener",
                                  messageId: r?.id,
                                  channelId: r?.channel_id,
                              })
                            : (0, n.jsx)("span", { children: t.name }),
                });
    }
    renderAuthor() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { author: t },
                renderLinkComponent: l,
                message: r,
                autoPlayGif: i,
            } = this.props;
        return null == t
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, n.jsx)("div", {
                    className: s()(w.rN, w.aK),
                    children: this.renderContentPlaceholder({ width: 150, height: 18 }),
                })
              : (0, n.jsx)(ep.Y.Consumer, {
                    children: (a) => {
                        let { disableAnimations: o } = a;
                        return (0, n.jsxs)("div", {
                            className: s()(w.rN, w.aK),
                            children: [
                                null != t.iconProxyURL
                                    ? (0, n.jsx)("img", {
                                          alt: "",
                                          className: w.SG,
                                          src: i && !o ? t.iconProxyURL : ex(t.iconProxyURL),
                                      })
                                    : null,
                                null != t.url
                                    ? l({
                                          className: w.av,
                                          href: t.url,
                                          tabIndex: e ? 0 : -1,
                                          children: t.name,
                                          target: "_blank",
                                          rel: "noreferrer noopener",
                                          messageId: r?.id,
                                          channelId: r?.channel_id,
                                      })
                                    : (0, n.jsx)("span", { className: w.QQ, children: t.name }),
                            ],
                        });
                    },
                });
    }
    renderContentPlaceholder(e) {
        let { width: t, height: l } = e;
        return (0, n.jsx)(z.F, { className: w.Jl, width: t, height: l, opacity: 0.3 });
    }
    renderTitle() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            { embed: t, renderLinkComponent: l, renderTitle: r, message: i } = this.props,
            { rawTitle: a, url: o } = t;
        return null == a
            ? null
            : this.shouldShowStaticPlaceholder
              ? (0, n.jsx)("div", {
                    className: s()(w.gt, w.aK),
                    children: this.renderContentPlaceholder({ width: 400, height: 30 }),
                })
              : (0, n.jsx)("div", {
                    className: s()(w.gt, w.aK),
                    children:
                        null != o
                            ? l({
                                  className: w.kv,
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
            { rawDescription: l } = e;
        return null == l
            ? null
            : (0, n.jsx)("div", {
                  className: s()(w.cD, w.aK),
                  children: this.shouldShowStaticPlaceholder
                      ? this.renderContentPlaceholder({ width: 400, height: 50 })
                      : t(e, l, !1),
              });
    }
    renderThumbnail() {
        let e = !(arguments.length > 0) || void 0 === arguments[0] || arguments[0],
            {
                embed: { thumbnail: t },
                maxThumbnailWidth: l,
                maxThumbnailHeight: r,
                renderImageComponent: i,
                autoPlayGif: s,
            } = this.props,
            { sourceMetadata: a } = this.state;
        return null == t
            ? null
            : (0, n.jsx)(ep.Y.Consumer, {
                  children: (n) => {
                      let { disableAnimations: o } = n;
                      return i({
                          containerClassName: w.ad,
                          src: (0, ee.E)(t),
                          original: t.url,
                          width: t.width,
                          height: t.height,
                          maxWidth: l,
                          maxHeight: r,
                          shouldLink: e,
                          autoPlay: s && !o,
                          srcIsAnimated: t.srcIsAnimated,
                          placeholder: t.placeholder,
                          placeholderVersion: t.placeholderVersion,
                          alt:
                              null == t.description || "" === t.description ? V.intl.string(V.t.X4IxWL) : t.description,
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
        let l = [],
            r = null;
        for (let { rawName: n, rawValue: i, inline: s } of t)
            (s || null == r || (l.push(r), (r = null)),
                null == r && (r = []),
                r.push([this.props.renderTitle(e, n), this.props.renderDescription(e, i, !0)]),
                (3 !== r.length && s) || (l.push(r), (r = null)));
        return (
            null != r && l.push(r),
            (0, n.jsx)("div", {
                className: w.j0,
                children: l.map((e, t) => {
                    let { length: l } = e;
                    return e.map((e, r) => {
                        let i,
                            s,
                            [a, o] = e;
                        return (0, n.jsxs)(
                            "div",
                            {
                                className: w.Me,
                                style: { gridColumn: ((s = r * (i = 12 / l)), `${s + 1} / ${s + i + 1}`) },
                                children: [
                                    (0, n.jsx)("div", { className: w.$L, children: a }),
                                    (0, n.jsx)("div", { className: w.VN, children: o }),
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
            { embed: l, message: r, renderImageComponent: i, autoPlayGif: s } = this.props,
            { sourceMetadata: a } = this.state,
            { images: o } = l;
        return null == o || null == r
            ? null
            : (0, n.jsx)(eb, {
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
        let e = Z.A.getChannel(this.props.message?.channel_id);
        et.default.track(m.HAw.IMAGE_HOVERED, {
            guild_id: e?.guild_id,
            channel_id: e?.id,
            image_recommendations_shown: !1,
        });
    }
    renderImage() {
        let {
                hiddenSpoiler: e = !1,
                isVisible: t = !0,
                image: l,
                alt: r = V.intl.string(V.t.X4IxWL),
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            { renderImageComponent: i, className: a, autoPlayGif: o } = this.props,
            { maxMediaWidth: d, maxMediaHeight: u, sourceMetadata: h } = this.state;
        if (null == l) return null;
        let c = (0, A.yt)(null != l.url && "" !== l.url ? l.url : (0, ee.E)(l), l.srcIsAnimated),
            m = {
                containerClassName: s()(a, w.W$, w.Lw),
                src: (0, ee.E)(l),
                alt: null == l.description || "" === l.description ? r : l.description,
                responsive: !0,
                limitResponsiveWidth: !0,
                width: l.width,
                height: l.height,
                maxWidth: d,
                maxHeight: u,
                original: l.url,
                shouldLink: t,
                disableAltTextDisplay: null == l.description || "" === l.description,
                hiddenSpoilers: e,
                placeholder: l.placeholder,
                placeholderVersion: l.placeholderVersion,
                srcIsAnimated: l.srcIsAnimated,
                mosaicStyleAlt: !0,
            },
            p = l.url.split(".").pop()?.split("?")[0] ?? "";
        return (
            "jpg" === p && (p = "jpeg"),
            (0, n.jsx)(I.G.Consumer, {
                children: (t) =>
                    (0, n.jsx)(
                        ep.Y.Consumer,
                        {
                            children: (l) => {
                                let { disableAnimations: n } = l;
                                return i({
                                    ...m,
                                    autoPlay: o && !n && !e,
                                    renderAccessory: c ? t : null,
                                    onMouseEnter: () => this.handleImageHover(),
                                    sourceMetadata: h,
                                    analyticsSource: "Embed",
                                });
                            },
                        },
                        l.url,
                    ),
            })
        );
    }
    renderVideo() {
        let {
                gifv: e = !1,
                isVisible: t = !0,
                hiddenSpoiler: l = !1,
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            {
                embed: { url: r, thumbnail: i, video: s, provider: a },
                renderVideoComponent: o,
                renderImageComponent: d,
                renderLinkComponent: u,
                allowFullScreen: h,
                autoPlayGif: c,
                obscureReason: m,
            } = this.props,
            { maxMediaWidth: p, maxMediaHeight: g, sourceMetadata: y } = this.state;
        if (null == r || null == i) return null;
        if (e)
            return null == s
                ? null
                : (0, n.jsx)(ep.Y.Consumer, {
                      children: (e) => {
                          let { disableAnimations: a } = e;
                          return (0, n.jsx)(ev, {
                              className: w.W$,
                              href: r,
                              thumbnail: i,
                              video: s,
                              maxWidth: p,
                              maxHeight: g,
                              responsive: !0,
                              autoPlay: !l && c && !a && t,
                              renderImageComponent: d,
                              playable: t,
                              hiddenSpoilers: l,
                              disableAltTextDisplay: null != m,
                              placeholder: s.placeholder,
                              placeholderVersion: s.placeholderVersion,
                              sourceMetadata: y,
                          });
                      },
                  });
        let f = () => {
                this.setState({ videoControlsShown: !0 });
            },
            x = () => {
                this.setState({ videoControlsShown: !1 });
            },
            v = (0, n.jsx)(ew, {
                className: w.W$,
                href: r,
                allowFullScreen: h,
                thumbnail: i,
                video: s,
                provider: (0, en.QY)(a?.name, s?.url),
                maxWidth: p,
                maxHeight: g,
                responsive: !0,
                renderImageComponent: d,
                renderVideoComponent: o,
                renderLinkComponent: u,
                onControlsShow: f,
                onControlsHide: x,
                playable: t && !l,
                placeholder: s?.placeholder,
                placeholderVersion: s?.placeholderVersion,
                sourceMetadata: y,
            }),
            b = this.props.message?.id,
            I = this.props.message?.channel_id,
            A = s?.proxyURL == null && W(s?.url);
        if (null == s || (!A && null == s.proxyURL) || null == b || null == I) return v;
        let S = (0, er.Uj)({ width: s.width, height: s.height, maxWidth: p, maxHeight: g });
        return (0, n.jsx)(E.A, {
            id: `embed:${b}:${r}`,
            kind: A ? "iframe" : void 0,
            messageId: b,
            channelId: I,
            source: { kind: "embed", key: r },
            onContextMenu: this.props.onMediaContextMenu,
            disabled: !t || l,
            width: S.width,
            height: S.height,
            children: v,
        });
    }
    renderFooter() {
        let { autoPlayGif: e } = this.props,
            { footer: t, timestamp: l } = this.props.embed;
        return null != t
            ? (0, n.jsx)(ep.Y.Consumer, {
                  children: (r) => {
                      let { disableAnimations: i } = r;
                      return (0, n.jsxs)("div", {
                          className: s()(w.te, w.aK),
                          children: [
                              null != t.iconProxyURL && "" !== t.iconProxyURL
                                  ? (0, n.jsx)("img", {
                                        alt: "",
                                        className: w.mG,
                                        src: e && !i ? t.iconProxyURL : ex(t.iconProxyURL),
                                    })
                                  : null,
                              (0, n.jsxs)("span", {
                                  className: w.oy,
                                  children: [
                                      t.text,
                                      null != t.text && null != l
                                          ? (0, n.jsx)("span", { className: w.i8, children: "\u2022" })
                                          : null,
                                      null != l ? (0, el.mk)(l) : null,
                                  ],
                              }),
                          ],
                      });
                  },
              })
            : null != l
              ? (0, n.jsx)("div", {
                    className: s()(w.te, w.aK),
                    children: (0, n.jsx)("span", { className: w.oy, children: (0, el.mk)(l) }),
                })
              : void 0;
    }
    renderStaticPlaceholderMedia() {
        let { className: e, embed: t } = this.props,
            { maxMediaWidth: l, maxMediaHeight: r } = this.state,
            i = t.image ?? t.video;
        if (null == i) return null;
        let { width: s, height: a } = (0, er.Uj)({ width: i.width, height: i.height, maxWidth: l, maxHeight: r });
        return (0, n.jsx)(o._, {
            className: e,
            readyState: m.Rv1.READY,
            src: "",
            width: s,
            height: a,
            maxWidth: l,
            maxHeight: r,
            mediaLayoutType: eg.d.STATIC,
            useFullWidth: !1,
            zoomable: !1,
        });
    }
    renderAudio(e) {
        let { audio: t, hiddenSpoiler: l, isVisible: r } = e,
            i = (0, n.jsx)(P.nK.Consumer, {
                children: (e) =>
                    (0, n.jsx)(_.Ay, {
                        width: e?.width,
                        src: t.proxyURL,
                        type: _.Ay.Types.AUDIO,
                        mimeType: null != t.contentType ? [t.contentType] : void 0,
                        autoPlay: !1,
                        playable: r && !l,
                        renderLinkComponent: K.bU,
                    }),
            }),
            s = this.props.message?.id,
            a = this.props.message?.channel_id,
            o = this.props.embed.url;
        return null == s || null == a || null == o
            ? i
            : (0, n.jsx)(E.A, {
                  id: `embed-audio:${s}:${o}`,
                  messageId: s,
                  channelId: a,
                  source: { kind: "embed", key: o },
                  onContextMenu: this.props.onMediaContextMenu,
                  disabled: !r || l,
                  children: i,
              });
    }
    renderMedia() {
        let e = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
            { embed: t } = this.props,
            { isVisible: l } = this.state;
        if (this.shouldShowStaticPlaceholder) return this.renderStaticPlaceholderMedia();
        switch (t.type) {
            case m.Auw.GIFV:
                return this.renderVideo({ gifv: !0, hiddenSpoiler: e, isVisible: l });
            case m.Auw.AUDIO:
                if (null != t.audio) return this.renderAudio({ audio: t.audio, hiddenSpoiler: e, isVisible: l });
                return this.renderImage({ hiddenSpoiler: e, isVisible: l, image: t.image, alt: t.rawTitle });
            case m.Auw.VIDEO:
            default:
                if (null != t.video) return this.renderVideo({ gifv: !1, hiddenSpoiler: e, isVisible: l });
                if (null != t.images) return this.renderImages({ hiddenSpoiler: e, isVisible: l });
                return this.renderImage({ hiddenSpoiler: e, isVisible: l, image: t.image, alt: t.rawTitle });
        }
    }
    renderAll() {
        let e,
            { embed: t, hideMedia: l } = this.props,
            { isVisible: n } = this.state,
            r = this.renderProvider(n),
            i = this.renderAuthor(n),
            s = this.renderTitle(n),
            a = ey.Mg.has(t.type) ? null : this.renderDescription(),
            o = this.renderFields();
        l || (e = this.renderMedia(!n));
        let d = this.renderFooter(),
            u = null == e;
        return (
            (t.type === m.Auw.RICH || t.type === m.Auw.AUDIO) && (u = null == t.video),
            {
                provider: r,
                author: i,
                title: s,
                description: a,
                thumbnail: !l && u ? this.renderThumbnail(n) : null,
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
                embed: { image: t, images: l, video: n, type: r, thumbnail: i },
            } = this.props,
            { maxMediaWidth: s, maxMediaHeight: a } = this.state,
            o = t ?? n;
        if (null == o) return;
        let { width: d } = (0, er.Uj)({ width: o.width, height: o.height, maxWidth: s, maxHeight: a });
        if (!e && (r === m.Auw.VIDEO || d >= 300)) return d + 32;
        if (r === m.Auw.RICH && void 0 !== l) return 520;
        if (r === m.Auw.GIFV) {
            let { width: e } = (0, er.Uj)({
                width: n?.width ?? i?.width ?? 0,
                height: n?.height ?? i?.height ?? 0,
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
        return !e && (0, en.NV)(t);
    }
    renderSuppressButton(e) {
        return (0, n.jsx)(d.D, {
            focusProps: { offset: { bottom: 4 } },
            className: w.PP,
            onClick: e,
            "aria-label": V.intl.string(V.t.GT3fNz),
            children: (0, n.jsx)(u.XSmallIcon, { size: "xs", color: "currentColor" }),
        });
    }
    renderInlineMediaEmbed = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                { obscureReason: l, className: r } = e.props,
                i = e.getMaxWidth(!0);
            return (0, n.jsx)("div", {
                "aria-hidden": t,
                className: s()(w.JY, r, {
                    [w.gT]: l === b.Oc.SPOILER,
                    [w.We]: e.shouldObscure,
                    [w.dK]: t,
                    [w.qU]: e.usesJustifiedAutoStyle(),
                }),
                style: { maxWidth: i },
                children: e.renderMedia(t),
            });
        };
    })();
    usesJustifiedAutoStyle() {
        let { embed: e } = this.props;
        return (
            e.type === m.Auw.IMAGE ||
            e.type === m.Auw.VIDEO ||
            e.type === m.Auw.GIFV ||
            ((e.type === m.Auw.RICH || e.type === m.Auw.ARTICLE) && (null != e.video || null != e.image))
        );
    }
    renderEmbedContent = (() => {
        var e = this;
        return function () {
            let t = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
                { className: l, onSuppressEmbed: r, obscureReason: i } = e.props,
                {
                    provider: a,
                    author: o,
                    title: d,
                    description: u,
                    fields: h,
                    thumbnail: c,
                    media: m,
                    footer: p,
                } = e.renderAll();
            return (0, n.jsx)("article", {
                className: s()(l, w.vO, ef.PT, {
                    [w.dK]: t,
                    [w.o4]: i === b.Oc.SPOILER,
                    [w.q$]: e.shouldObscure,
                    [w.qU]: e.usesJustifiedAutoStyle(),
                }),
                "aria-hidden": t,
                style: { borderLeftColor: e.getEmbedColor(t), maxWidth: e.getMaxWidth(!1) },
                children: (0, n.jsx)("div", {
                    className: w.UT,
                    children: (0, n.jsxs)("div", {
                        className: s()({ [w.Vg]: !0, [w.$H]: null != c }),
                        children: [null != r ? e.renderSuppressButton(r) : null, a, o, d, u, h, m, c, p],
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
                embed: { image: t, images: l, video: n, type: r, rawDescription: i },
            } = this.props,
            { maxMediaWidth: s, maxMediaHeight: a } = this.state;
        if (!this.usesJustifiedAutoStyle()) return { justifySelf: "start", alignSelf: "start" };
        let o = e ? void 0 : this.getMaxWidth(!1);
        if (void 0 === o && void 0 === l && r !== m.Auw.RICH) {
            let e = t ?? n;
            if (void 0 !== e) {
                let { minWidth: t, minHeight: l } = this.getMinSize() ?? {},
                    { width: n } = (0, er.Uj)({
                        width: e.width,
                        height: e.height,
                        maxWidth: s,
                        maxHeight: a,
                        minWidth: t,
                        minHeight: l,
                    });
                o = n;
            }
        }
        let d = 150 / (h.Ay.fontScale / 100),
            u = null != i ? (0, es.W)(i) : 0,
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
        let { embed: e, obscureReason: t, className: l } = this.props;
        return null != e.provider && ec.includes(e.provider.name)
            ? (0, n.jsx)(em, { embed: e, className: l })
            : (function (e) {
                    if (null == e.url || e.provider?.name !== "Spotify" || e.type !== m.Auw.LINK) return !1;
                    try {
                        let t = c.qg(e.url, !0).host;
                        return B(t);
                    } catch (e) {
                        return !1;
                    }
                })(e)
              ? (0, n.jsx)(X, { embed: e, className: l })
              : e.provider?.name === "Amazon Music" && e.type === m.Auw.RICH
                ? (0, n.jsx)(N, { embed: e, className: l })
                : (function (e) {
                        if (
                            null == e.url ||
                            e.provider?.name !== "Apple Music" ||
                            (e.type !== m.Auw.ARTICLE && e.type !== m.Auw.LINK)
                        )
                            return !1;
                        try {
                            let t = c.qg(e.url, !0).host;
                            return p(t);
                        } catch (e) {
                            return !1;
                        }
                    })(e)
                  ? (0, n.jsx)(v, { embed: e, className: l })
                  : this.isInline()
                    ? null != t
                        ? (0, n.jsx)(Y.Ay, {
                              type: Y.Ay.Types.ATTACHMENT,
                              reason: t,
                              onReveal: this.onReveal,
                              onToggleObscurity: this.onToggleObscurity,
                              isSingleMosaicItem: !0,
                              containerStyles: this.getSpoilerStyles(!0),
                              obscurityControlClassName: s()({
                                  [w.yi]: this.state.isVisible && this.state.videoControlsShown,
                              }),
                              children: this.renderInlineMediaEmbed,
                          })
                        : this.renderInlineMediaEmbed()
                    : null != t
                      ? (0, n.jsx)(Y.Ay, {
                            type: Y.Ay.Types.EMBED,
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
