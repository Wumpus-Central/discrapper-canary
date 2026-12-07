a.r(e);
var s = a(477900);
a(582128);
var t = a(503698),
    l = a.n(t),
    c = a(366010),
    i = a(834730),
    o = a(736653),
    n = a(209270),
    d = a(430318);
function u(r) {
    let {
            src: e,
            alt: a,
            progressCircleText: t,
            progressCirclePercent: u,
            progressCircleUrgency: h,
            compact: v = !1,
        } = r,
        x = (0, o.Ay)();
    return (0, s.jsxs)("div", {
        className: l()(d.mI, { [d.oE]: v }),
        children: [
            (0, s.jsx)("img", { alt: a, src: e, className: d.pq }),
            null != t &&
                null != u &&
                null != h &&
                (0, s.jsx)("div", {
                    className: d.$t,
                    children: (0, s.jsx)(n.A, {
                        innerRingPercent: u,
                        outerRingColor: "critical" === h ? "var(--red-new-74)" : "var(--opacity-orange-36)",
                        innerRingColor: "critical" === h ? "var(--red-new-43)" : "var(--opacity-orange-96)",
                        strokeWidth: 7,
                        backgroundCircleColor: (0, c.M)(x) ? "var(--opacity-black-72)" : "var(--opacity-white-72)",
                        backgroundCircleBlurAmount: 2,
                        children: (0, s.jsx)(i.E, { variant: "body-sm/semibold", color: "text-subtle", children: t }),
                    }),
                }),
        ],
    });
}
a.d(e, {}, { BadgeImageWithProgressCircle: u, default: u });
