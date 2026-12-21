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
    f = n(382296),
    A = n(972150),
    h = n(365951),
    I = n(693755),
    p = n(663121),
    m = n(699426);
n(131872);
var g = n(348279),
    T = n(889429),
    S = n(246709),
    N = n(315674),
    C = n(652215),
    O = n(132977);
function R(e) {
    (e.preventDefault(), e.stopPropagation());
}
function y(e) {
    let { session: t } = e,
        { id: n, target: d, width: m, height: g, playing: y, node: L } = t,
        b = "iframe" === t.kind,
        D = r.useRef(null),
        v = (0, S.A)(40, D),
        { handleHoverChange: P, releaseFrame: M } = v;
    r.useEffect(() => () => M(n), [n, M]);
    let [U, w] = r.useState(null),
        G = r.useRef(new Set()),
        x = r.useCallback((e) => {
            function t() {
                let e = [...G.current];
                w(e.find((t) => !e.some((e) => e !== t && e.contains(t))) ?? null);
            }
            return (
                G.current.add(e),
                t(),
                () => {
                    (G.current.delete(e), t());
                }
            );
        }, []),
        k = "iframe" !== t.kind && null != t.media && !(0, s.vq)(t.media, HTMLVideoElement),
        F = (0, A.AB)(L.element),
        B = (0, T.A)(t, U, !k, F.frozen),
        V = (0, l.bG)([h.A], () => h.A.settings),
        H = (0, l.bG)([h.A], () => h.A.shouldShowEducation()),
        j = (0, l.bG)([o.A], () => o.A.pipWindow?.position),
        W = V.position === j ? (j === C.CUs.TOP_LEFT ? C.CUs.BOTTOM_LEFT : C.CUs.TOP_LEFT) : V.position,
        [Y, K] = r.useState(null != m && null != g ? m / g : 16 / 9),
        { ref: $, width: z, height: X } = (0, a.Ay)(),
        q = r.useRef(null),
        Q = r.useCallback((e) => {
            "videoWidth" in e &&
                (0, s.vq)(e, HTMLVideoElement) &&
                e.videoWidth > 0 &&
                e.videoHeight > 0 &&
                K(e.videoWidth / e.videoHeight);
        }, []),
        J = r.useRef(null),
        { start: Z, cancel: ee } = (0, N.A)(() => (0, c.Ly)(n)),
        et = r.useCallback(() => {
            (ee(), null != J.current ? J.current.pause() : _.A.getSession(n)?.media?.pause());
        }, [n, ee]),
        en = r.useMemo(
            () => ({
                registerRoot: x,
                register: (e) => (
                    (J.current = e),
                    () => {
                        J.current === e && (J.current = null);
                    }
                ),
                playback(e, t) {
                    if (!t && J.current?.isSeeking()) return;
                    t && Q(e);
                    let i = _.A.getSession(n)?.playing,
                        r = t && !e.paused && !e.ended;
                    ((0, c.iD)(n, e, r), r && !1 === i && Z());
                },
            }),
            [n, Q, x, Z],
        );
    r.useEffect(() => {
        (0, c.jE)(n, et);
    }, [n, et]);
    let ei = !B && (y || !0 === t.retained);
    r.useEffect(() => {
        ei || P(n, !1);
    }, [ei, n, P]);
    let er = (0, I.HC)(Y, window.innerWidth, window.innerHeight),
        ea = b ? { ...er, minWidth: Math.min(er.maxWidth, 200 * Y) } : er,
        es = (0, I.ce)(V.size, ea),
        el = Math.max(48, t.layout?.height ?? 48),
        eo = r.useMemo(
            () =>
                ei && !F.active
                    ? { width: null != z && z > 0 ? z : es, height: null != X && X > 0 ? X : k ? el : es / Y }
                    : null,
            [ei, F.active, z, X, es, k, el, Y],
        ),
        ed = r.useRef(!1);
    function ec(e, t) {
        let i = e.target;
        !(0, s.vq)(i, HTMLMediaElement) ||
            (J.current?.reportsPlayback &&
                ("playing" === e.type || "pause" === e.type || i !== _.A.getSession(n)?.media)) ||
            en.playback(i, t);
    }
    return (
        r.useEffect(() => {
            (ed.current && !F.active && J.current?.onFullscreenExit?.(), (ed.current = F.active));
        }, [F.frozen, F.active]),
        r.useLayoutEffect(() => {
            !F.frozen && (ei && !t.retained && (0, c.ob)(n), B && null != d && t.retained && (0, c.Z0)(n));
        }, [ei, B, n, t.retained, F.frozen, d]),
        (0, i.jsxs)(i.Fragment, {
            children: [
                (0, i.jsx)(p.A, {
                    id: n,
                    channelId: t.channelId,
                    messageId: t.messageId,
                    floating: ei,
                    frozen: F.frozen,
                    position: W,
                    width: es,
                    aspectRatio: k ? void 0 : Y,
                    fixedHeight: k ? el : void 0,
                    sizeBounds: ea,
                    mountRef: $,
                    toolbar: v,
                    toolbarElementRef: D,
                    anchorRef: q,
                }),
                ei && H
                    ? (0, i.jsx)(f.A, { sessionId: n, targetElementRef: q, pipPosition: W, shouldShow: !F.active })
                    : null,
                (0, i.jsx)(E.A, {
                    node: L,
                    target: d,
                    floating: ei,
                    floatingTarget: $,
                    frozen: F.frozen,
                    children: (0, i.jsx)("div", {
                        className: ei && !F.active ? O.Is : O.BW,
                        onMouseEnter: ei ? () => v.handleHoverChange(n, !0) : void 0,
                        onMouseLeave: ei
                            ? (e) => {
                                  let t = e.currentTarget.closest("[data-media-pip-window]");
                                  ((0, s.vq)(e.relatedTarget, Element) && t?.contains(e.relatedTarget) === !0) ||
                                      v.handleHoverChange(n, !1);
                              }
                            : void 0,
                        children: (0, i.jsx)("div", {
                            className: O.PG,
                            onContextMenuCapture: ei ? R : void 0,
                            onContextMenu: t.onContextMenu,
                            onLoadedMetadataCapture: (e) => {
                                !J.current?.reportsPlayback && (0, s.vq)(e.target, HTMLMediaElement) && Q(e.target);
                            },
                            onPlayingCapture: (e) => ec(e, !0),
                            onPauseCapture: (e) => ec(e, !1),
                            onEndedCapture: (e) => ec(e, !1),
                            onErrorCapture: (e) => ec(e, !1),
                            children: (0, i.jsx)(u.zR.Provider, {
                                value: en,
                                children: (0, i.jsx)(u.wH.Provider, {
                                    value: ei && !F.active,
                                    children: (0, i.jsx)(u.oH.Provider, {
                                        value: ei && !F.active,
                                        children: (0, i.jsx)(u.nK.Provider, { value: eo, children: t.content }),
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
function L(e) {
    let { id: t } = e,
        n = (0, l.bG)([_.A], () => _.A.getSession(t), [t]);
    return null == n ? null : (0, i.jsx)(y, { session: n });
}
n.d(
    t,
    {},
    {
        A: function () {
            let e = (0, g.fs)();
            (r.useEffect(() => (e ? A.BC.connect() : void 0), [e]),
                (0, l.bG)([d.A], () => d.A.windowSize()),
                r.useEffect(() => {
                    e || (0, c.JF)();
                }, [e]));
            let t = (0, l.yK)([_.A], () => _.A.getSessionIds());
            return e
                ? (0, i.jsx)(m.Ay, {
                      children: (0, i.jsx)("div", { children: t.map((e) => (0, i.jsx)(L, { id: e }, e)) }),
                  })
                : null;
        },
    },
);
