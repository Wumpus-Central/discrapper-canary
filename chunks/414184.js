i.d(t, { s: () => g, A: () => T });
var s = i(477900);
i(582128);
var l = i(503698),
    n = i.n(l),
    a = i(104510),
    r = i(179866),
    c = i(926268),
    o = i(534514),
    d = i(834730),
    u = i(146587),
    m = i(778072);
let g = [
    { icon: a.BoostGemIcon, getText: () => u.intl.string(u.t.TZigSO) },
    {
        icon: function (e) {
            let { className: t } = e;
            return (0, s.jsx)("img", { className: n()(t, m.Dp), src: "/assets/185ece790f20d870.svg", alt: "" });
        },
        getText: () => u.intl.string(u.t.hjQuV2),
    },
    { icon: r.ShieldUserIcon, getText: () => u.intl.string(u.t["2RUcaM"]) },
    { icon: c.HeartIcon, getText: () => u.intl.string(u.t.bJoZKV) },
];
function T(e) {
    let { className: t } = e;
    return (0, s.jsxs)("div", {
        className: n()(m.iE, t),
        children: [
            (0, s.jsx)(o.D, { className: m.R_, variant: "heading-xxl/semibold", children: u.intl.string(u.t.IzKs3o) }),
            (0, s.jsx)("div", {
                className: m.kR,
                children: g.map((e, t) => {
                    let i = e.icon;
                    return (0, s.jsxs)(
                        "div",
                        {
                            className: m.Nr,
                            children: [
                                (0, s.jsx)(i, { className: m.Kk }),
                                (0, s.jsx)(d.E, {
                                    className: m.h_,
                                    color: "text-muted",
                                    variant: "body-md/medium",
                                    children: e.getText(),
                                }),
                            ],
                        },
                        t,
                    );
                }),
            }),
        ],
    });
}
