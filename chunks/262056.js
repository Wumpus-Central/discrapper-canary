var r = t(477900);
t(582128);
var a = t(503698),
    c = t.n(a),
    i = t(435558),
    h = t(855986),
    o = t(775602),
    d = t(577568);
let l = "var(--status-positive)",
    n = "var(--background-mod-strong)",
    k = -Math.PI / 2;
function u(s, e) {
    return `${60 + e * Math.cos(s)} ${60 + e * Math.sin(s)}`;
}
t.d(
    e,
    {},
    {
        A: function (s) {
            let { current: e, target: t, progressColor: a = l, segmentGap: m = 4, strokeWidth: p = 6, children: x } = s,
                v = (0, h.bG)([o.Ay], () => o.Ay.useReducedMotion),
                M = Math.round(t),
                N = 60 - p / 2;
            if (M > 1 && M <= 12) {
                let s, t, h;
                return (0, r.jsxs)("div", {
                    className: d.iE,
                    children: [
                        x,
                        (0, r.jsx)("svg", {
                            className: d.hN,
                            viewBox: "0 0 120 120",
                            children: ((s = m / 60),
                            (t = (0, i.clamp)(Math.floor(e), 0, M)),
                            (h = (2 * Math.PI) / M),
                            Array.from({ length: M }, (e, r) => {
                                let a = k + r * h + s / 2;
                                return {
                                    key: `${M}-${r}`,
                                    d: `M ${u(a, N)} A ${N} ${N} 0 0 1 ${u(a + h - s, N)}`,
                                    isFilled: r < t,
                                };
                            })).map((s) =>
                                (0, r.jsxs)(
                                    "g",
                                    {
                                        children: [
                                            (0, r.jsx)("path", { className: d.u4, d: s.d, strokeWidth: p, stroke: n }),
                                            (0, r.jsx)("path", {
                                                className: c()(d.mX, { [d.Vr]: !v }),
                                                d: s.d,
                                                strokeWidth: p,
                                                stroke: a,
                                                pathLength: 1,
                                                strokeDasharray: "1 2",
                                                strokeDashoffset: +!s.isFilled,
                                            }),
                                        ],
                                    },
                                    s.key,
                                ),
                            ),
                        }),
                    ],
                });
            }
            let f = 2 * Math.PI * N,
                j = f * (1 - (t <= 0 ? 0.025 : (0, i.clamp)(e / t, 0.025, 1)));
            return (0, r.jsxs)("div", {
                className: d.iE,
                children: [
                    x,
                    (0, r.jsxs)("svg", {
                        className: d.hN,
                        viewBox: "0 0 120 120",
                        children: [
                            (0, r.jsx)("circle", { className: d.u4, cx: 60, cy: 60, r: N, strokeWidth: p, stroke: n }),
                            (0, r.jsx)("circle", {
                                className: c()(d.M0, { [d.Vr]: !v }),
                                cx: 60,
                                cy: 60,
                                r: N,
                                strokeWidth: p,
                                stroke: a,
                                strokeDasharray: f,
                                strokeDashoffset: j,
                            }),
                        ],
                    }),
                ],
            });
        },
        W: l,
    },
);
