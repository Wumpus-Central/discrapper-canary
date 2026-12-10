var i = e(477900);
e(582128);
var n = e(503698),
    c = e.n(n),
    l = e(454908),
    d = e(10974),
    r = e(365611),
    t = e(747760);
function m(s) {
    let { gameId: a } = s,
        { data: e } = (0, l.I)(a);
    return null != e
        ? (0, i.jsx)("div", {
              className: c()(r.PY, t.LH),
              children: (0, i.jsx)(d.R, { imageSrc: e.getCoverURL(), iconSrc: e.getIconURL(256), gameName: e.name }),
          })
        : (0, i.jsx)("div", { className: c()(r.mD, t.LH) });
}
e.d(
    a,
    {},
    {
        E: function (s) {
            let { gameId: a, className: e, gridClassName: n } = s;
            return (0, i.jsx)("div", {
                className: c()(t.kL, e),
                "aria-hidden": !0,
                children: (0, i.jsxs)("div", {
                    className: c()(t.Yi, n),
                    children: [
                        null != a ? (0, i.jsx)(m, { gameId: a }) : (0, i.jsx)("div", { className: r.mD }),
                        (0, i.jsxs)("div", {
                            className: t.RC,
                            children: [(0, i.jsx)("div", { className: t.h$ }), (0, i.jsx)("div", { className: t.h$ })],
                        }),
                    ],
                }),
            });
        },
        l: function (s) {
            let { gameIds: a, className: e, gridClassName: n } = s;
            return (0, i.jsx)("div", {
                className: c()(t.kL, e),
                "aria-hidden": !0,
                children: (0, i.jsx)("div", {
                    className: c()(t.Nu, n),
                    children: a.slice(0, 4).map((s, a) => (0, i.jsx)(m, { gameId: s }, a)),
                }),
            });
        },
    },
);
