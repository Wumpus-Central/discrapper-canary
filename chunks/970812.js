var i = n(477900),
    a = n(582128),
    l = n(503698),
    s = n.n(l),
    r = n(172218),
    u = n(855986),
    o = n(775602),
    c = n(495867),
    d = n(531685),
    g = n(25639),
    h = n(707020);
let f = "ease-in-out",
    m = [8, 16, 11, 13, 6],
    A = Array.from({ length: 5 }, (e, t) => t),
    x = [2, 2, 5, 2, 2],
    N = [3, 3, 10, 6, 3],
    E = [3, 3, 7, 12, 6],
    D = [3, 3, 5, 10, 16],
    S = [3, 3, 8, 13, 7],
    v = [4, 6, 12, 9, 6],
    b = [6, 10, 9, 16, 8],
    y =
        "M16.5 18H16a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-.5v-.5a2.5 2.5 0 0 0-5 0v.5Zm3.5 0v-.5a1 1 0 1 0-2 0v.5h2Z",
    T = `translate(${12.33 - 12.50625}, ${-11.923125}) scale(0.83375)`;
function p(e, t) {
    let n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : m,
        i = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 2,
        a = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 16;
    for (let l = 0; l < 5; l++) {
        let s = n[l],
            r = M(-t, t);
        e[l] = Math.max(i, Math.min(a, s + r));
    }
    return e;
}
function M(e, t) {
    return Math.random() * (t - e) + e;
}
let C = {
    [g.s.GENTLE_AMBIENT]: {
        firstState: "burst",
        transitionConfig: { durationMs: 180, timingFunction: f },
        states: {
            burst: {
                getHeights: (e) => p(e, 4),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(3e3, 6e3),
                getNextState: () => "quiet",
            },
            quiet: {
                getHeights: (e) => p(e, 3),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(1e3, 3e3),
                getNextState: () => "burst",
            },
        },
    },
    [g.s.GENTLE_AMBIENT_WITH_INTRO]: {
        firstState: "introSilent",
        transitionConfig: { durationMs: 100, timingFunction: f },
        states: {
            introSilent: {
                getHeights: (e) =>
                    (function (e) {
                        let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2,
                            n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
                        for (let i = 0; i < 5; i++) e[i] = n + M(0, t);
                        return e;
                    })(e),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "waveBuildCenter",
            },
            waveBuildCenter: {
                getHeights: (e) => p(e, 3, x),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "waveBuildRight1",
            },
            waveBuildRight1: {
                getHeights: (e) => p(e, 4, N, 1),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "waveBuildRight2",
            },
            waveBuildRight2: {
                getHeights: (e) => p(e, 4, E, 1),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "wavePeakRight",
            },
            wavePeakRight: {
                getHeights: (e) => p(e, 4, D, 1),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "waveReturnLeft1",
            },
            waveReturnLeft1: {
                getHeights: (e) => p(e, 5, S),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "waveReturnLeft2",
            },
            waveReturnLeft2: {
                getHeights: (e) => p(e, 5, v),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(32, 64),
                getNextState: () => "burst",
            },
            burst: {
                getHeights: (e) => p(e, 4),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(3e3, 6e3),
                getNextState: () => "quiet",
            },
            quiet: {
                getHeights: (e) => p(e, 3),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(1e3, 3e3),
                getNextState: () => "burst",
            },
        },
    },
    [g.s.HIGH_CONTRAST]: {
        firstState: "burst",
        transitionConfig: { durationMs: 120, timingFunction: f },
        states: {
            burst: {
                getHeights: (e) => p(e, 7, b),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(3e3, 6e3),
                getNextState: () => "quiet",
            },
            quiet: {
                getHeights: (e) => p(e, 4, b),
                getAnimationDelay: () => M(64, 128),
                getStateDuration: () => M(1e3, 3e3),
                getNextState: () => "burst",
            },
        },
    },
};
function j(e) {
    let { iconSize: t = 20, locked: n = !1, maskId: a } = e;
    return n
        ? (0, i.jsx)("defs", {
              children: (0, i.jsxs)("mask", {
                  id: a,
                  children: [
                      (0, i.jsx)("rect", { width: t, height: t, fill: "white" }),
                      (0, i.jsx)("rect", { x: 11.33, y: 0, width: 8.67, height: 9.5, fill: "black", rx: 1 }),
                  ],
              }),
          })
        : null;
}
function R(e) {
    let t,
        n,
        l,
        {
            color: o = "currentColor",
            className: c,
            animationStyle: f = g.s.GENTLE_AMBIENT,
            iconSize: m = 20,
            locked: x = !1,
        } = e,
        N = a.useId(),
        E = (0, u.bG)([d.A], () => d.A.isAppFocused()),
        [D, S] = a.useState(!1),
        v = a.useCallback((e) => {
            S((t) => (t !== e ? e : t));
        }, []),
        b = (0, r.K)(v, 0.15),
        p = a.useRef([, , , , ,].fill(0)),
        M = C[f],
        R = !E || !D,
        w = (m - 18) / 2,
        _ = R ? 0 : M.transitionConfig.durationMs,
        I = a.useRef(null),
        G = a.useMemo(
            () => ({
                transitionProperty: "transform",
                transitionDuration: `${_}ms`,
                transitionTimingFunction: M.transitionConfig.timingFunction,
            }),
            [M.transitionConfig.timingFunction, _],
        ),
        L = a.useMemo(() => ({ ...G, width: 2, height: 16, backgroundColor: o }), [G, o]),
        k = a.useMemo(() => ({ left: w, top: (m - 16) / 2, width: 18, height: 16, columnGap: 2 }), [m, w, 18]),
        U = a.useCallback(
            (e) => {
                let t = I.current;
                if (null == t) return;
                let n = t.children;
                for (let t = 0; t < 5; t++) {
                    let i = n.item(t);
                    if (null == i) continue;
                    let a = e[t],
                        l = Math.max(2, Math.min(16, "number" == typeof a && Number.isFinite(a) ? a : 2)) / 16;
                    i.style.transform = `scaleY(${l})`;
                }
            },
            [I],
        );
    (a.useLayoutEffect(() => {
        R || U(M.states[M.firstState].getHeights(p.current));
    }, [U, M, R]),
        (t = a.useRef(M.firstState)),
        (n = a.useRef(null)),
        (l = !R),
        a.useEffect(() => {
            if (!l) return;
            ((t.current = M.firstState), (n.current = null));
            let e = null,
                i = !1;
            n.current = { now: Date.now(), stateEnterTime: Date.now(), stateEndTime: 0 };
            let a = n.current;
            function s(e) {
                a.stateEnterTime = a.now;
                let t = e.getStateDuration();
                a.stateEndTime = t > 0 ? a.now + t : 0;
            }
            function r() {
                null != e && (clearTimeout(e), (e = null));
            }
            let u = M.states[t.current];
            return (
                null != u && s(u),
                (function n(l) {
                    (r(),
                        i ||
                            (e = setTimeout(
                                () => {
                                    ((e = null),
                                        i ||
                                            (function () {
                                                if (i) return;
                                                ((e = null), (a.now = Date.now()));
                                                let l = t.current,
                                                    r = M.states[l];
                                                if (null == r) {
                                                    ((t.current = M.firstState), n(0));
                                                    return;
                                                }
                                                try {
                                                    let e = r.getHeights(p.current);
                                                    U(e);
                                                } catch (e) {
                                                    i = !0;
                                                    return;
                                                }
                                                if (0 === a.stateEndTime || a.now >= a.stateEndTime) {
                                                    let e = r.getNextState();
                                                    t.current = e;
                                                    let n = M.states[e];
                                                    null != n && s(n);
                                                }
                                                n(r.getAnimationDelay());
                                            })());
                                },
                                Math.max(0, l),
                            )));
                })(0),
                () => {
                    ((i = !0), r());
                }
            );
        }, [U, l, M, p]));
    let H = x ? `url(#${N})` : void 0;
    return (0, i.jsx)("span", {
        ref: b,
        className: s()(c, h.Aj),
        children: (0, i.jsxs)("svg", {
            width: m,
            height: m,
            viewBox: `0 0 ${m} ${m}`,
            fill: "none",
            children: [
                (0, i.jsx)(j, { iconSize: m, locked: x, maskId: N }),
                (0, i.jsx)("g", {
                    mask: H,
                    children: (0, i.jsx)("foreignObject", {
                        x: 0,
                        y: 0,
                        width: m,
                        height: m,
                        children: (0, i.jsx)("div", {
                            className: h.FH,
                            children: (0, i.jsx)("div", {
                                ref: I,
                                className: h.Gb,
                                style: k,
                                children: A.map((e) => (0, i.jsx)("div", { className: h.M0, style: L }, e)),
                            }),
                        }),
                    }),
                }),
                x && (0, i.jsx)("path", { d: y, transform: T, fill: o, fillRule: "evenodd", clipRule: "evenodd" }),
            ],
        }),
    });
}
function w(e) {
    let { color: t = "currentColor", className: n, iconSize: l = 20, locked: s = !1 } = e,
        r = a.useId(),
        u = (l - 18) / 2,
        o = s ? `url(#${r})` : void 0;
    return (0, i.jsx)("span", {
        className: n,
        style: { display: "inline-flex", pointerEvents: "none", contain: "strict", width: l, height: l },
        children: (0, i.jsxs)("svg", {
            width: l,
            height: l,
            viewBox: `0 0 ${l} ${l}`,
            fill: "none",
            children: [
                (0, i.jsx)(j, { iconSize: l, locked: s, maskId: r }),
                (0, i.jsx)("g", {
                    mask: o,
                    children: m.map((e, n) => {
                        let a = (l - e) / 2;
                        return (0, i.jsx)("rect", { x: u + 4 * n, y: a, width: 2, height: e, rx: 1, fill: t }, n);
                    }),
                }),
                s && (0, i.jsx)("path", { d: y, transform: T, fill: t, fillRule: "evenodd", clipRule: "evenodd" }),
            ],
        }),
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                    color: t = "currentColor",
                    className: n,
                    iconSize: l = 20,
                    animationStyle: s = g.s.GENTLE_AMBIENT,
                    locked: r = !1,
                } = e,
                d = (0, u.bG)([o.Ay], () => o.Ay.useReducedMotion),
                h = (0, u.bG)([c.A], () => c.A.isConnected()),
                [f, m] = a.useState(h);
            return (a.useEffect(() => {
                if (h) {
                    let e = setTimeout(() => m(!0), 800);
                    return () => clearTimeout(e);
                }
                m(!1);
            }, [h]),
            d || f)
                ? (0, i.jsx)(w, { color: t, className: n, iconSize: l, locked: r })
                : (0, i.jsx)(R, { color: t, className: n, animationStyle: s, iconSize: l, locked: r });
        },
    },
);
