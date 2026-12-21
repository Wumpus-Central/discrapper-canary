var l = n(477900),
    r = n(582128),
    i = n(503698),
    o = n.n(i),
    a = n(289873),
    s = n(922278);
function u(e) {
    let { alt: t, ...n } = e,
        [i, o] = r.useState(!0);
    return (0, l.jsxs)(l.Fragment, {
        children: [
            i && (0, l.jsx)(a.y, { type: a.y.Type.LOW_MOTION, className: s.wG }),
            (0, l.jsx)("img", { ...n, alt: t, onLoad: () => o(!1) }),
        ],
    });
}
n.d(
    t,
    {},
    {
        A: function (e) {
            let { src: t, backgroundSrc: n, alt: r, aspectRatio: i, className: a, imageChildClassName: c, ...d } = e;
            return (0, l.jsxs)("div", {
                className: o()(s.kL, a),
                children: [
                    (0, l.jsx)("img", { src: n, alt: r, className: s.iL }),
                    (0, l.jsx)("div", { className: s.CC }),
                    (0, l.jsx)("div", {
                        style: { aspectRatio: i },
                        className: s.ZS,
                        children: (0, l.jsx)(u, { src: t, alt: r, className: o()(s.Sl, c), ...d }),
                    }),
                ],
            });
        },
    },
);
