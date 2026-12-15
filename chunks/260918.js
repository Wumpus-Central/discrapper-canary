t.d(n, { A: () => p });
var i = t(477900),
    l = t(582128),
    a = t(717421),
    o = t(503698),
    r = t.n(o),
    s = t(156150),
    d = t(939249),
    u = t(834730),
    c = t(781507);
t(500522);
var x = t(668327);
let v = { duration: 250 },
    h = function (e) {
        let {
                currentPx: n,
                trackBackground: t,
                indicator: o,
                isAnimated: h,
                isCompleted: m,
                icon: p,
                expansionSpring: f,
                onClick: g,
                onMouseEnter: P,
                onMouseLeave: j,
            } = e,
            { label: C, targetSec: k, leftPx: b, rightPx: E, index: N } = o,
            [_, S] = l.useState(!1),
            w = b - 4,
            y = n >= w ? Math.min(1, (n - w) / (E - w)) : 0,
            M = 0 === N && !m,
            B = !M,
            { fill: K } = (0, a.z)({
                fill: 100 * y,
                config: v,
                onRest: () => {
                    y <= 0 && S(!1);
                },
                onStart: () => {
                    S(!0);
                },
            });
        function A(e) {
            return e.stopPropagation();
        }
        let I =
                null != g
                    ? (e) => {
                          (e.stopPropagation(), g());
                      }
                    : void 0,
            R = null != C ? `${(0, c.rB)(k)} - ${C}` : (0, c.rB)(k);
        return (0, i.jsxs)(s.animated.div, {
            className: r()(x.ck, { [x.a]: M, [x.C9]: B }),
            style: {
                left: h ? f.to((e) => b - e) : b,
                "--custom-indicator-size": h ? f.to((e) => `${26 + 2 * e}px`) : "26px",
                "--custom-indicator-fill": K.to((e) => e),
                backgroundColor: t,
            },
            onPointerDown: A,
            children: [
                _ && (0, i.jsx)("div", { className: x.y4, "aria-hidden": "true" }),
                _ &&
                    M &&
                    (0, i.jsxs)("div", {
                        className: x.qE,
                        "aria-hidden": "true",
                        children: [
                            (0, i.jsx)("div", { className: x.x_, children: (0, i.jsx)("div", { className: x.pI }) }),
                            (0, i.jsx)("div", { className: x.Nv, children: (0, i.jsx)("div", { className: x.pI }) }),
                        ],
                    }),
                (0, i.jsx)(d.D, {
                    className: x.E6,
                    "data-testid": "ad-video-reward-indicator",
                    "aria-label": null != I ? R : void 0,
                    onClick: I,
                    onPointerDown: A,
                    onMouseEnter: P,
                    onMouseLeave: j,
                    children: p,
                }),
                (0, i.jsxs)("div", {
                    className: x.Ru,
                    role: "tooltip",
                    "aria-label": R,
                    children: [
                        (0, i.jsx)(u.E, {
                            variant: "body-xs/normal",
                            color: "text-overlay-light",
                            children: (0, c.rB)(k),
                        }),
                        null != C &&
                            (0, i.jsxs)(i.Fragment, {
                                children: [
                                    (0, i.jsx)("span", { className: x.AE, "aria-hidden": "true" }),
                                    (0, i.jsx)(u.E, {
                                        variant: "body-xs/normal",
                                        color: "text-overlay-light",
                                        children: C,
                                    }),
                                ],
                            }),
                    ],
                }),
            ],
        });
    },
    m = { tension: 500, friction: 30, clamp: !0 };
function p(e) {
    let { targetSec: n, label: t, isCompleted: o, icon: r, clickable: s = !1 } = e,
        [d, u] = l.useState(null),
        c = l.useRef(null),
        [{ expansion: x }, v] = (0, a.z)(() => ({
            expansion: 0,
            config: m,
            onRest: () => {
                null == c.current && u(null);
            },
        })),
        p = l.useCallback(
            (e) => {
                ((c.current = e), null != e ? (u(e), v({ expansion: 4 })) : v({ expansion: 0 }));
            },
            [v],
        ),
        f = l.useMemo(() => [{ index: 0, timeSec: n, widthPx: 32, gapPx: 4, align: "end", clickable: s }], [n, s]),
        g = l.useCallback(
            (e, l, a, s) => {
                let u = { leftPx: e.leftPx, rightPx: e.rightPx, targetSec: n, index: e.index, label: t };
                return (0, i.jsx)(
                    h,
                    {
                        currentPx: l,
                        trackBackground: s,
                        indicator: u,
                        isAnimated: d === e.index,
                        isCompleted: o,
                        icon: r,
                        expansionSpring: x,
                        onMouseEnter: () => p(e.index),
                        onMouseLeave: () => p(null),
                        onClick: a,
                    },
                    `indicator-${e.index}`,
                );
            },
            [n, t, d, o, r, x, p],
        );
    return { indicators: f, animatingIndex: d, expansionSpring: x, hoverExpansionPx: 4, renderIndicator: g };
}
