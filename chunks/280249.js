i.d(e, { A: () => o });
var n = i(477900);
i(582128);
var s = i(834730),
    a = i(792996),
    r = i(37905);
function l(t) {
    let { rewardName: e } = t;
    return (0, n.jsx)(s.E, {
        variant: "body-xs/medium",
        className: r.tI,
        children: a.intl.format(a.t.loyTil, {
            rewardName: (t, i) => (0, n.jsx)(s.E, { variant: "body-xs/medium", className: r.Ht, children: e }, i),
            verticalDivider: (t, e) => (0, n.jsx)("div", { className: r.yF }, e),
        }),
    });
}
var c = i(682474);
function o(t) {
    let { rewardName: e, children: i } = t;
    return (0, n.jsxs)("div", { className: c.k, children: [(0, n.jsx)(l, { rewardName: e }), i] });
}
