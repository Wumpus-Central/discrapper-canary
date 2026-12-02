var i,
    l = n(477900);
n(582128);
var r = n(503698),
    a = n.n(r),
    o = n(489088),
    s = (((i = {}).PREMIUM = "premium"), (i.LIMITED = "limited"), (i.NEW_UPSELL = "newUpsell"), i);
let d = {
    premium: { border: o.wU, background: o.gI },
    limited: { border: o.rY, background: o.pm },
    newUpsell: { border: o.Ef, background: o.st },
};
n.d(
    t,
    {},
    {
        A: function (e) {
            let {
                children: t,
                type: n = "premium",
                isShown: i,
                hasBackground: r = !1,
                className: s,
                backgroundClassName: c,
                ref: u,
            } = e;
            if (!i) return t;
            let { border: m, background: g } = d[n];
            return (0, l.jsx)("div", {
                ref: u,
                className: a()(m, s),
                children: (0, l.jsx)("div", { className: a()(r ? g : o.Tp, c), children: t }),
            });
        },
        i: s,
    },
);
