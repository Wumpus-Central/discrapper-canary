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
    A = n(972150),
    f = n(365951),
    h = n(693755),
    I = n(663121),
    p = n(699426),
    m = n(348279),
    g = n(889429),
    T = n(652215),
    S = n(132977);
function N(e) {
    (e.preventDefault(), e.stopPropagation());
}
function C(e) {
    let { session: t } = e,
        { id: n, target: d, width: p, height: m, playing: C, node: O } = t,
        [R, y] = r.useState(null),
        L = r.useRef(new Set()),
        b = r.useCallback((e) => {
            function t() {
                let e = [...L.current];
                y(e.find((t) => !e.some((e) => e !== t && e.contains(t))) ?? null);
            }
            return (
                L.current.add(e),
                t(),
                () => {
                    (L.current.delete(e), t());
                }
            );
        }, []),
        D = null != t.media && !(0, s.vq)(t.media, HTMLVideoElement),
        v = (0, A.AB)(O.element),
        P = (0, g.A)(t, R, !D, v.frozen),
        M = (0, l.bG)([f.A], () => f.A.settings),
        U = (0, l.bG)([o.A], () => o.A.pipWindow?.position),
        w = M.position === U ? (U === T.CUs.TOP_LEFT ? T.CUs.BOTTOM_LEFT : T.CUs.TOP_LEFT) : M.position,
        [G, x] = r.useState(null != p && null != m ? p / m : 16 / 9),
        { ref: k, width: F, height: B } = (0, a.Ay)(),
        V = r.useCallback((e) => {
            (0, s.vq)(e, HTMLVideoElement) && e.videoWidth > 0 && e.videoHeight > 0 && x(e.videoWidth / e.videoHeight);
        }, []),
        H = r.useRef(null),
        j = r.useMemo(
            () => ({
                registerRoot: b,
                register: (e) => (
                    (H.current = e),
                    () => {
                        H.current === e && (H.current = null);
                    }
                ),
                playback(e, t) {
                    (!t && H.current?.isSeeking()) || (t && V(e), (0, c.iD)(n, e, t && !e.paused && !e.ended));
                },
            }),
            [n, V, b],
        );
    r.useEffect(() => {
        (0, c.jE)(n, () => {
            null != H.current ? H.current.pause() : _.A.getSession(n)?.media?.pause();
        });
    }, [n]);
    let W = !P && (C || !0 === t.retained),
        Y = (0, h.HC)(G, window.innerWidth, window.innerHeight),
        K = (0, h.ce)(M.size, Y),
        $ = Math.max(48, t.layout?.height ?? 48),
        z = r.useMemo(
            () =>
                W && !v.active
                    ? { width: null != F && F > 0 ? F : K, height: null != B && B > 0 ? B : D ? $ : K / G }
                    : null,
            [W, v.active, F, B, K, D, $, G],
        ),
        X = r.useRef(!1);
    function q(e, t) {
        let i = e.target;
        !(0, s.vq)(i, HTMLMediaElement) ||
            (H.current?.reportsPlayback &&
                ("playing" === e.type || "pause" === e.type || i !== _.A.getSession(n)?.media)) ||
            j.playback(i, t);
    }
    return (
        r.useEffect(() => {
            (X.current && !v.active && H.current?.onFullscreenExit?.(), (X.current = v.active));
        }, [v.frozen, v.active]),
        r.useLayoutEffect(() => {
            !v.frozen && (W && !t.retained && (0, c.ob)(n), P && null != d && t.retained && (0, c.Z0)(n));
        }, [W, P, n, t.retained, v.frozen, d]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(I.A, {
                    id: n,
                    channelId: t.channelId,
                    messageId: t.messageId,
                    floating: W,
                    frozen: v.frozen,
                    position: w,
                    width: K,
                    aspectRatio: D ? void 0 : G,
                    fixedHeight: D ? $ : void 0,
                    sizeBounds: Y,
                    mountRef: k,
                }),
                (0, i.jsx)(E.A, {
                    node: O,
                    target: d,
                    floating: W,
                    floatingTarget: k,
                    frozen: v.frozen,
                    children: (0, i.jsx)("div", {
                        className: W && !v.active ? S.Is : S.BW,
                        children: (0, i.jsx)("div", {
                            className: S.PG,
                            onContextMenuCapture: W ? N : void 0,
                            onContextMenu: t.onContextMenu,
                            onLoadedMetadataCapture: (e) => {
                                !H.current?.reportsPlayback && (0, s.vq)(e.target, HTMLMediaElement) && V(e.target);
                            },
                            onPlayingCapture: (e) => q(e, !0),
                            onPauseCapture: (e) => q(e, !1),
                            onEndedCapture: (e) => q(e, !1),
                            onErrorCapture: (e) => q(e, !1),
                            children: (0, i.jsx)(u.zR.Provider, {
                                value: j,
                                children: (0, i.jsx)(u.wH.Provider, {
                                    value: W && !v.active,
                                    children: (0, i.jsx)(u.oH.Provider, {
                                        value: W && !v.active,
                                        children: (0, i.jsx)(u.nK.Provider, { value: z, children: t.content }),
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
function O(e) {
    let { id: t } = e,
        n = (0, l.bG)([_.A], () => _.A.getSession(t), [t]);
    return null == n ? null : (0, i.jsx)(C, { session: n });
}
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, m.fs)();
            (r.useEffect(() => (e ? A.BC.connect() : void 0), [e]),
                (0, l.bG)([d.A], () => d.A.windowSize()),
                r.useEffect(() => {
                    e || (0, c.JF)();
                }, [e]));
            let t = (0, l.yK)([_.A], () => _.A.getSessionIds());
            return e
                ? (0, i.jsx)(p.Ay, {
                      children: (0, i.jsx)("div", { children: t.map((e) => (0, i.jsx)(O, { id: e }, e)) }),
                  })
                : null;
        },
    },
);
