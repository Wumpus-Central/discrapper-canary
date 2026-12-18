var l = a(477900),
    n = a(582128),
    r = a(503698),
    i = a.n(r),
    s = a(289873),
    o = a(922278);
function u(e) {
    let { alt: t, ...a } = e,
        [r, i] = n.useState(!0);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            r && (0, l.jsx)(s.y, { type: s.y.Type.LOW_MOTION, className: o.wG }),
            (0, l.jsx)("img", { ...a, alt: t, onLoad: () => i(!1) }),
        ],
    });
}
a.d(
    t,
    {},
    {
        A: function (e) {
            let { src: t, backgroundSrc: a, alt: n, aspectRatio: r, className: s, imageChildClassName: c, ...d } = e;
            return (0, l.jsxs)("div", {
                className: i()(o.kL, s),
                children: [
                    (0, l.jsx)("img", { src: a, alt: n, className: o.iL }),
                    (0, l.jsx)("div", { className: o.CC }),
                    (0, l.jsx)("div", {
                        style: { aspectRatio: r },
                        className: o.ZS,
                        children: (0, l.jsx)(u, { src: t, alt: n, className: i()(o.Sl, c), ...d }),
                    }),
                ],
            });
        },
    },
);
