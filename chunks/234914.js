var c = e(477900),
    t = e(582128),
    i = e(503698),
    l = e.n(i),
    n = e(289873),
    r = e(922278);
function d(s) {
    let { alt: a, ...e } = s,
        [i, l] = t.useState(!0);
    return (0, c.jsxs)(c.Fragment, {
        children: [
            i && (0, c.jsx)(n.y, { type: n.y.Type.LOW_MOTION, className: r.wG }),
            (0, c.jsx)("img", { ...e, alt: a, onLoad: () => l(!1) }),
        ],
    });
}
e.d(
    a,
    {},
    {
        A: function (s) {
            let { src: a, backgroundSrc: e, alt: t, aspectRatio: i, className: n, imageChildClassName: m, ...p } = s;
            return (0, c.jsxs)("div", {
                className: l()(r.kL, n),
                children: [
                    (0, c.jsx)("img", { src: e, alt: t, className: r.iL }),
                    (0, c.jsx)("div", { className: r.CC }),
                    (0, c.jsx)("div", {
                        style: { aspectRatio: i },
                        className: r.ZS,
                        children: (0, c.jsx)(d, { src: a, alt: t, className: l()(r.Sl, m), ...p }),
                    }),
                ],
            });
        },
    },
);
