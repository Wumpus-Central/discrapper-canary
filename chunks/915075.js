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
    T = n(315674),
    S = n(652215),
    N = n(132977);
function C(e) {
    (e.preventDefault(), e.stopPropagation());
}
function O(e) {
    let { session: t } = e,
        { id: n, target: d, width: p, height: m, playing: O, node: R } = t,
        y = "iframe" === t.kind,
        [L, b] = r.useState(null),
        D = r.useRef(new Set()),
        v = r.useCallback((e) => {
            function t() {
                let e = [...D.current];
                b(e.find((t) => !e.some((e) => e !== t && e.contains(t))) ?? null);
            }
            return (
                D.current.add(e),
                t(),
                () => {
                    (D.current.delete(e), t());
                }
            );
        }, []),
        P = "iframe" !== t.kind && null != t.media && !(0, s.vq)(t.media, HTMLVideoElement),
        M = (0, A.AB)(R.element),
        U = (0, g.A)(t, L, !P, M.frozen),
        w = (0, l.bG)([f.A], () => f.A.settings),
        G = (0, l.bG)([o.A], () => o.A.pipWindow?.position),
        x = w.position === G ? (G === S.CUs.TOP_LEFT ? S.CUs.BOTTOM_LEFT : S.CUs.TOP_LEFT) : w.position,
        [k, F] = r.useState(null != p && null != m ? p / m : 16 / 9),
        { ref: B, width: V, height: H } = (0, a.Ay)(),
        j = r.useCallback((e) => {
            "videoWidth" in e &&
                (0, s.vq)(e, HTMLVideoElement) &&
                e.videoWidth > 0 &&
                e.videoHeight > 0 &&
                F(e.videoWidth / e.videoHeight);
        }, []),
        W = r.useRef(null),
        { start: Y, cancel: K } = (0, T.A)(() => (0, c.Ly)(n)),
        $ = r.useCallback(() => {
            (K(), null != W.current ? W.current.pause() : _.A.getSession(n)?.media?.pause());
        }, [n, K]),
        z = r.useMemo(
            () => ({
                registerRoot: v,
                register: (e) => (
                    (W.current = e),
                    () => {
                        W.current === e && (W.current = null);
                    }
                ),
                playback(e, t) {
                    if (!t && W.current?.isSeeking()) return;
                    t && j(e);
                    let i = _.A.getSession(n)?.playing,
                        r = t && !e.paused && !e.ended;
                    ((0, c.iD)(n, e, r), r && !1 === i && Y());
                },
            }),
            [n, j, v, Y],
        );
    r.useEffect(() => {
        (0, c.jE)(n, $);
    }, [n, $]);
    let X = !U && (O || !0 === t.retained),
        q = (0, h.HC)(k, window.innerWidth, window.innerHeight),
        Q = y ? { ...q, minWidth: Math.min(q.maxWidth, 200 * k) } : q,
        J = (0, h.ce)(w.size, Q),
        Z = Math.max(48, t.layout?.height ?? 48),
        ee = r.useMemo(
            () =>
                X && !M.active
                    ? { width: null != V && V > 0 ? V : J, height: null != H && H > 0 ? H : P ? Z : J / k }
                    : null,
            [X, M.active, V, H, J, P, Z, k],
        ),
        et = r.useRef(!1);
    function en(e, t) {
        let i = e.target;
        !(0, s.vq)(i, HTMLMediaElement) ||
            (W.current?.reportsPlayback &&
                ("playing" === e.type || "pause" === e.type || i !== _.A.getSession(n)?.media)) ||
            z.playback(i, t);
    }
    return (
        r.useEffect(() => {
            (et.current && !M.active && W.current?.onFullscreenExit?.(), (et.current = M.active));
        }, [M.frozen, M.active]),
        r.useLayoutEffect(() => {
            !M.frozen && (X && !t.retained && (0, c.ob)(n), U && null != d && t.retained && (0, c.Z0)(n));
        }, [X, U, n, t.retained, M.frozen, d]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(I.A, {
                    id: n,
                    channelId: t.channelId,
                    messageId: t.messageId,
                    floating: X,
                    frozen: M.frozen,
                    position: x,
                    width: J,
                    aspectRatio: P ? void 0 : k,
                    fixedHeight: P ? Z : void 0,
                    sizeBounds: Q,
                    mountRef: B,
                }),
                (0, i.jsx)(E.A, {
                    node: R,
                    target: d,
                    floating: X,
                    floatingTarget: B,
                    frozen: M.frozen,
                    children: (0, i.jsx)("div", {
                        className: X && !M.active ? N.Is : N.BW,
                        children: (0, i.jsx)("div", {
                            className: N.PG,
                            onContextMenuCapture: X ? C : void 0,
                            onContextMenu: t.onContextMenu,
                            onLoadedMetadataCapture: (e) => {
                                !W.current?.reportsPlayback && (0, s.vq)(e.target, HTMLMediaElement) && j(e.target);
                            },
                            onPlayingCapture: (e) => en(e, !0),
                            onPauseCapture: (e) => en(e, !1),
                            onEndedCapture: (e) => en(e, !1),
                            onErrorCapture: (e) => en(e, !1),
                            children: (0, i.jsx)(u.zR.Provider, {
                                value: z,
                                children: (0, i.jsx)(u.wH.Provider, {
                                    value: X && !M.active,
                                    children: (0, i.jsx)(u.oH.Provider, {
                                        value: X && !M.active,
                                        children: (0, i.jsx)(u.nK.Provider, { value: ee, children: t.content }),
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
function R(e) {
    let { id: t } = e,
        n = (0, l.bG)([_.A], () => _.A.getSession(t), [t]);
    return null == n ? null : (0, i.jsx)(O, { session: n });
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
                      children: (0, i.jsx)("div", { children: t.map((e) => (0, i.jsx)(R, { id: e }, e)) }),
                  })
                : null;
        },
    },
);
