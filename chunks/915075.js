var i = n(477900),
    r = n(582128),
    a = n(494012),
    s = n(621466),
    l = n(855986),
    o = n(334463),
    d = n(531685),
    c = n(127334),
    u = n(892414),
    _ = n(908744),
    E = n(446146),
    f = n(972150),
    A = n(365951),
    h = n(693755),
    I = n(663121),
    p = n(699426);
n(131872);
var m = n(348279),
    g = n(889429),
    T = n(246709),
    S = n(315674),
    N = n(652215),
    C = n(132977);
function O(e) {
    (e.preventDefault(), e.stopPropagation());
}
function R(e) {
    let { session: t } = e,
        { id: n, target: d, width: p, height: m, playing: R, node: y } = t,
        L = "iframe" === t.kind,
        b = r.useRef(null),
        D = (0, T.A)(40, b),
        { handleHoverChange: v, releaseFrame: P } = D;
    r.useEffect(() => () => P(n), [n, P]);
    let [M, U] = r.useState(null),
        w = r.useRef(new Set()),
        G = r.useCallback((e) => {
            function t() {
                let e = [...w.current];
                U(e.find((t) => !e.some((e) => e !== t && e.contains(t))) ?? null);
            }
            return (
                w.current.add(e),
                t(),
                () => {
                    (w.current.delete(e), t());
                }
            );
        }, []),
        x = "iframe" !== t.kind && null != t.media && !(0, s.vq)(t.media, HTMLVideoElement),
        k = (0, f.AB)(y.element),
        F = (0, g.A)(t, M, !x, k.frozen),
        B = (0, l.bG)([A.A], () => A.A.settings),
        V = (0, l.bG)([o.A], () => o.A.pipWindow?.position),
        H = B.position === V ? (V === N.CUs.TOP_LEFT ? N.CUs.BOTTOM_LEFT : N.CUs.TOP_LEFT) : B.position,
        [j, W] = r.useState(null != p && null != m ? p / m : 16 / 9),
        { ref: Y, width: K, height: $ } = (0, a.Ay)(),
        z = r.useCallback((e) => {
            "videoWidth" in e &&
                (0, s.vq)(e, HTMLVideoElement) &&
                e.videoWidth > 0 &&
                e.videoHeight > 0 &&
                W(e.videoWidth / e.videoHeight);
        }, []),
        X = r.useRef(null),
        { start: q, cancel: Q } = (0, S.A)(() => (0, c.Ly)(n)),
        J = r.useCallback(() => {
            (Q(), null != X.current ? X.current.pause() : _.A.getSession(n)?.media?.pause());
        }, [n, Q]),
        Z = r.useMemo(
            () => ({
                registerRoot: G,
                register: (e) => (
                    (X.current = e),
                    () => {
                        X.current === e && (X.current = null);
                    }
                ),
                playback(e, t) {
                    if (!t && X.current?.isSeeking()) return;
                    t && z(e);
                    let i = _.A.getSession(n)?.playing,
                        r = t && !e.paused && !e.ended;
                    ((0, c.iD)(n, e, r), r && !1 === i && q());
                },
            }),
            [n, z, G, q],
        );
    r.useEffect(() => {
        (0, c.jE)(n, J);
    }, [n, J]);
    let ee = !F && (R || !0 === t.retained);
    r.useEffect(() => {
        ee || v(n, !1);
    }, [ee, n, v]);
    let et = (0, h.HC)(j, window.innerWidth, window.innerHeight),
        en = L ? { ...et, minWidth: Math.min(et.maxWidth, 200 * j) } : et,
        ei = (0, h.ce)(B.size, en),
        er = Math.max(48, t.layout?.height ?? 48),
        ea = r.useMemo(
            () =>
                ee && !k.active
                    ? { width: null != K && K > 0 ? K : ei, height: null != $ && $ > 0 ? $ : x ? er : ei / j }
                    : null,
            [ee, k.active, K, $, ei, x, er, j],
        ),
        es = r.useRef(!1);
    function el(e, t) {
        let i = e.target;
        !(0, s.vq)(i, HTMLMediaElement) ||
            (X.current?.reportsPlayback &&
                ("playing" === e.type || "pause" === e.type || i !== _.A.getSession(n)?.media)) ||
            Z.playback(i, t);
    }
    return (
        r.useEffect(() => {
            (es.current && !k.active && X.current?.onFullscreenExit?.(), (es.current = k.active));
        }, [k.frozen, k.active]),
        r.useLayoutEffect(() => {
            !k.frozen && (ee && !t.retained && (0, c.ob)(n), F && null != d && t.retained && (0, c.Z0)(n));
        }, [ee, F, n, t.retained, k.frozen, d]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(I.A, {
                    id: n,
                    channelId: t.channelId,
                    messageId: t.messageId,
                    floating: ee,
                    frozen: k.frozen,
                    position: H,
                    width: ei,
                    aspectRatio: x ? void 0 : j,
                    fixedHeight: x ? er : void 0,
                    sizeBounds: en,
                    mountRef: Y,
                    toolbar: D,
                    toolbarElementRef: b,
                }),
                (0, i.jsx)(E.A, {
                    node: y,
                    target: d,
                    floating: ee,
                    floatingTarget: Y,
                    frozen: k.frozen,
                    children: (0, i.jsx)("div", {
                        className: ee && !k.active ? C.Is : C.BW,
                        onMouseEnter: ee ? () => D.handleHoverChange(n, !0) : void 0,
                        onMouseLeave: ee
                            ? (e) => {
                                  let t = e.currentTarget.closest("[data-media-pip-window]");
                                  ((0, s.vq)(e.relatedTarget, Element) && t?.contains(e.relatedTarget) === !0) ||
                                      D.handleHoverChange(n, !1);
                              }
                            : void 0,
                        children: (0, i.jsx)("div", {
                            className: C.PG,
                            onContextMenuCapture: ee ? O : void 0,
                            onContextMenu: t.onContextMenu,
                            onLoadedMetadataCapture: (e) => {
                                !X.current?.reportsPlayback && (0, s.vq)(e.target, HTMLMediaElement) && z(e.target);
                            },
                            onPlayingCapture: (e) => el(e, !0),
                            onPauseCapture: (e) => el(e, !1),
                            onEndedCapture: (e) => el(e, !1),
                            onErrorCapture: (e) => el(e, !1),
                            children: (0, i.jsx)(u.zR.Provider, {
                                value: Z,
                                children: (0, i.jsx)(u.wH.Provider, {
                                    value: ee && !k.active,
                                    children: (0, i.jsx)(u.oH.Provider, {
                                        value: ee && !k.active,
                                        children: (0, i.jsx)(u.nK.Provider, { value: ea, children: t.content }),
                                    }),
                                }),
                            }),
                        }),
                    }),
                }),
            ],
        })
    );
}
function y(e) {
    let { id: t } = e,
        n = (0, l.bG)([_.A], () => _.A.getSession(t), [t]);
    return null == n ? null : (0, i.jsx)(R, { session: n });
}
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, m.fs)();
            (r.useEffect(() => (e ? f.BC.connect() : void 0), [e]),
                (0, l.bG)([d.A], () => d.A.windowSize()),
                r.useEffect(() => {
                    e || (0, c.JF)();
                }, [e]));
            let t = (0, l.yK)([_.A], () => _.A.getSessionIds());
            return e
                ? (0, i.jsx)(p.Ay, {
                      children: (0, i.jsx)("div", { children: t.map((e) => (0, i.jsx)(y, { id: e }, e)) }),
                  })
                : null;
        },
    },
);
