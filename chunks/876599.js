var s = l(477900),
    n = l(582128),
    i = l(503698),
    r = l.n(i),
    o = l(646514),
    a = l(555704),
    c = l(652215),
    h = l(682863);
let d = o.A.unsafe_rawColors.PRIMARY_800.css;
function u(e) {
    let { name: t, type: l, truncateName: i } = e;
    return (0, s.jsxs)(n.Fragment, {
        children: [
            (0, s.jsx)("div", { className: l === c.dD.FAVORITES ? h.H7 : h.FP }),
            (0, s.jsxs)("div", {
                className: r()(h.O1, { [h.ck]: i }),
                children: [
                    l === c.dD.TRENDING_GIFS
                        ? (0, s.jsx)(a.AnalyticsIcon, { className: h.Yl, color: "currentColor" })
                        : null,
                    (0, s.jsx)("span", { className: r()(h.yb, { [h.aj]: i }), children: t }),
                ],
            }),
        ],
    });
}
l.d(
    t,
    {},
    {
        K$: function (e) {
            return (0, s.jsx)(u, { ...e, truncateName: !0 });
        },
        MG: function (e) {
            return (0, s.jsx)(u, { ...e, truncateName: !1 });
        },
        ze: d,
    },
);
