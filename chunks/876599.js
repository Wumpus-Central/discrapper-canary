var l = s(477900),
    n = s(582128),
    i = s(503698),
    r = s.n(i),
    o = s(646514),
    a = s(555704),
    c = s(652215),
    h = s(682863);
let d = o.A.unsafe_rawColors.PRIMARY_800.css;
function u(e) {
    let { name: t, type: s, truncateName: i } = e;
    return (0, l.jsxs)(n.Fragment, {
        children: [
            (0, l.jsx)("div", { className: s === c.dD.FAVORITES ? h.H7 : h.FP }),
            (0, l.jsxs)("div", {
                className: r()(h.O1, { [h.ck]: i }),
                children: [
                    s === c.dD.TRENDING_GIFS
                        ? (0, l.jsx)(a.AnalyticsIcon, { className: h.Yl, color: "currentColor" })
                        : null,
                    (0, l.jsx)("span", { className: r()(h.yb, { [h.aj]: i }), children: t }),
                ],
            }),
        ],
    });
}
s.d(
    t,
    {},
    {
        K$: function (e) {
            return (0, l.jsx)(u, { ...e, truncateName: !0 });
        },
        MG: function (e) {
            return (0, l.jsx)(u, { ...e, truncateName: !1 });
        },
        ze: d,
    },
);
