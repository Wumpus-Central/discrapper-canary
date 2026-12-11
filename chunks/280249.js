i.d(t, { A: () => o });
var a = i(477900);
i(582128);
var n = i(834730),
    s = i(146587),
    r = i(37905);
function l(e) {
    let { rewardName: t } = e;
    return (0, a.jsx)(n.E, {
        variant: "body-xs/medium",
        className: r.tI,
        children: s.intl.format(s.t.loyTil, {
            rewardName: (e, i) => (0, a.jsx)(n.E, { variant: "body-xs/medium", className: r.Ht, children: t }, i),
            verticalDivider: (e, t) => (0, a.jsx)("div", { className: r.yF }, t),
        }),
    });
}
var c = i(682474);
function o(e) {
    let { rewardName: t, children: i } = e;
    return (0, a.jsxs)("div", { className: c.k, children: [(0, a.jsx)(l, { rewardName: t }), i] });
}
