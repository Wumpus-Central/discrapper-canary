var i,
    r = n(477900);
n(582128);
var a = n(503698),
    t = n.n(a),
    s = n(489088),
    d = (((i = {}).PREMIUM = "premium"), (i.LIMITED = "limited"), (i.NEW_UPSELL = "newUpsell"), i);
let u = {
    premium: { border: s.wU, background: s.gI },
    limited: { border: s.rY, background: s.pm },
    newUpsell: { border: s.Ef, background: s.st },
};
n.d(
    l,
    {},
    {
        A: function (e) {
            let {
                children: l,
                type: n = "premium",
                isShown: i,
                hasBackground: a = !1,
                className: d,
                backgroundClassName: c,
                ref: o,
            } = e;
            if (!i) return l;
            let { border: p, background: m } = u[n];
            return (0, r.jsx)("div", {
                ref: o,
                className: t()(p, d),
                children: (0, r.jsx)("div", { className: t()(a ? m : s.Tp, c), children: l }),
            });
        },
        i: d,
    },
);
